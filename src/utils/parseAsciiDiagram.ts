import { DiagramNode, DiagramNodeKind, VisualGraphData } from '../types';

interface RawTreeLine {
  depth: number;
  text: string;
}

function parseBoxTreeLines(diagram: string): { title?: string; items: RawTreeLine[] } | null {
  // Reject 2D box-art / MDP / flow graphs so they are never mis-parsed as trees
  if (/[┌┐┘╭╮╯╰]/.test(diagram)) return null;

  const lines = diagram.split('\n').map((l) => l.replace(/\r$/, ''));
  const items: RawTreeLine[] = [];
  let title: string | undefined;

  for (const raw of lines) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    // Skip footer legend/summary lines that come after the tree
    if (
      /^(Pruned|Note:|Legend|Result|Solution|Total|Generated|Explored|Expanded|Depth)/i.test(
        trimmed
      ) &&
      items.length > 1
    ) {
      continue;
    }

    // Check if this line is a tree branch line containing ├── or └──
    const branchMatch = raw.match(/^([\s│]*)(├──|└──)\s*(.*)$/);
    if (branchMatch) {
      const prefix = branchMatch[1];
      const depth = Math.max(1, Math.round(prefix.length / 4) || 1);
      const segs = prefix.match(/(?:│\s*|\s{3,5})/g);
      const calcDepth = segs ? segs.length + 1 : depth;
      const body = branchMatch[3].trim();

      // Expand inline chains like "A1 ──► B2 ──► C3" into parent->child nodes
      if (/─{1,4}[►>]|──>/.test(body)) {
        const parts = body.split(/\s*(?:─+[►>]|--+>)\s*/).map((s) => s.trim()).filter(Boolean);
        parts.forEach((part, pIdx) => {
          items.push({ depth: calcDepth + pIdx, text: part });
        });
      } else {
        items.push({ depth: calcDepth, text: body });
      }
      continue;
    }

    // If we haven't started collecting nodes yet:
    if (items.length === 0) {
      // Header line ending in ':' or starting with "Annotated "
      if ((/:$/.test(trimmed) && !/[(\[]/.test(trimmed)) || /^Annotated\s+/i.test(trimmed)) {
        title = trimmed.replace(/:$/, '').trim();
        continue;
      }
      // Root node line
      if (/^[(\[=A-Za-z0-9]/.test(trimmed) && !/^[-=~─│┬┴┼]+$/.test(trimmed)) {
        items.push({ depth: 0, text: trimmed });
      }
    }
  }

  if (items.length < 2) return null;
  // Normalize depths so children are contiguous integers
  const rawDepths = Array.from(new Set(items.map((i) => i.depth))).sort((a, b) => a - b);
  const depthMap = new Map<number, number>();
  rawDepths.forEach((d, idx) => depthMap.set(d, idx));
  for (const it of items) {
    it.depth = depthMap.get(it.depth) ?? 0;
  }
  return { title, items };
}

function detectGenNumber(text: string): number | null {
  // Match node IDs like A1, B12, I14, (1,0)#5, s0#3, c3-d3, etc.
  const hashMatch = text.match(/#(\d+)\b/);
  if (hashMatch) return parseInt(hashMatch[1], 10);
  const stateGen = text.match(/^[(\[=\s]*[A-Za-z]+(\d+)\b/);
  if (stateGen) return parseInt(stateGen[1], 10);
  return null;
}

function parseSearchNodeText(raw: string, isRoot: boolean): {
  label: string;
  sublabel?: string;
  badge?: string;
  kind: DiagramNodeKind;
  isGoal: boolean;
  genNum: number | null;
} {
  let text = raw.trim();
  const isGoal = /<--\s*GOAL|\[GOAL\]|★/i.test(text) || /^\[[^\]]+\](\s*<--.*)?$/.test(text);
  const isDup =
    /==.+==/.test(text) ||
    /══/.test(text) ||
    /\bdup(licate)?\b|\bclosed\s+path\b|\balready\s+explored\b/i.test(text);
  const isOpen = /\(open\b/i.test(text) || /\bopen\)/i.test(text) || /\bnot\s+expanded\b/i.test(text);
  const isDead = /\bdead[- ]?end\b|\bcutoff\b|\bcycle\b|\bloop\b|\bfail(ed|ure)?\b|\|cut/i.test(text);
  const isExpanded = !isGoal && !isDup && !isOpen && !isDead && (isRoot || /^\(/.test(text));

  // Clean arrows/markers
  text = text
    .replace(/<--.*$/i, '')
    .replace(/==/g, '')
    .replace(/══/g, '')
    .replace(/\|cut\b/gi, '')
    .replace(/★/g, '')
    .trim();

  // Strip surrounding (...) or [...]
  if ((text.startsWith('(') && text.endsWith(')')) || (text.startsWith('[') && text.endsWith(']'))) {
    text = text.slice(1, -1).trim();
  }

  // Separate label and extra metadata like "g=2, h=4, f=6"
  let label = text;
  let sublabel: string | undefined;

  const parenMeta = text.match(/^([^()]+?)\s*\(([^()]+)\)\s*$/);
  if (parenMeta) {
    label = parenMeta[1].trim();
    sublabel = parenMeta[2].trim();
  } else {
    const commaIdx = text.indexOf(',');
    if (commaIdx > 0) {
      label = text.slice(0, commaIdx).trim();
      sublabel = text.slice(commaIdx + 1).trim();
    }
  }

  // Clean "open, " prefix from sublabel
  if (sublabel) {
    sublabel = sublabel.replace(/^open,\s*/i, '').trim();
    if (sublabel.toLowerCase() === 'open') sublabel = 'open';
  }

  const genNum = detectGenNumber(raw);
  const badge = genNum !== null ? `#${genNum}` : undefined;

  let kind: DiagramNodeKind = 'expanded';
  if (isGoal) kind = 'goal';
  else if (isDup) kind = 'duplicate';
  else if (isDead) kind = 'deadend';
  else if (isOpen) kind = 'open';
  else if (isRoot) kind = 'root';
  else if (isExpanded) kind = 'expanded';
  else kind = 'open';

  return { label: label.slice(0, 26), sublabel: sublabel?.slice(0, 32), badge, kind, isGoal, genNum };
}

function parseDecisionNodeText(raw: string): {
  edgeLabel?: string;
  label: string;
  sublabel?: string;
  kind: DiagramNodeKind;
  pruned?: boolean;
} {
  let text = raw.trim();
  const pruned = /✂|pruned/i.test(text);
  let edgeLabel: string | undefined;

  // Split edge label like "High ──► [Usage]" or "Low -> Yes (4,0)"
  const arrowSplit = text.match(/^(.+?)\s*(?:─+[►>]|--+>|→|->|=>|:)\s*(.+)$/);
  if (arrowSplit && !arrowSplit[1].startsWith('[')) {
    edgeLabel = arrowSplit[1].trim().slice(0, 22);
    text = arrowSplit[2].trim();
  }

  const isAttr = text.startsWith('[') && text.includes(']');
  let label = text;
  let sublabel: string | undefined;

  if (isAttr) {
    const m = text.match(/^\[([^\]]+)\]\s*(.*)$/);
    if (m) {
      label = m[1].trim();
      sublabel = m[2].trim() || undefined;
    }
    return {
      edgeLabel,
      label: label.slice(0, 24),
      sublabel: sublabel?.slice(0, 28),
      kind: pruned ? 'pruned' : 'attr',
      pruned,
    };
  }

  const leafMeta = text.match(/^([^\s(]+(?:\s+[^\s(]+)?)\s*(\([^)]*\).*)?$/);
  if (leafMeta) {
    label = leafMeta[1].trim();
    sublabel = leafMeta[2]?.trim() || undefined;
  }

  const lower = label.toLowerCase();
  let kind: DiagramNodeKind = 'class-other';
  if (pruned) kind = 'pruned';
  else if (/^(yes|si|sí|true|f|win|ok|approved|accept)\b/i.test(lower)) kind = 'class-pos';
  else if (/^(no|false|n|fail|reject|cancel|loss)\b/i.test(lower)) kind = 'class-neg';

  return {
    edgeLabel,
    label: label.slice(0, 24),
    sublabel: sublabel?.slice(0, 28),
    kind,
    pruned,
  };
}

function parseProofNodeText(raw: string): {
  label: string;
  sublabel?: string;
  kind: DiagramNodeKind;
} {
  let text = raw.trim();
  const isProved = /PROVED|✓|✔|SUCCESS/i.test(text);
  const isFail = /FAIL|FALSE|DEAD/i.test(text);
  let label = text;
  let sublabel: string | undefined;
  const split = text.match(/^(.+?)\s*(?:=>|→|:)\s*(.+)$/);
  if (split) {
    label = split[1].trim();
    sublabel = split[2].trim();
  }
  return {
    label: label.slice(0, 28),
    sublabel: sublabel?.slice(0, 34),
    kind: isFail ? 'fail' : isProved ? 'goal' : 'proof',
  };
}

export function parseAsciiDiagram(
  diagram: string,
  unitRef?: string,
  stepTitle?: string
): VisualGraphData | null {
  if (!diagram || diagram.trim().length === 0) return null;

  // Never turn Python code snippets into diagrams
  if (/^\s*def\s+\w+\s*\(/m.test(diagram)) return null;

  const parsed = parseBoxTreeLines(diagram);
  if (!parsed) return null;

  const isDecision = unitRef === 'unit-10' || /decision tree/i.test(parsed.title || '') || /decision tree/i.test(stepTitle || '');
  const isProof = unitRef === 'unit-1' || /chaining|proof/i.test(stepTitle || '');
  const isGame = unitRef === 'unit-4' || /alpha-beta|minimax|game tree/i.test(parsed.title || '') || /alpha-beta|minimax/i.test(stepTitle || '');

  const type: VisualGraphData['type'] = isDecision
    ? 'decision-tree'
    : isGame
    ? 'game-tree'
    : isProof
    ? 'proof-tree'
    : 'search-tree';

  const nodes: DiagramNode[] = [];
  const stack: { depth: number; id: string }[] = [];

  for (let i = 0; i < parsed.items.length; i++) {
    const item = parsed.items[i];
    const id = `n${i}`;
    while (stack.length > 0 && stack[stack.length - 1].depth >= item.depth) {
      stack.pop();
    }
    const parentId = stack.length > 0 ? stack[stack.length - 1].id : undefined;

    if (type === 'decision-tree') {
      const info = parseDecisionNodeText(item.text);
      nodes.push({
        id,
        label: info.label,
        sublabel: info.sublabel,
        kind: i === 0 ? 'attr' : info.kind,
        parentId,
        edgeLabel: info.edgeLabel,
        pruned: info.pruned,
      });
    } else if (type === 'proof-tree') {
      const info = parseProofNodeText(item.text);
      nodes.push({
        id,
        label: info.label,
        sublabel: info.sublabel,
        kind: i === 0 ? 'root' : info.kind,
        parentId,
      });
    } else {
      const info = parseSearchNodeText(item.text, i === 0);
      nodes.push({
        id,
        label: info.label,
        sublabel: info.sublabel,
        badge: info.badge,
        kind: info.kind,
        parentId,
      });
    }

    stack.push({ depth: item.depth, id });
  }

  // Highlight path from root to goal node(s)
  const nodeMap = new Map<string, DiagramNode>();
  nodes.forEach((n) => nodeMap.set(n.id, n));
  if (type === 'search-tree') {
    const goals = nodes.filter((n) => n.kind === 'goal');
    for (const g of goals) {
      let cur: DiagramNode | undefined = g;
      while (cur) {
        cur.highlight = true;
        cur = cur.parentId ? nodeMap.get(cur.parentId) : undefined;
      }
    }
  }

  // Assign step-by-step build order!
  const stepNotes: Record<number, string> = {};
  if (type === 'search-tree') {
    // Group children by parentId and order expansions by parent's generation number (or BFS order)
    nodes[0].step = 1;
    stepNotes[1] = `Start at root node ${nodes[0].label}${nodes[0].sublabel ? ` (${nodes[0].sublabel})` : ''}`;

    const parentsWithKids = new Map<string, DiagramNode[]>();
    for (const n of nodes) {
      if (n.parentId) {
        if (!parentsWithKids.has(n.parentId)) parentsWithKids.set(n.parentId, []);
        parentsWithKids.get(n.parentId)!.push(n);
      }
    }

    const orderedParents = Array.from(parentsWithKids.keys()).sort((a, b) => {
      const na = nodeMap.get(a)!;
      const nb = nodeMap.get(b)!;
      const ga = na.badge ? parseInt(na.badge.replace('#', ''), 10) : NaN;
      const gb = nb.badge ? parseInt(nb.badge.replace('#', ''), 10) : NaN;
      if (!Number.isNaN(ga) && !Number.isNaN(gb) && ga !== gb) return ga - gb;
      return parseInt(a.slice(1), 10) - parseInt(b.slice(1), 10);
    });

    let step = 2;
    for (const pid of orderedParents) {
      const pNode = nodeMap.get(pid)!;
      const kids = parentsWithKids.get(pid)!;
      // Ensure parent appears before its children
      const pStep = pNode.step ?? step;
      if (pNode.step === undefined) {
        pNode.step = step;
      }
      const thisStep = Math.max(step, pStep + (pNode.step === step ? 0 : 1));
      for (const k of kids) {
        k.step = thisStep;
      }
      const goalKid = kids.find((k) => k.kind === 'goal');
      stepNotes[thisStep] = goalKid
        ? `Expand ${pNode.label} → generates ${kids.map((k) => k.label).join(', ')} — Goal ${goalKid.label} found!`
        : `Expand ${pNode.label} → generates ${kids.map((k) => k.label).join(', ')}`;
      step = thisStep + 1;
    }

    // Re-compact step numbers to 1..M
    const usedSteps = Array.from(new Set(nodes.map((n) => n.step ?? 1))).sort((a, b) => a - b);
    const remap = new Map<number, number>();
    const compactNotes: Record<number, string> = {};
    usedSteps.forEach((oldS, idx) => {
      remap.set(oldS, idx + 1);
      if (stepNotes[oldS]) compactNotes[idx + 1] = stepNotes[oldS];
    });
    for (const n of nodes) n.step = remap.get(n.step ?? 1) ?? 1;
    return { type, title: parsed.title, nodes, stepNotes: compactNotes };
  }

  // Decision tree & proof tree: reveal top-down one split / parent at a time
  nodes[0].step = 1;
  stepNotes[1] =
    type === 'decision-tree'
      ? `Root attribute split: ${nodes[0].label}`
      : `Start: ${nodes[0].label}`;

  const parentsWithKids = new Map<string, DiagramNode[]>();
  for (const n of nodes) {
    if (n.parentId) {
      if (!parentsWithKids.has(n.parentId)) parentsWithKids.set(n.parentId, []);
      parentsWithKids.get(n.parentId)!.push(n);
    }
  }

  let step = 2;
  const bfsQueue: DiagramNode[] = [nodes[0]];
  const seen = new Set<string>([nodes[0].id]);
  while (bfsQueue.length > 0) {
    const cur = bfsQueue.shift()!;
    const kids = parentsWithKids.get(cur.id);
    if (kids && kids.length > 0) {
      for (const k of kids) {
        k.step = step;
        if (!seen.has(k.id)) {
          seen.add(k.id);
          bfsQueue.push(k);
        }
      }
      stepNotes[step] =
        type === 'decision-tree'
          ? `Split ${cur.label} → ${kids.map((k) => `${k.edgeLabel ? k.edgeLabel + ': ' : ''}${k.label}`).join(' | ')}`
          : `Expand ${cur.label} → ${kids.map((k) => k.label).join(', ')}`;
      step++;
    }
  }

  return { type, title: parsed.title, nodes, stepNotes };
}

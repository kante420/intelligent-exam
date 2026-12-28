import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Code2,
  GitBranch,
} from 'lucide-react';
import { DiagramEdge, DiagramNode, VisualGraphData } from '../types';

interface VisualDiagramProps {
  data: VisualGraphData;
  rawFallback?: string;
}

interface LayoutNode extends DiagramNode {
  lx: number;
  ly: number;
  w: number;
  h: number;
  depth: number;
}

function estimateNodeSize(node: DiagramNode, type: VisualGraphData['type']): { w: number; h: number } {
  const labelLen = node.label.length;
  const subLen = node.sublabel ? node.sublabel.length : 0;
  const maxLen = Math.max(labelLen, subLen * 0.85);

  if (type === 'game-tree') {
    if (node.kind === 'leaf' || node.kind === 'pruned') {
      const w = Math.max(46, Math.min(110, labelLen * 8 + 20));
      return { w, h: node.sublabel ? 44 : 34 };
    }
    const w = Math.max(82, Math.min(156, maxLen * 7.6 + 26));
    return { w, h: node.sublabel ? 50 : 38 };
  }

  if (type === 'decision-tree') {
    const w = Math.max(86, Math.min(180, maxLen * 7.5 + 28));
    return { w, h: node.sublabel ? 52 : 38 };
  }

  if (type === 'mdp' || type === 'graph') {
    const w = Math.max(76, Math.min(164, maxLen * 7.8 + 30));
    return { w, h: node.sublabel ? 56 : 44 };
  }

  // search-tree / proof-tree
  const w = Math.max(76, Math.min(196, maxLen * 7.6 + 28));
  return { w, h: node.sublabel ? 50 : 36 };
}

function computeTreeLayout(data: VisualGraphData): {
  nodes: LayoutNode[];
  edges: DiagramEdge[];
  width: number;
  height: number;
} {
  const hasManual = data.nodes.every((n) => typeof n.x === 'number' && typeof n.y === 'number');
  if (hasManual) {
    const sized: LayoutNode[] = data.nodes.map((n) => {
      const { w, h } = estimateNodeSize(n, data.type);
      return { ...n, lx: n.x!, ly: n.y!, w, h, depth: 0 };
    });
    const padX = 110;
    const padY = 85;
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    for (const n of sized) {
      minX = Math.min(minX, n.lx - n.w / 2);
      maxX = Math.max(maxX, n.lx + n.w / 2);
      minY = Math.min(minY, n.ly - n.h / 2);
      maxY = Math.max(maxY, n.ly + n.h / 2);
    }
    const shiftX = padX - minX;
    const shiftY = padY - minY;
    for (const n of sized) {
      n.lx += shiftX;
      n.ly += shiftY;
    }
    return {
      nodes: sized,
      edges: data.edges || [],
      width: Math.max(520, maxX - minX + padX * 2),
      height: Math.max(280, maxY - minY + padY * 2),
    };
  }

  // Hierarchical tree layout using subtree widths
  const nodeMap = new Map<string, DiagramNode>();
  const childrenMap = new Map<string, DiagramNode[]>();
  const hasParent = new Set<string>();

  for (const n of data.nodes) {
    nodeMap.set(n.id, n);
    childrenMap.set(n.id, []);
  }
  for (const n of data.nodes) {
    if (n.parentId && nodeMap.has(n.parentId)) {
      childrenMap.get(n.parentId)!.push(n);
      hasParent.add(n.id);
    }
  }

  const roots = data.nodes.filter((n) => !hasParent.has(n.id));
  const gapX = data.type === 'game-tree' ? 18 : 26;
  const levelGapY = data.type === 'decision-tree' ? 98 : data.type === 'game-tree' ? 90 : 88;

  const sizeMap = new Map<string, { w: number; h: number }>();
  for (const n of data.nodes) {
    sizeMap.set(n.id, estimateNodeSize(n, data.type));
  }

  const subtreeWidth = new Map<string, number>();
  const visited = new Set<string>();

  function measure(id: string): number {
    if (visited.has(id)) return sizeMap.get(id)!.w;
    visited.add(id);
    const selfW = sizeMap.get(id)!.w;
    const kids = childrenMap.get(id) || [];
    if (kids.length === 0) {
      subtreeWidth.set(id, selfW);
      return selfW;
    }
    const totalKids =
      kids.reduce((acc, k) => acc + measure(k.id), 0) + gapX * Math.max(0, kids.length - 1);
    const w = Math.max(selfW, totalKids);
    subtreeWidth.set(id, w);
    return w;
  }

  for (const r of roots) measure(r.id);

  const placed: LayoutNode[] = [];
  const placedIds = new Set<string>();
  let maxDepth = 0;

  function place(id: string, leftX: number, depth: number) {
    if (placedIds.has(id)) return;
    placedIds.add(id);
    maxDepth = Math.max(maxDepth, depth);
    const n = nodeMap.get(id)!;
    const { w, h } = sizeMap.get(id)!;
    const subW = subtreeWidth.get(id) || w;
    const cx = leftX + subW / 2;
    const cy = 54 + depth * levelGapY;
    placed.push({ ...n, lx: cx, ly: cy, w, h, depth });

    const kids = childrenMap.get(id) || [];
    if (kids.length > 0) {
      const totalKidsW =
        kids.reduce((acc, k) => acc + (subtreeWidth.get(k.id) || sizeMap.get(k.id)!.w), 0) +
        gapX * Math.max(0, kids.length - 1);
      let cursor = cx - totalKidsW / 2;
      for (const k of kids) {
        const kw = subtreeWidth.get(k.id) || sizeMap.get(k.id)!.w;
        place(k.id, cursor, depth + 1);
        cursor += kw + gapX;
      }
    }
  }

  let rootCursor = 40;
  for (const r of roots) {
    const rw = subtreeWidth.get(r.id) || sizeMap.get(r.id)!.w;
    place(r.id, rootCursor, 0);
    rootCursor += rw + 60;
  }

  // Edges derived from parentId (plus any explicit edges)
  const edges: DiagramEdge[] = [];
  for (const n of data.nodes) {
    if (n.parentId && nodeMap.has(n.parentId)) {
      edges.push({
        from: n.parentId,
        to: n.id,
        label: n.edgeLabel,
        directed: false,
        highlight: n.highlight,
        pruned: n.pruned,
        step: n.step,
      });
    }
  }
  if (data.edges) edges.push(...data.edges);

  const width = Math.max(460, rootCursor - 20);
  const height = Math.max(220, 54 + maxDepth * levelGapY + 72);
  return { nodes: placed, edges, width, height };
}

function getKindLabel(type: VisualGraphData['type']): string {
  switch (type) {
    case 'search-tree':
      return 'Search Tree';
    case 'game-tree':
      return 'Game Tree · Alpha-Beta';
    case 'decision-tree':
      return 'Decision Tree';
    case 'mdp':
      return 'MDP Transition Graph';
    case 'graph':
      return 'Graph';
    case 'proof-tree':
      return 'Proof Tree';
  }
}

function getLegendItems(type: VisualGraphData['type']): { cls: string; label: string }[] {
  switch (type) {
    case 'search-tree':
      return [
        { cls: 'lg-expanded', label: 'Expanded' },
        { cls: 'lg-open', label: 'Open' },
        { cls: 'lg-duplicate', label: 'Duplicate (closed)' },
        { cls: 'lg-goal', label: 'Goal' },
      ];
    case 'game-tree':
      return [
        { cls: 'lg-max', label: 'MAX' },
        { cls: 'lg-min', label: 'MIN' },
        { cls: 'lg-pruned', label: '✂ Pruned' },
        { cls: 'lg-goal', label: 'Optimal move' },
      ];
    case 'decision-tree':
      return [
        { cls: 'lg-attr', label: 'Attribute split' },
        { cls: 'lg-pos', label: 'Positive leaf' },
        { cls: 'lg-neg', label: 'Negative leaf' },
        { cls: 'lg-pruned', label: 'Pruned' },
      ];
    case 'mdp':
    case 'graph':
      return [
        { cls: 'lg-state', label: 'State' },
        { cls: 'lg-goal', label: 'Terminal (+)' },
        { cls: 'lg-neg', label: 'Terminal (−)' },
      ];
    default:
      return [];
  }
}

function getNodeClasses(node: DiagramNode): string {
  const k = node.kind || 'expanded';
  const parts = ['vd-node', `vd-kind-${k}`];
  if (node.highlight) parts.push('vd-highlight');
  if (node.pruned) parts.push('vd-pruned');
  return parts.join(' ');
}

function renderEdgePath(
  from: LayoutNode,
  to: LayoutNode,
  edge: DiagramEdge,
  isTree: boolean
): { path: string; lx: number; ly: number } {
  // Self loop
  if (from.id === to.id) {
    const angle = ((edge.selfLoopAngle ?? -90) * Math.PI) / 180;
    const rx = from.w / 2;
    const ry = from.h / 2;
    const cx = from.lx + Math.cos(angle) * (rx + 28);
    const cy = from.ly + Math.sin(angle) * (ry + 28);
    const a1 = angle - 0.55;
    const a2 = angle + 0.55;
    const x1 = from.lx + Math.cos(a1) * rx;
    const y1 = from.ly + Math.sin(a1) * ry;
    const x2 = from.lx + Math.cos(a2) * rx;
    const y2 = from.ly + Math.sin(a2) * ry;
    const c1x = from.lx + Math.cos(a1 - 0.25) * (rx + 56);
    const c1y = from.ly + Math.sin(a1 - 0.25) * (ry + 56);
    const c2x = from.lx + Math.cos(a2 + 0.25) * (rx + 56);
    const c2y = from.ly + Math.sin(a2 + 0.25) * (ry + 56);
    return {
      path: `M ${x1} ${y1} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x2} ${y2}`,
      lx: cx + Math.cos(angle) * 16,
      ly: cy + Math.sin(angle) * 14,
    };
  }

  if (isTree) {
    const x1 = from.lx;
    const y1 = from.ly + from.h / 2;
    const x2 = to.lx;
    const y2 = to.ly - to.h / 2;
    const midY = (y1 + y2) / 2;
    return {
      path: `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`,
      lx: (x1 + x2) / 2,
      ly: (y1 + y2) / 2 - 2,
    };
  }

  // Graph / MDP curved edge clipped cleanly to node boundaries
  const dx = to.lx - from.lx;
  const dy = to.ly - from.ly;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy;
  const ny = ux;
  const curve = edge.curve ?? 0;

  const r1 = Math.min(from.w / 2 / Math.max(Math.abs(ux), 0.35), from.h / 2 / Math.max(Math.abs(uy), 0.35));
  const r2 = Math.min(to.w / 2 / Math.max(Math.abs(ux), 0.35), to.h / 2 / Math.max(Math.abs(uy), 0.35));
  const startPad = Math.min(r1, dist * 0.35);
  const endPad = Math.min(r2 + (edge.directed ? 4 : 0), dist * 0.35);

  const x1 = from.lx + ux * startPad + nx * (curve * 0.2);
  const y1 = from.ly + uy * startPad + ny * (curve * 0.2);
  const x2 = to.lx - ux * endPad + nx * (curve * 0.2);
  const y2 = to.ly - uy * endPad + ny * (curve * 0.2);
  const cpx = (x1 + x2) / 2 + nx * curve;
  const cpy = (y1 + y2) / 2 + ny * curve;

  return {
    path: `M ${x1} ${y1} Q ${cpx} ${cpy} ${x2} ${y2}`,
    lx: (x1 + x2) / 2 + nx * (curve * 0.58),
    ly: (y1 + y2) / 2 + ny * (curve * 0.58),
  };
}

export const VisualDiagram: React.FC<VisualDiagramProps> = ({ data, rawFallback }) => {
  const layout = useMemo(() => computeTreeLayout(data), [data]);
  const isTree = data.type !== 'graph' && data.type !== 'mdp';

  const maxStep = useMemo(() => {
    let m = 1;
    for (const n of data.nodes) {
      if (n.step && n.step > m) m = n.step;
    }
    for (const e of data.edges || []) {
      if (e.step && e.step > m) m = e.step;
    }
    return m;
  }, [data]);

  const [currentStep, setCurrentStep] = useState<number>(maxStep);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1);
  const [showRaw, setShowRaw] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentStep(maxStep);
    setIsPlaying(false);
    setZoom(1);
  }, [data, maxStep]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= maxStep) {
          setIsPlaying(false);
          return maxStep;
        }
        return prev + 1;
      });
    }, 900);
    return () => window.clearInterval(timer);
  }, [isPlaying, maxStep]);

  const nodeMap = useMemo(() => {
    const m = new Map<string, LayoutNode>();
    for (const n of layout.nodes) m.set(n.id, n);
    return m;
  }, [layout.nodes]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setIsPlaying(false);
      setCurrentStep((s) => Math.min(maxStep, s + 1));
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setIsPlaying(false);
      setCurrentStep((s) => Math.max(1, s - 1));
    }
  };

  const activeNote = useMemo(() => {
    if (data.stepNotes && data.stepNotes[currentStep]) {
      return data.stepNotes[currentStep];
    }
    const newlyAdded = layout.nodes.filter((n) => (n.step ?? 1) === currentStep);
    if (newlyAdded.length === 0) return '';
    const prunedCount = newlyAdded.filter((n) => n.pruned).length;
    const goal = newlyAdded.find((n) => n.kind === 'goal');
    if (goal) return `Goal reached: ${goal.label}${goal.sublabel ? ` (${goal.sublabel})` : ''}`;
    if (prunedCount > 0) {
      return `✂ Pruned: ${newlyAdded.map((n) => n.label).join(', ')}`;
    }
    if (newlyAdded.length === 1) {
      const n = newlyAdded[0];
      return `${n.label}${n.sublabel ? ` · ${n.sublabel}` : ''}`;
    }
    return `Added ${newlyAdded.length} nodes: ${newlyAdded.slice(0, 6).map((n) => n.label).join(', ')}${
      newlyAdded.length > 6 ? '…' : ''
    }`;
  }, [currentStep, data.stepNotes, layout.nodes]);

  const legend = getLegendItems(data.type);
  const arrowId = useMemo(
    () => `vd-arrow-${Math.random().toString(36).slice(2, 8)}`,
    []
  );

  const visibleCount = layout.nodes.filter((n) => (n.step ?? 1) <= currentStep).length;

  return (
    <div
      className="vd-wrapper"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      ref={containerRef}
      aria-label={data.title || getKindLabel(data.type)}
    >
      {/* Header */}
      <div className="vd-header">
        <div className="vd-header-left">
          <span className="vd-type-badge">
            <GitBranch size={12} /> {getKindLabel(data.type)}
          </span>
          {data.title && <span className="vd-title">{data.title}</span>}
        </div>
        <div className="vd-header-right">
          <div className="vd-zoom-controls">
            <button
              type="button"
              className="vd-icon-btn"
              onClick={() => setZoom((z) => Math.max(0.55, +(z - 0.15).toFixed(2)))}
              title="Zoom out"
              aria-label="Zoom out"
            >
              <ZoomOut size={13} />
            </button>
            <button
              type="button"
              className="vd-zoom-val"
              onClick={() => setZoom(1)}
              title="Reset zoom"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              className="vd-icon-btn"
              onClick={() => setZoom((z) => Math.min(2.0, +(z + 0.15).toFixed(2)))}
              title="Zoom in"
              aria-label="Zoom in"
            >
              <ZoomIn size={13} />
            </button>
            <button
              type="button"
              className="vd-icon-btn"
              onClick={() => setZoom(1)}
              title="Fit to view"
              aria-label="Fit to view"
            >
              <Maximize2 size={13} />
            </button>
          </div>
          {rawFallback && (
            <button
              type="button"
              className={`vd-text-toggle ${showRaw ? 'active' : ''}`}
              onClick={() => setShowRaw((r) => !r)}
              title={showRaw ? 'Show visual diagram' : 'Show raw text'}
            >
              <Code2 size={13} /> {showRaw ? 'Visual' : 'Text'}
            </button>
          )}
        </div>
      </div>

      {/* Step-by-step playback toolbar */}
      {!showRaw && maxStep > 1 && (
        <div className="vd-controls">
          <div className="vd-btn-group">
            <button
              type="button"
              className="vd-step-btn"
              onClick={() => {
                setIsPlaying(false);
                setCurrentStep(1);
              }}
              disabled={currentStep <= 1}
              title="First step"
              aria-label="First step"
            >
              <ChevronsLeft size={15} />
            </button>
            <button
              type="button"
              className="vd-step-btn vd-arrow-btn"
              onClick={() => {
                setIsPlaying(false);
                setCurrentStep((s) => Math.max(1, s - 1));
              }}
              disabled={currentStep <= 1}
              title="Previous step (←)"
              aria-label="Previous step"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className={`vd-step-btn vd-play-btn ${isPlaying ? 'playing' : ''}`}
              onClick={() => {
                if (isPlaying) {
                  setIsPlaying(false);
                } else {
                  if (currentStep >= maxStep) setCurrentStep(1);
                  setIsPlaying(true);
                }
              }}
              title={isPlaying ? 'Pause' : 'Play step by step'}
              aria-label={isPlaying ? 'Pause' : 'Play step by step'}
            >
              {isPlaying ? <Pause size={14} /> : <Play size={14} />}
              <span>{isPlaying ? 'Pause' : 'Animate'}</span>
            </button>
            <button
              type="button"
              className="vd-step-btn vd-arrow-btn"
              onClick={() => {
                setIsPlaying(false);
                setCurrentStep((s) => Math.min(maxStep, s + 1));
              }}
              disabled={currentStep >= maxStep}
              title="Next step (→)"
              aria-label="Next step"
            >
              <ChevronRight size={16} />
            </button>
            <button
              type="button"
              className="vd-step-btn"
              onClick={() => {
                setIsPlaying(false);
                setCurrentStep(maxStep);
              }}
              disabled={currentStep >= maxStep}
              title="Show full diagram"
              aria-label="Show full diagram"
            >
              <ChevronsRight size={15} />
            </button>
          </div>

          <div className="vd-slider-wrap">
            <input
              type="range"
              min={1}
              max={maxStep}
              value={currentStep}
              onChange={(e) => {
                setIsPlaying(false);
                setCurrentStep(Number(e.target.value));
              }}
              className="vd-slider"
              aria-label="Construction step"
            />
            <span className="vd-step-counter">
              Step <strong>{currentStep}</strong> / {maxStep}
            </span>
          </div>
        </div>
      )}

      {/* Canvas or raw text */}
      {showRaw && rawFallback ? (
        <div className="vd-raw-fallback">
          <pre>{rawFallback}</pre>
        </div>
      ) : (
        <div className="vd-canvas-scroll">
          <svg
            className="vd-svg"
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            style={{
              width: `${Math.max(layout.width * zoom, 320)}px`,
              maxWidth: zoom <= 1 ? '100%' : 'none',
              height: 'auto',
            }}
            role="img"
            aria-label={data.title || getKindLabel(data.type)}
          >
            <defs>
              <marker
                id={`${arrowId}-default`}
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" className="vd-arrow-default" />
              </marker>
              <marker
                id={`${arrowId}-highlight`}
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" className="vd-arrow-highlight" />
              </marker>
              <marker
                id={`${arrowId}-pruned`}
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.2 L 9 5 L 0 8.8 z" className="vd-arrow-pruned" />
              </marker>
              <filter id={`${arrowId}-shadow`} x="-15%" y="-15%" width="130%" height="140%">
                <feDropShadow dx="0" dy="1.8" stdDeviation="2.2" floodOpacity="0.12" />
              </filter>
            </defs>

            {/* Edges */}
            <g className="vd-edges">
              {layout.edges.map((edge, idx) => {
                const from = nodeMap.get(edge.from);
                const to = nodeMap.get(edge.to);
                if (!from || !to) return null;
                const edgeStep = edge.step ?? Math.max(from.step ?? 1, to.step ?? 1);
                if (edgeStep > currentStep) return null;
                const isNew = edgeStep === currentStep && currentStep > 1;
                const { path, lx, ly } = renderEdgePath(from, to, edge, isTree);
                const edgeCls = [
                  'vd-edge',
                  edge.highlight ? 'vd-edge-highlight' : '',
                  edge.pruned ? 'vd-edge-pruned' : '',
                  isNew ? 'vd-edge-new' : '',
                ]
                  .filter(Boolean)
                  .join(' ');
                const markerEnd = edge.directed
                  ? `url(#${arrowId}-${edge.pruned ? 'pruned' : edge.highlight ? 'highlight' : 'default'})`
                  : undefined;

                return (
                  <g key={`e-${idx}`} className={edgeCls}>
                    <path d={path} fill="none" markerEnd={markerEnd} />
                    {edge.pruned && (
                      <g transform={`translate(${lx}, ${ly})`}>
                        <circle r="9" className="vd-scissor-bg" />
                        <text textAnchor="middle" dominantBaseline="central" className="vd-scissor-txt">
                          ✂
                        </text>
                      </g>
                    )}
                    {edge.label && !edge.pruned && (
                      <g transform={`translate(${lx}, ${ly})`}>
                        <rect
                          x={-Math.max(20, edge.label.length * 3.4 + 9)}
                          y={-10}
                          width={Math.max(40, edge.label.length * 6.8 + 18)}
                          height={20}
                          rx={10}
                          className="vd-edge-label-bg"
                        />
                        <text textAnchor="middle" dominantBaseline="central" className="vd-edge-label">
                          {edge.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>

            {/* Nodes */}
            <g className="vd-nodes">
              {layout.nodes.map((node) => {
                const nStep = node.step ?? 1;
                if (nStep > currentStep) return null;
                const isNew = nStep === currentStep && currentStep > 1;
                const isGoalShape =
                  node.kind === 'goal' ||
                  node.kind === 'terminal-pos' ||
                  node.kind === 'terminal-neg';
                const rx = isGoalShape ? 6 : node.kind === 'leaf' || node.kind === 'pruned' ? 16 : 10;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.lx}, ${node.ly})`}
                    className={`${getNodeClasses(node)}${isNew ? ' vd-node-new' : ''}`}
                    filter={`url(#${arrowId}-shadow)`}
                  >
                    {/* Outer double border for goals / terminals */}
                    {isGoalShape && (
                      <rect
                        x={-node.w / 2 - 4}
                        y={-node.h / 2 - 4}
                        width={node.w + 8}
                        height={node.h + 8}
                        rx={rx + 2}
                        className="vd-node-outer"
                      />
                    )}
                    <rect
                      x={-node.w / 2}
                      y={-node.h / 2}
                      width={node.w}
                      height={node.h}
                      rx={rx}
                      className="vd-node-shape"
                    />
                    {/* Double underline for duplicate nodes (UCLM notation) */}
                    {node.kind === 'duplicate' && (
                      <>
                        <line
                          x1={-node.w / 2 + 8}
                          y1={node.h / 2 + 4}
                          x2={node.w / 2 - 8}
                          y2={node.h / 2 + 4}
                          className="vd-dup-line"
                        />
                        <line
                          x1={-node.w / 2 + 8}
                          y1={node.h / 2 + 8}
                          x2={node.w / 2 - 8}
                          y2={node.h / 2 + 8}
                          className="vd-dup-line"
                        />
                      </>
                    )}

                    {/* Top mini-badge (MAX / MIN / order / pruned) */}
                    {node.badge && (
                      <g transform={`translate(0, ${-node.h / 2 - 1})`}>
                        <rect
                          x={-Math.max(16, node.badge.length * 3.4 + 6)}
                          y={-8}
                          width={Math.max(32, node.badge.length * 6.8 + 12)}
                          height={15}
                          rx={7.5}
                          className="vd-badge-bg"
                        />
                        <text textAnchor="middle" dominantBaseline="central" className="vd-badge-txt">
                          {node.badge}
                        </text>
                      </g>
                    )}

                    {/* Main label */}
                    <text
                      y={node.sublabel ? -6 : 0}
                      textAnchor="middle"
                      dominantBaseline="central"
                      className="vd-node-label"
                    >
                      {node.label}
                    </text>

                    {/* Sublabel */}
                    {node.sublabel && (
                      <text
                        y={11}
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="vd-node-sublabel"
                      >
                        {node.sublabel}
                      </text>
                    )}

                    {/* Goal star */}
                    {node.highlight && data.type === 'game-tree' && node.depth === 1 && (
                      <text x={node.w / 2 - 8} y={-node.h / 2 + 10} className="vd-star">
                        ★
                      </text>
                    )}
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      )}

      {/* Footer caption + legend */}
      {!showRaw && (
        <div className="vd-footer">
          <div className="vd-caption">
            {activeNote ? (
              <span>
                <strong>{maxStep > 1 ? `Step ${currentStep}:` : 'Summary:'}</strong> {activeNote}
              </span>
            ) : (
              <span>
                Showing {visibleCount} / {layout.nodes.length} nodes
              </span>
            )}
          </div>
          {legend.length > 0 && (
            <div className="vd-legend">
              {legend.map((it) => (
                <span key={it.label} className="vd-legend-item">
                  <i className={`vd-lg-dot ${it.cls}`} /> {it.label}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

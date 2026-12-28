import { VisualGraphData } from '../../types';

export const SEARCH_AND_MDP_VISUALS: Record<string, VisualGraphData> = {
  // 1. exam-jun-2019|jun2019-q3|jun2019-q3a|0 — MDP State Transition Diagram
  'exam-jun-2019|jun2019-q3|jun2019-q3a|0': {
    type: 'mdp',
    title: 'Deterministic MDP State Transition Diagram',
    nodes: [
      { id: 's1', label: 's1', sublabel: 'non-terminal', kind: 'state', x: 120, y: 110, step: 1 },
      { id: 's3', label: 's3', sublabel: 'non-terminal', kind: 'state', x: 310, y: 110, step: 1 },
      { id: 's5', label: 's5', sublabel: 'R = +1 (terminal)', kind: 'terminal-pos', x: 500, y: 110, step: 1, highlight: true },
      { id: 's0', label: 's0', sublabel: 'non-terminal', kind: 'state', x: 120, y: 255, step: 1 },
      { id: 's2', label: 's2', sublabel: 'non-terminal', kind: 'state', x: 310, y: 255, step: 1 },
      { id: 's4', label: 's4', sublabel: 'R = −1 (terminal)', kind: 'terminal-neg', x: 500, y: 255, step: 1 },
    ],
    edges: [
      // Horizontal moves (bidirectional pairs curved to opposite sides)
      { from: 's1', to: 's3', label: 'R (1.0)', directed: true, curve: -28, step: 2 },
      { from: 's3', to: 's1', label: 'L (1.0)', directed: true, curve: -28, step: 2 },
      { from: 's0', to: 's2', label: 'R (1.0)', directed: true, curve: -28, step: 2 },
      { from: 's2', to: 's0', label: 'L (1.0)', directed: true, curve: -28, step: 2 },
      // Vertical moves (D on left, U on right)
      { from: 's1', to: 's0', label: 'D (1.0)', directed: true, curve: 28, step: 3 },
      { from: 's0', to: 's1', label: 'U (1.0)', directed: true, curve: 28, step: 3 },
      { from: 's3', to: 's2', label: 'D (1.0)', directed: true, curve: 28, step: 3 },
      { from: 's2', to: 's3', label: 'U (1.0)', directed: true, curve: 28, step: 3 },
      // Terminal transitions
      { from: 's3', to: 's5', label: 'R (1.0)', directed: true, curve: 0, highlight: true, step: 4 },
      { from: 's2', to: 's4', label: 'R (1.0)', directed: true, curve: 0, step: 4 },
      // Wall self-loops
      { from: 's1', to: 's1', label: 'U, L (1.0)', directed: true, selfLoopAngle: -115, step: 5 },
      { from: 's3', to: 's3', label: 'U (1.0)', directed: true, selfLoopAngle: -90, step: 5 },
      { from: 's0', to: 's0', label: 'D, L (1.0)', directed: true, selfLoopAngle: 115, step: 5 },
      { from: 's2', to: 's2', label: 'D (1.0)', directed: true, selfLoopAngle: 90, step: 5 },
    ],
    stepNotes: {
      1: 'Place the 4 non-terminal grid states (s0–s3) and 2 terminal states (s4: −1, s5: +1).',
      2: 'Add horizontal Left/Right deterministic transitions (p = 1.0) between columns.',
      3: 'Add vertical Up/Down deterministic transitions (p = 1.0) between rows.',
      4: 'Add transitions into absorbing terminal states: s3 → s5 (+1) and s2 → s4 (−1).',
      5: 'Add wall self-loops (p = 1.0) where hitting a boundary leaves the agent in the same state.',
    },
  },

  // 2. ex-to-submit-2122|pts2122-p1|pts2122-p1a|0 — BFS (Graph Search)
  'ex-to-submit-2122|pts2122-p1|pts2122-p1a|0': {
    type: 'search-tree',
    title: 'BFS (Graph Search) — FIFO Queue Trace',
    nodes: [
      { id: 'S1', label: 'S', badge: '#1', sublabel: 'g=0, d=0', kind: 'root', highlight: true, step: 1 },
      { id: 'A2', label: 'A', badge: '#2', sublabel: 'g=1, d=1', kind: 'expanded', parentId: 'S1', edgeLabel: '+1', step: 2 },
      { id: 'G3', label: 'G', badge: '#3', sublabel: 'g=12, d=1', kind: 'goal', parentId: 'S1', edgeLabel: '+12', highlight: true, step: 2 },
      { id: 'B4', label: 'B', badge: '#4', sublabel: 'g=4, d=2', kind: 'open', parentId: 'A2', edgeLabel: '+3', step: 3 },
      { id: 'C5', label: 'C', badge: '#5', sublabel: 'g=2, d=2', kind: 'open', parentId: 'A2', edgeLabel: '+1', step: 3 },
    ],
    stepNotes: {
      1: 'Enqueue root S#1 (g=0, d=0). Queue: [S1].',
      2: 'Expand S#1 → enqueue A#2 (g=1, d=1) and G#3 (g=12, d=1). Queue: [A2, G3].',
      3: 'Expand A#2 → enqueue B#4 (g=4, d=2) and C#5 (g=2, d=2). Next dequeued is G#3 → GOAL found with g=12!',
    },
  },

  // 3. ex-to-submit-2122|pts2122-p1|pts2122-p1b|0 — UCS (Graph Search)
  'ex-to-submit-2122|pts2122-p1|pts2122-p1b|0': {
    type: 'search-tree',
    title: 'UCS (Graph Search) — Priority Queue by g(n)',
    nodes: [
      { id: 'S1', label: 'S', badge: '#1', sublabel: 'g=0', kind: 'root', highlight: true, step: 1 },
      { id: 'A2', label: 'A', badge: '#2', sublabel: 'g=1', kind: 'expanded', parentId: 'S1', edgeLabel: '+1', highlight: true, step: 2 },
      { id: 'G3', label: 'G', badge: '#3', sublabel: 'g=12', kind: 'open', parentId: 'S1', edgeLabel: '+12', step: 2 },
      { id: 'B4', label: 'B', badge: '#4', sublabel: 'g=4', kind: 'expanded', parentId: 'A2', edgeLabel: '+3', step: 3 },
      { id: 'C5', label: 'C', badge: '#5', sublabel: 'g=2', kind: 'expanded', parentId: 'A2', edgeLabel: '+1', highlight: true, step: 3 },
      { id: 'D6', label: 'D', badge: '#6', sublabel: 'g=3', kind: 'expanded', parentId: 'C5', edgeLabel: '+1', step: 4 },
      { id: 'G7', label: 'G', badge: '#7', sublabel: 'g=4', kind: 'goal', parentId: 'C5', edgeLabel: '+2', highlight: true, step: 4 },
      { id: 'G8', label: 'G', badge: '#8', sublabel: 'g=6', kind: 'open', parentId: 'D6', edgeLabel: '+3', step: 5 },
      { id: 'D9', label: 'D', badge: '#9', sublabel: 'g=7', kind: 'open', parentId: 'B4', edgeLabel: '+3', step: 6 },
    ],
    stepNotes: {
      1: 'Insert S#1 (g=0) into priority queue.',
      2: 'Pop S#1 (g=0) → generate A#2 (g=1), G#3 (g=12).',
      3: 'Pop A#2 (g=1) → generate B#4 (g=4), C#5 (g=2).',
      4: 'Pop C#5 (g=2) → generate D#6 (g=3), G#7 (g=4).',
      5: 'Pop D#6 (g=3) → generate G#8 (g=6).',
      6: 'Pop B#4 (g=4) → generate D#9 (g=7); tie with G#7 (g=4) resolved so G#7 is popped as GOAL (optimal cost g=4)!',
    },
  },

  // 4. ex-to-submit-2122|pts2122-p1|pts2122-p1c|0 — DFS (Tree Search)
  'ex-to-submit-2122|pts2122-p1|pts2122-p1c|0': {
    type: 'search-tree',
    title: 'DFS (Tree Search) — LIFO Stack Trace',
    nodes: [
      { id: 'S1', label: 'S', badge: '#1', sublabel: 'g=0', kind: 'root', highlight: true, step: 1 },
      { id: 'A2', label: 'A', badge: '#2', sublabel: 'g=1', kind: 'expanded', parentId: 'S1', edgeLabel: '+1', highlight: true, step: 2 },
      { id: 'G3', label: 'G', badge: '#3', sublabel: 'g=12', kind: 'open', parentId: 'S1', edgeLabel: '+12', step: 2 },
      { id: 'B4', label: 'B', badge: '#4', sublabel: 'g=4', kind: 'expanded', parentId: 'A2', edgeLabel: '+3', highlight: true, step: 3 },
      { id: 'C5', label: 'C', badge: '#5', sublabel: 'g=2', kind: 'open', parentId: 'A2', edgeLabel: '+1', step: 3 },
      { id: 'D6', label: 'D', badge: '#6', sublabel: 'g=7', kind: 'expanded', parentId: 'B4', edgeLabel: '+3', highlight: true, step: 4 },
      { id: 'G7', label: 'G', badge: '#7', sublabel: 'g=10', kind: 'goal', parentId: 'D6', edgeLabel: '+3', highlight: true, step: 5 },
    ],
    stepNotes: {
      1: 'Push S#1 (g=0) onto stack.',
      2: 'Pop S#1 → generate A#2 (g=1) and G#3 (g=12). Push alphabetically so A#2 is on top.',
      3: 'Pop A#2 → generate B#4 (g=4) and C#5 (g=2). B#4 is on top of stack.',
      4: 'Pop B#4 → generate D#6 (g=7).',
      5: 'Pop D#6 → generate G#7 (g=10). Pop G#7 → GOAL reached along S→A→B→D→G (suboptimal cost 10).',
    },
  },

  // 5. ex-to-submit-2122|pts2122-p1|pts2122-p1d|0 — DLS (l = 0)
  'ex-to-submit-2122|pts2122-p1|pts2122-p1d|0': {
    type: 'search-tree',
    title: 'Depth-Limited Search (limit l = 0)',
    nodes: [
      { id: 'S1', label: 'S', badge: '#1', sublabel: 'g=0, d=0 (cutoff)', kind: 'deadend', step: 1 },
    ],
    stepNotes: {
      1: 'Generate S#1 (g=0, d=0). Not a goal and depth equals limit l=0 → cutoff! Gen=1, Explored=1, Expanded=0.',
    },
  },

  // 6. ex-to-submit-2122|pts2122-p1|pts2122-p1d|1 — DLS (l = 1)
  'ex-to-submit-2122|pts2122-p1|pts2122-p1d|1': {
    type: 'search-tree',
    title: 'Depth-Limited Search (limit l = 1)',
    nodes: [
      { id: 'S1', label: 'S', badge: '#1', sublabel: 'g=0, d=0', kind: 'root', highlight: true, step: 1 },
      { id: 'A2', label: 'A', badge: '#2', sublabel: 'g=1, d=1 (limit)', kind: 'deadend', parentId: 'S1', edgeLabel: '+1', step: 2 },
      { id: 'G3', label: 'G', badge: '#3', sublabel: 'g=12, d=1', kind: 'goal', parentId: 'S1', edgeLabel: '+12', highlight: true, step: 2 },
    ],
    stepNotes: {
      1: 'Start at root S#1 (g=0, d=0).',
      2: 'Expand S#1 → generate A#2 (g=1, d=1, cutoff at limit) and G#3 (g=12, d=1) → GOAL found! Gen=3, Explored=3, Expanded=1.',
    },
  },

  // 7. ex-to-submit-2122|pts2122-p1|pts2122-p1e|0 — A* (Tree Search)
  'ex-to-submit-2122|pts2122-p1|pts2122-p1e|0': {
    type: 'search-tree',
    title: 'A* (Tree Search) — Priority Queue by f(n) = g(n) + h(n)',
    nodes: [
      { id: 'S1', label: 'S', badge: '#1', sublabel: 'g=0, h=4, f=4', kind: 'root', highlight: true, step: 1 },
      { id: 'A2', label: 'A', badge: '#2', sublabel: 'g=1, h=2, f=3', kind: 'expanded', parentId: 'S1', edgeLabel: '+1', highlight: true, step: 2 },
      { id: 'G3', label: 'G', badge: '#3', sublabel: 'g=12, h=0, f=12', kind: 'open', parentId: 'S1', edgeLabel: '+12', step: 2 },
      { id: 'B4', label: 'B', badge: '#4', sublabel: 'g=4, h=6, f=10', kind: 'open', parentId: 'A2', edgeLabel: '+3', step: 3 },
      { id: 'C5', label: 'C', badge: '#5', sublabel: 'g=2, h=1, f=3', kind: 'expanded', parentId: 'A2', edgeLabel: '+1', highlight: true, step: 3 },
      { id: 'D6', label: 'D', badge: '#6', sublabel: 'g=3, h=3, f=6', kind: 'open', parentId: 'C5', edgeLabel: '+1', step: 4 },
      { id: 'G7', label: 'G', badge: '#7', sublabel: 'g=4, h=0, f=4', kind: 'goal', parentId: 'C5', edgeLabel: '+2', highlight: true, step: 4 },
    ],
    stepNotes: {
      1: 'Insert S#1 with f = 0 + 4 = 4.',
      2: 'Pop S#1 (f=4) → generate A#2 (f=1+2=3) and G#3 (f=12+0=12).',
      3: 'Pop A#2 (f=3) → generate B#4 (f=4+6=10) and C#5 (f=2+1=3).',
      4: 'Pop C#5 (f=3) → generate D#6 (f=3+3=6) and G#7 (f=4+0=4). Pop G#7 (f=4) → OPTIMAL GOAL!',
    },
  },

  // 8. ex-to-submit-2122|pts2122-p2|pts2122-p2b|0 — Infinite Cycle in Tree-Search DFS
  'ex-to-submit-2122|pts2122-p2|pts2122-p2b|0': {
    type: 'search-tree',
    title: 'DFS (Tree Search) — Infinite Cycle c3 ↔ d3',
    nodes: [
      { id: 'n1', label: 'c3', badge: '#1', sublabel: 'd=0', kind: 'root', highlight: true, step: 1 },
      { id: 'n2', label: 'd3', badge: '#2', sublabel: 'd=1', kind: 'expanded', parentId: 'n1', highlight: true, step: 2 },
      { id: 'n3', label: 'b3', badge: '#3', sublabel: 'd=1', kind: 'open', parentId: 'n1', step: 2 },
      { id: 'n4', label: 'c3', badge: '#4', sublabel: 'd=2 (repeat)', kind: 'duplicate', parentId: 'n2', highlight: true, step: 3 },
      { id: 'n5', label: 'd2', badge: '#5', sublabel: 'd=2', kind: 'open', parentId: 'n2', step: 3 },
      { id: 'n6', label: 'd3', badge: '#6', sublabel: 'd=3 (repeat)', kind: 'duplicate', parentId: 'n4', highlight: true, step: 4 },
      { id: 'n7', label: 'b3', badge: '#7', sublabel: 'd=3', kind: 'open', parentId: 'n4', step: 4 },
      { id: 'n8', label: 'c3', badge: '#8', sublabel: 'd=4 (∞ loop)', kind: 'deadend', parentId: 'n6', highlight: true, step: 5 },
      { id: 'n9', label: 'd2', badge: '#9', sublabel: 'd=4', kind: 'open', parentId: 'n6', step: 5 },
    ],
    stepNotes: {
      1: 'Start DFS tree search at c3#1.',
      2: 'Expand c3#1 → push d3#2 (left) and b3#3 (right).',
      3: 'Expand d3#2 → revisits c3#4 (no closed list in tree search!) and d2#5.',
      4: 'Expand c3#4 → revisits d3#6 and b3#7.',
      5: 'Expand d3#6 → revisits c3#8 → diverges infinitely along c3 → d3 → c3 → ...!',
    },
  },

  // 9. ex-to-submit-2122|pts2122-p6|pts2122-p6a|0 — Markov State Design (State Augmentation)
  'ex-to-submit-2122|pts2122-p6|pts2122-p6a|0': {
    type: 'search-tree',
    title: 'Augmented State Space Tree (position, parity)',
    nodes: [
      { id: 's_1', label: '(1, init)', sublabel: 'start', kind: 'root', highlight: true, step: 1 },
      { id: 's_5e', label: '(5, even)', sublabel: 'sum=5', kind: 'expanded', parentId: 's_1', edgeLabel: 'a=4', step: 2 },
      { id: 's_4o', label: '(4, odd)', sublabel: 'sum=4', kind: 'expanded', parentId: 's_1', edgeLabel: 'a=3', highlight: true, step: 2 },
      { id: 's_3x', label: '3', sublabel: 'invalid (X)', kind: 'deadend', parentId: 's_1', edgeLabel: 'a=2', step: 2 },
      { id: 's_2o', label: '(2, odd)', sublabel: 'sum=2', kind: 'expanded', parentId: 's_1', edgeLabel: 'a=1', step: 2 },
      { id: 's_8o', label: '(8, odd)', sublabel: 'sum=8', kind: 'expanded', parentId: 's_5e', edgeLabel: 'a=3', step: 3 },
      { id: 's_6x1', label: '6', sublabel: 'invalid (X)', kind: 'deadend', parentId: 's_5e', edgeLabel: 'a=1', step: 3 },
      { id: 's_8e', label: '(8, even)', sublabel: 'sum=8', kind: 'expanded', parentId: 's_4o', edgeLabel: 'a=4', highlight: true, step: 3 },
      { id: 's_6x2', label: '6', sublabel: 'invalid (X)', kind: 'deadend', parentId: 's_4o', edgeLabel: 'a=2', step: 3 },
      { id: 's_6x3', label: '6', sublabel: 'invalid (X)', kind: 'deadend', parentId: 's_2o', edgeLabel: 'a=4', step: 3 },
      { id: 's_4e', label: '(4, even)', sublabel: 'sum=4', kind: 'expanded', parentId: 's_2o', edgeLabel: 'a=2', step: 3 },
      { id: 's_10x', label: '10', sublabel: 'invalid (X)', kind: 'deadend', parentId: 's_8o', edgeLabel: 'a=2', step: 4 },
      { id: 's_9f1', label: '9 (f)', sublabel: 'reward +5', kind: 'goal', parentId: 's_8e', edgeLabel: 'a=1', highlight: true, step: 4 },
      { id: 's_7x1', label: '7', sublabel: 'invalid (X)', kind: 'deadend', parentId: 's_4e', edgeLabel: 'a=3', step: 4 },
      { id: 's_5o', label: '(5, odd)', sublabel: 'sum=5', kind: 'expanded', parentId: 's_4e', edgeLabel: 'a=1', step: 4 },
      { id: 's_9f2', label: '9 (f)', sublabel: 'reward +5', kind: 'goal', parentId: 's_5o', edgeLabel: 'a=4', step: 5 },
      { id: 's_7x2', label: '7', sublabel: 'invalid (X)', kind: 'deadend', parentId: 's_5o', edgeLabel: 'a=2', step: 5 },
    ],
    stepNotes: {
      1: 'Start at (1, init). Position alone is non-Markov because allowed next moves depend on move-count parity (even vs. odd).',
      2: 'Depth 1: actions a=4,3,2,1 reach (5,even), (4,odd), invalid 3(X), and (2,odd).',
      3: 'Depth 2: same position 8 appears as (8,odd) vs (8,even) — different future legality!',
      4: 'Depth 3: (8,even) reaches goal 9(f) [+5] via a=1, while (8,odd) can only reach invalid 10(X).',
      5: 'Depth 4: (5,odd) also reaches goal 9(f) [+5] via a=4 (longer valid path).',
    },
  },

  // 10. ps2021-set1|ps2021-s1-ex1|ps2021-s1-ex1-q1|0 — UCS (Tree-Search)
  'ps2021-set1|ps2021-s1-ex1|ps2021-s1-ex1-q1|0': {
    type: 'search-tree',
    title: 'UCS (Tree Search) — Priority Queue by g(n)',
    nodes: [
      { id: 'S1', label: 'S', badge: '#1', sublabel: 'g=0', kind: 'root', highlight: true, step: 1 },
      { id: 'A2', label: 'A', badge: '#2', sublabel: 'g=6', kind: 'expanded', parentId: 'S1', edgeLabel: '+6', step: 2 },
      { id: 'B3', label: 'B', badge: '#3', sublabel: 'g=5', kind: 'expanded', parentId: 'S1', edgeLabel: '+5', highlight: true, step: 2 },
      { id: 'C4', label: 'C', badge: '#4', sublabel: 'g=10', kind: 'expanded', parentId: 'S1', edgeLabel: '+10', step: 2 },
      { id: 'E7', label: 'E', badge: '#7', sublabel: 'g=12', kind: 'expanded', parentId: 'A2', edgeLabel: '+6', step: 4 },
      { id: 'D5', label: 'D', badge: '#5', sublabel: 'g=12', kind: 'expanded', parentId: 'B3', edgeLabel: '+7', step: 3 },
      { id: 'E6', label: 'E', badge: '#6', sublabel: 'g=11', kind: 'expanded', parentId: 'B3', edgeLabel: '+6', highlight: true, step: 3 },
      { id: 'D8', label: 'D', badge: '#8', sublabel: 'g=16', kind: 'expanded', parentId: 'C4', edgeLabel: '+6', step: 5 },
      { id: 'F11', label: 'F', badge: '#11', sublabel: 'g=16', kind: 'expanded', parentId: 'E7', edgeLabel: '+4', step: 8 },
      { id: 'F10', label: 'F', badge: '#10', sublabel: 'g=18', kind: 'expanded', parentId: 'D5', edgeLabel: '+6', step: 7 },
      { id: 'F9', label: 'F', badge: '#9', sublabel: 'g=15', kind: 'expanded', parentId: 'E6', edgeLabel: '+4', highlight: true, step: 6 },
      { id: 'F13', label: 'F', badge: '#13', sublabel: 'g=22', kind: 'open', parentId: 'D8', edgeLabel: '+6', step: 10 },
      { id: 'G14', label: 'G', badge: '#14', sublabel: 'g=19', kind: 'open', parentId: 'F11', edgeLabel: '+3', step: 11 },
      { id: 'G15', label: 'G', badge: '#15', sublabel: 'g=21', kind: 'open', parentId: 'F10', edgeLabel: '+3', step: 12 },
      { id: 'G12', label: 'G', badge: '#12', sublabel: 'g=18', kind: 'goal', parentId: 'F9', edgeLabel: '+3', highlight: true, step: 9 },
    ],
    stepNotes: {
      1: 'Start with S#1 (g=0).',
      2: 'Expand S#1 → A#2 (6), B#3 (5), C#4 (10).',
      3: 'Expand B#3 (5) → D#5 (12), E#6 (11).',
      4: 'Expand A#2 (6) → E#7 (12).',
      5: 'Expand C#4 (10) → D#8 (16).',
      6: 'Expand E#6 (11) → F#9 (15).',
      7: 'Expand D#5 (12) → F#10 (18).',
      8: 'Expand E#7 (12) → F#11 (16).',
      9: 'Expand F#9 (15) → G#12 (18).',
      10: 'Expand D#8 (16) → F#13 (22).',
      11: 'Expand F#11 (16) → G#14 (19).',
      12: 'Expand F#10 (18) → G#15 (21); tie at g=18 extracts G#12 as OPTIMAL GOAL (cost 18: S→B→E→F→G).',
    },
  },

  // 11. ps2021-set1|ps2021-s1-ex1|ps2021-s1-ex1-q2|0 — DFS (Tree-Search, Directed)
  'ps2021-set1|ps2021-s1-ex1|ps2021-s1-ex1-q2|0': {
    type: 'search-tree',
    title: 'DFS (Tree Search, Directed)',
    nodes: [
      { id: 'S1', label: 'S', badge: '#1', sublabel: 'g=0', kind: 'root', highlight: true, step: 1 },
      { id: 'A2', label: 'A', badge: '#2', sublabel: 'g=6', kind: 'expanded', parentId: 'S1', edgeLabel: '+6', highlight: true, step: 2 },
      { id: 'B3', label: 'B', badge: '#3', sublabel: 'g=5', kind: 'open', parentId: 'S1', edgeLabel: '+5', step: 2 },
      { id: 'C4', label: 'C', badge: '#4', sublabel: 'g=10', kind: 'open', parentId: 'S1', edgeLabel: '+10', step: 2 },
      { id: 'E5', label: 'E', badge: '#5', sublabel: 'g=12', kind: 'expanded', parentId: 'A2', edgeLabel: '+6', highlight: true, step: 3 },
      { id: 'F6', label: 'F', badge: '#6', sublabel: 'g=16', kind: 'expanded', parentId: 'E5', edgeLabel: '+4', highlight: true, step: 4 },
      { id: 'G7', label: 'G', badge: '#7', sublabel: 'g=19', kind: 'goal', parentId: 'F6', edgeLabel: '+3', highlight: true, step: 5 },
    ],
    stepNotes: {
      1: 'Start with S#1 (g=0) on LIFO stack.',
      2: 'Expand S#1 → A#2 (6), B#3 (5), C#4 (10). A#2 is popped next.',
      3: 'Expand A#2 → E#5 (12).',
      4: 'Expand E#5 → F#6 (16).',
      5: 'Expand F#6 → G#7 (19). Pop G#7 → GOAL reached along S→A→E→F→G (cost 19).',
    },
  },

  // 12. ps2021-set1|ps2021-s1-ex1|ps2021-s1-ex1-q4|0 — A* Graph-Search (without reopening)
  'ps2021-set1|ps2021-s1-ex1|ps2021-s1-ex1-q4|0': {
    type: 'search-tree',
    title: 'A* Graph-Search (without reopening)',
    nodes: [
      { id: 'S1', label: 'S', badge: '#1', sublabel: 'g=0, h=17, f=17', kind: 'root', highlight: true, step: 1 },
      { id: 'A2', label: 'A', badge: '#2', sublabel: 'g=6, h=10, f=16', kind: 'expanded', parentId: 'S1', edgeLabel: '+6', highlight: true, step: 2 },
      { id: 'B3', label: 'B', badge: '#3', sublabel: 'g=5, h=13, f=18', kind: 'expanded', parentId: 'S1', edgeLabel: '+5', step: 2 },
      { id: 'C4', label: 'C', badge: '#4', sublabel: 'g=10, h=4, f=14', kind: 'expanded', parentId: 'S1', edgeLabel: '+10', step: 2 },
      { id: 'E6', label: 'E', badge: '#6', sublabel: 'g=12, h=4, f=16', kind: 'expanded', parentId: 'A2', edgeLabel: '+6', highlight: true, step: 4 },
      { id: 'D9', label: 'D', badge: '#9', sublabel: 'g=12, h=2, f=14', kind: 'expanded', parentId: 'B3', edgeLabel: '+7', step: 6 },
      { id: 'E10', label: 'E', badge: '#10', sublabel: 'g=11, h=4, f=15 (closed)', kind: 'duplicate', parentId: 'B3', edgeLabel: '+6', step: 6 },
      { id: 'D5', label: 'D', badge: '#5', sublabel: 'g=16, h=2, f=18 (closed)', kind: 'duplicate', parentId: 'C4', edgeLabel: '+6', step: 3 },
      { id: 'F7', label: 'F', badge: '#7', sublabel: 'g=16, h=1, f=17', kind: 'expanded', parentId: 'E6', edgeLabel: '+4', highlight: true, step: 5 },
      { id: 'F11', label: 'F', badge: '#11', sublabel: 'g=18, h=1, f=19', kind: 'open', parentId: 'D9', edgeLabel: '+6', step: 7 },
      { id: 'G8', label: 'G', badge: '#8', sublabel: 'g=19, h=0, f=19', kind: 'goal', parentId: 'F7', edgeLabel: '+3', highlight: true, step: 5 },
    ],
    stepNotes: {
      1: 'Insert S#1 (f=0+17=17).',
      2: 'Pop S#1 → generate A#2 (f=16), B#3 (f=18), C#4 (f=14).',
      3: 'Pop C#4 (f=14) → generate D#5 (f=16+2=18).',
      4: 'Pop A#2 (f=16) → generate E#6 (f=12+4=16).',
      5: 'Pop E#6 (f=16) → generate F#7 (f=16+1=17); pop F#7 → generate G#8 (f=19+0=19).',
      6: 'Pop B#3 (f=18) → generate D#9 (f=14, closed dupe) and E#10 (f=15, closed dupe — not reopened!).',
      7: 'Pop D#9 → F#11 (f=19). Without reopening E, G#8 is extracted with suboptimal cost g=19 (S→A→E→F→G).',
    },
  },

  // 13. ps2021-set1|ps2021-s1-ex2|ps2021-s1-ex2-q3|0 — BFS Graph-Search (Naive State = pos) FAILURE
  'ps2021-set1|ps2021-s1-ex2|ps2021-s1-ex2-q3|0': {
    type: 'search-tree',
    title: 'BFS (Graph Search, Naive State = pos) — FAILURE',
    nodes: [
      { id: 'n1', label: '1', badge: '#1', sublabel: 'd=0', kind: 'root', step: 1 },
      { id: 'n2', label: '2', badge: '#2', sublabel: 'd=1', kind: 'expanded', parentId: 'n1', step: 2 },
      { id: 'n3', label: '4', badge: '#3', sublabel: 'd=1', kind: 'expanded', parentId: 'n1', step: 2 },
      { id: 'n4', label: '5', badge: '#4', sublabel: 'd=1', kind: 'expanded', parentId: 'n1', step: 2 },
      { id: 'n5', label: '4', badge: '#5', sublabel: 'd=2 (closed)', kind: 'duplicate', parentId: 'n2', step: 3 },
      { id: 'n6', label: '8', badge: '#6', sublabel: 'd=2', kind: 'expanded', parentId: 'n3', step: 4 },
      { id: 'n7', label: '8', badge: '#7', sublabel: 'd=2 (closed)', kind: 'duplicate', parentId: 'n4', step: 5 },
      { id: 'n8', label: '9', badge: '#8', sublabel: 'd=3', kind: 'expanded', parentId: 'n6', step: 6 },
      { id: 'n9', label: '11', badge: '#9', sublabel: 'd=3 (dead end)', kind: 'deadend', parentId: 'n6', step: 6 },
      { id: 'n10', label: '11', badge: '#10', sublabel: 'd=4 (closed)', kind: 'duplicate', parentId: 'n8', step: 7 },
    ],
    stepNotes: {
      1: 'Enqueue start position 1#1.',
      2: 'Expand 1#1 → generate 2#2, 4#3, 5#4.',
      3: 'Expand 2#2 → 4#5 is discarded as duplicate (4 already visited).',
      4: 'Expand 4#3 → generate 8#6.',
      5: 'Expand 5#4 → 8#7 is discarded as duplicate (8 already visited).',
      6: 'Expand 8#6 → generate 9#8 and 11#9 (dead end, marks 11 closed!).',
      7: 'Expand 9#8 → 11#10 blocked as duplicate. Queue empty ⇒ FAILURE!',
    },
  },

  // 14. ps2021-set1|ps2021-s1-ex2|ps2021-s1-ex2-q6|0 — GBFS (Tree Search, h1 = 21 - x)
  'ps2021-set1|ps2021-s1-ex2|ps2021-s1-ex2-q6|0': {
    type: 'search-tree',
    title: 'GBFS (Tree Search, h1 = 21 − x)',
    nodes: [
      { id: 'n1', label: '(1, −)', badge: '#1', sublabel: 'h=20', kind: 'root', highlight: true, step: 1 },
      { id: 'n2', label: '(2, O)', badge: '#2', sublabel: 'h=19', kind: 'open', parentId: 'n1', step: 2 },
      { id: 'n3', label: '(4, O)', badge: '#3', sublabel: 'h=17', kind: 'expanded', parentId: 'n1', highlight: true, step: 2 },
      { id: 'n4', label: '(5, E)', badge: '#4', sublabel: 'h=16', kind: 'expanded', parentId: 'n1', step: 2 },
      { id: 'n7', label: '(8, E)', badge: '#7', sublabel: 'h=13', kind: 'expanded', parentId: 'n3', highlight: true, step: 4 },
      { id: 'n5', label: '(8, O)', badge: '#5', sublabel: 'h=13', kind: 'expanded', parentId: 'n4', step: 3 },
      { id: 'n8', label: '(9, O)', badge: '#8', sublabel: 'h=12', kind: 'expanded', parentId: 'n7', highlight: true, step: 5 },
      { id: 'n9', label: '(11, O)', badge: '#9', sublabel: 'h=10 (dead)', kind: 'deadend', parentId: 'n7', step: 5 },
      { id: 'n6', label: '(12, E)', badge: '#6', sublabel: 'h=9 (dead)', kind: 'deadend', parentId: 'n5', step: 3 },
      { id: 'n10', label: '(11, E)', badge: '#10', sublabel: 'h=10', kind: 'expanded', parentId: 'n8', highlight: true, step: 6 },
      { id: 'n11', label: '(12, O)', badge: '#11', sublabel: 'h=9', kind: 'open', parentId: 'n10', step: 7 },
      { id: 'n12', label: '(14, O)', badge: '#12', sublabel: 'h=7', kind: 'expanded', parentId: 'n10', highlight: true, step: 7 },
      { id: 'n13', label: '(18, E)', badge: '#13', sublabel: 'h=3', kind: 'expanded', parentId: 'n12', highlight: true, step: 8 },
      { id: 'n14', label: '(21, O)', badge: '#14', sublabel: 'h=0', kind: 'goal', parentId: 'n13', highlight: true, step: 9 },
    ],
    stepNotes: {
      1: 'Insert (1, −)#1 with h=20.',
      2: 'Expand #1 → (2,O)#2 [h=19], (4,O)#3 [h=17], (5,E)#4 [h=16].',
      3: 'Expand (5,E)#4 [h=16] → (8,O)#5 [h=13] → (12,E)#6 [h=9, dead end].',
      4: 'Backtrack to best open (4,O)#3 [h=17] → generate (8,E)#7 [h=13].',
      5: 'Expand (8,E)#7 → (9,O)#8 [h=12] and (11,O)#9 [h=10, dead end].',
      6: 'Expand (9,O)#8 → (11,E)#10 [h=10].',
      7: 'Expand (11,E)#10 → (12,O)#11 [h=9] and (14,O)#12 [h=7].',
      8: 'Expand (14,O)#12 → (18,E)#13 [h=3].',
      9: 'Expand (18,E)#13 → (21,O)#14 [h=0] → GOAL reached!',
    },
  },

  // 15. ex-sheet1-1718|s1-p1|s1-p1-c|0 — BFS (Tree-Search) Level by Level
  'ex-sheet1-1718|s1-p1|s1-p1-c|0': {
    type: 'search-tree',
    title: 'BFS (Tree Search) — Level-by-Level FIFO Queue',
    nodes: [
      { id: 'A1', label: 'A', badge: '#1', sublabel: 'g=0, d=0', kind: 'root', highlight: true, step: 1 },
      { id: 'B2', label: 'B', badge: '#2', sublabel: 'g=3, d=1', kind: 'expanded', parentId: 'A1', highlight: true, step: 2 },
      { id: 'C3', label: 'C', badge: '#3', sublabel: 'g=2, d=1', kind: 'expanded', parentId: 'A1', step: 2 },
      { id: 'A4', label: 'A', badge: '#4', sublabel: 'g=6, d=2', kind: 'expanded', parentId: 'B2', step: 3 },
      { id: 'C5', label: 'C', badge: '#5', sublabel: 'g=4, d=2', kind: 'expanded', parentId: 'B2', step: 3 },
      { id: 'C6', label: 'C', badge: '#6', sublabel: 'g=8, d=2', kind: 'expanded', parentId: 'B2', step: 3 },
      { id: 'D7', label: 'D', badge: '#7', sublabel: 'g=6, d=2', kind: 'expanded', parentId: 'B2', step: 3 },
      { id: 'E8', label: 'E', badge: '#8', sublabel: 'g=11, d=2', kind: 'goal', parentId: 'B2', highlight: true, step: 3 },
      { id: 'A9', label: 'A', badge: '#9', sublabel: 'g=4, d=2', kind: 'open', parentId: 'C3', step: 4 },
      { id: 'B10', label: 'B', badge: '#10', sublabel: 'g=3, d=2', kind: 'open', parentId: 'C3', step: 4 },
      { id: 'B11', label: 'B', badge: '#11', sublabel: 'g=7, d=2', kind: 'open', parentId: 'C3', step: 4 },
      { id: 'D12', label: 'D', badge: '#12', sublabel: 'g=7, d=2', kind: 'open', parentId: 'C3', step: 4 },
      { id: 'E13', label: 'E', badge: '#13', sublabel: 'g=13, d=2', kind: 'open', parentId: 'C3', step: 4 },
      { id: 'd3_A4', label: '2 children', badge: '#14–15', sublabel: 'd=3', kind: 'open', parentId: 'A4', step: 5 },
      { id: 'd3_C5', label: '5 children', badge: '#16–20', sublabel: 'd=3', kind: 'open', parentId: 'C5', step: 5 },
      { id: 'd3_C6', label: '5 children', badge: '#21–25', sublabel: 'd=3', kind: 'open', parentId: 'C6', step: 5 },
      { id: 'd3_D7', label: '3 children', badge: '#26–28', sublabel: 'd=3', kind: 'open', parentId: 'D7', step: 5 },
    ],
    stepNotes: {
      1: 'Depth 0: enqueue A#1 (g=0).',
      2: 'Expand A#1 → Depth 1: B#2 (g=3) and C#3 (g=2).',
      3: 'Expand B#2 → A#4, C#5, C#6, D#7, E#8 (g=11, GOAL — not yet tested at generation!).',
      4: 'Expand C#3 → A#9, B#10, B#11, D#12, E#13 (FIFO requires expanding level 1 first).',
      5: 'Expand A#4 (2), C#5 (5), C#6 (5), D#7 (3) generating #14–#28 before E#8 is finally extracted as GOAL!',
    },
  },

  // 16. ex-sheet1-1718|s1-p2|s1-p2-a|0 — DFS (Tree-Search) Directed Cycle B → C → B
  'ex-sheet1-1718|s1-p2|s1-p2-a|0': {
    type: 'search-tree',
    title: 'DFS (Tree Search) — Directed Cycle B → C → B',
    nodes: [
      { id: 'A1', label: 'A', badge: '#1', sublabel: 'g=0', kind: 'root', highlight: true, step: 1 },
      { id: 'B2', label: 'B', badge: '#2', sublabel: 'g=3', kind: 'expanded', parentId: 'A1', edgeLabel: '+3', highlight: true, step: 2 },
      { id: 'C4', label: 'C', badge: '#4', sublabel: 'g=8', kind: 'expanded', parentId: 'B2', edgeLabel: '+5', highlight: true, step: 3 },
      { id: 'B6', label: 'B', badge: '#6', sublabel: 'g=9 (cycle)', kind: 'duplicate', parentId: 'C4', edgeLabel: '+1', highlight: true, step: 4 },
      { id: 'C9', label: 'C', badge: '#9', sublabel: 'g=14 (cycle)', kind: 'duplicate', parentId: 'B6', edgeLabel: '+5', highlight: true, step: 5 },
      { id: 'B11', label: 'B', badge: '#11', sublabel: 'g=15 (∞ loop)', kind: 'deadend', parentId: 'C9', edgeLabel: '+1', highlight: true, step: 6 },
    ],
    stepNotes: {
      1: 'Start DFS tree search at A#1 (g=0).',
      2: 'Expand A#1 → B#2 (g=3).',
      3: 'Expand B#2 → C#4 (g=8).',
      4: 'Expand C#4 → revisits B#6 (g=9) — cycle B→C→B detected!',
      5: 'Expand B#6 → revisits C#9 (g=14).',
      6: 'Expand C#9 → revisits B#11 (g=15) → infinite loop without cycle checking!',
    },
  },

  // 17. ex-individual-1819|ind1819-p1|ind1819-p1-b|2 — Annotated BFS Search Tree
  'ex-individual-1819|ind1819-p1|ind1819-p1-b|2': {
    type: 'search-tree',
    title: 'Annotated BFS Search Tree (Graph Search)',
    nodes: [
      { id: 'n1', label: '1', badge: '#1', sublabel: 'd=0', kind: 'root', highlight: true, step: 1 },
      // Depth 1
      { id: 'n2', label: '3', badge: '#2', sublabel: 'd=1', kind: 'expanded', parentId: 'n1', edgeLabel: '+2', step: 2 },
      { id: 'n3', label: '2', badge: '#3', sublabel: 'd=1', kind: 'expanded', parentId: 'n1', edgeLabel: '+1', highlight: true, step: 2 },
      // Depth 2
      { id: 'n4', label: '5', badge: '#4', sublabel: 'd=2', kind: 'expanded', parentId: 'n2', edgeLabel: '+2', step: 3 },
      { id: 'n5', label: '4', badge: '#5', sublabel: 'd=2', kind: 'expanded', parentId: 'n2', edgeLabel: '+1', step: 3 },
      { id: 'n6', label: '6', badge: '#6', sublabel: 'd=2', kind: 'expanded', parentId: 'n3', edgeLabel: '+4', highlight: true, step: 4 },
      { id: 'n7', label: '3', badge: '#7', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n3', edgeLabel: '+1', step: 4 },
      // Depth 3
      { id: 'n8', label: '7', badge: '#8', sublabel: 'd=3', kind: 'expanded', parentId: 'n4', edgeLabel: '+2', step: 5 },
      { id: 'n9', label: '6', badge: '#9', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n4', edgeLabel: '+1', step: 5 },
      { id: 'n10', label: '6', badge: '#10', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n5', edgeLabel: '+2', step: 5 },
      { id: 'n11', label: '5', badge: '#11', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n5', edgeLabel: '+1', step: 5 },
      { id: 'n12', label: '10', badge: '#12', sublabel: 'd=3', kind: 'expanded', parentId: 'n6', edgeLabel: '+4', highlight: true, step: 6 },
      { id: 'n13', label: '7', badge: '#13', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n6', edgeLabel: '+1', step: 6 },
      // Depth 4
      { id: 'n14', label: '9', badge: '#14', sublabel: 'd=4', kind: 'expanded', parentId: 'n8', edgeLabel: '+2', step: 7 },
      { id: 'n15', label: '8', badge: '#15', sublabel: 'd=4', kind: 'expanded', parentId: 'n8', edgeLabel: '+1', step: 7 },
      { id: 'n16', label: '12', badge: '#16', sublabel: 'd=4', kind: 'expanded', parentId: 'n12', edgeLabel: '+2', step: 8 },
      { id: 'n17', label: '11', badge: '#17', sublabel: 'd=4', kind: 'expanded', parentId: 'n12', edgeLabel: '+1', highlight: true, step: 8 },
      // Depth 5
      { id: 'n18', label: '13', badge: '#18', sublabel: 'd=5', kind: 'expanded', parentId: 'n14', edgeLabel: '+4', step: 9 },
      { id: 'n19', label: '10', badge: '#19', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n14', edgeLabel: '+1', step: 9 },
      { id: 'n20', label: '10', badge: '#20', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n15', edgeLabel: '+2', step: 9 },
      { id: 'n21', label: '9', badge: '#21', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n15', edgeLabel: '+1', step: 9 },
      { id: 'n22', label: '14', badge: '#22', sublabel: 'd=5', kind: 'expanded', parentId: 'n16', edgeLabel: '+2', step: 10 },
      { id: 'n23', label: '13', badge: '#23', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n16', edgeLabel: '+1', step: 10 },
      { id: 'n24', label: '15', badge: '#24', sublabel: 'd=5', kind: 'expanded', parentId: 'n17', edgeLabel: '+4', highlight: true, step: 10 },
      { id: 'n25', label: '12', badge: '#25', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n17', edgeLabel: '+1', step: 10 },
      // Depth 6
      { id: 'n26', label: '15', badge: '#26', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n18', edgeLabel: '+2', step: 11 },
      { id: 'n27', label: '14', badge: '#27', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n18', edgeLabel: '+1', step: 11 },
      { id: 'n28', label: '15', badge: '#28', sublabel: 'CLOSED', kind: 'duplicate', parentId: 'n22', edgeLabel: '+1', step: 11 },
      { id: 'n29', label: '16', badge: '#29', sublabel: 'd=6', kind: 'goal', parentId: 'n24', edgeLabel: '+1', highlight: true, step: 12 },
    ],
    stepNotes: {
      1: 'Start BFS at 1#1 (d=0).',
      2: 'Expand 1#1 → generate 3#2 (+2) and 2#3 (+1).',
      3: 'Expand 3#2 → generate 5#4, 4#5.',
      4: 'Expand 2#3 → generate 6#6 and duplicate 3#7 [CLOSED].',
      5: 'Expand 5#4 → 7#8, 6#9 [CLOSED]; expand 4#5 → 6#10, 5#11 [CLOSED].',
      6: 'Expand 6#6 → 10#12, 7#13 [CLOSED].',
      7: 'Expand 7#8 → 9#14, 8#15.',
      8: 'Expand 10#12 → 12#16, 11#17.',
      9: 'Expand 9#14 → 13#18, 10#19 [CLOSED]; expand 8#15 → 10#20, 9#21 [CLOSED].',
      10: 'Expand 12#16 → 14#22, 13#23 [CLOSED]; expand 11#17 → 15#24, 12#25 [CLOSED].',
      11: 'Expand 13#18 → 15#26, 14#27 [CLOSED]; expand 14#22 → 15#28 [CLOSED].',
      12: 'Expand 15#24 → 16#29 [GOAL]! Solution path: 1 → 2 → 6 → 10 → 11 → 15 → 16 (d=6).',
    },
  },

  // 18. ex-individual-1819|ind1819-p1|ind1819-p1-c|2 — Annotated DFS Search Tree
  'ex-individual-1819|ind1819-p1|ind1819-p1-c|2': {
    type: 'search-tree',
    title: 'Annotated DFS Search Tree',
    nodes: [
      { id: 'n1', label: '1', badge: '#1', sublabel: 'd=0', kind: 'root', highlight: true, step: 1 },
      { id: 'n2', label: '3', badge: '#2', sublabel: 'd=1', kind: 'expanded', parentId: 'n1', edgeLabel: '+2', highlight: true, step: 2 },
      { id: 'n3', label: '2', badge: '#3', sublabel: 'open', kind: 'open', parentId: 'n1', edgeLabel: '+1', step: 2 },
      { id: 'n4', label: '5', badge: '#4', sublabel: 'd=2', kind: 'expanded', parentId: 'n2', edgeLabel: '+2', highlight: true, step: 3 },
      { id: 'n5', label: '4', badge: '#5', sublabel: 'open', kind: 'open', parentId: 'n2', edgeLabel: '+1', step: 3 },
      { id: 'n6', label: '7', badge: '#6', sublabel: 'd=3', kind: 'expanded', parentId: 'n4', edgeLabel: '+2', highlight: true, step: 4 },
      { id: 'n7', label: '6', badge: '#7', sublabel: 'open', kind: 'open', parentId: 'n4', edgeLabel: '+1', step: 4 },
      { id: 'n8', label: '9', badge: '#8', sublabel: 'd=4', kind: 'expanded', parentId: 'n6', edgeLabel: '+2', highlight: true, step: 5 },
      { id: 'n9', label: '8', badge: '#9', sublabel: 'open', kind: 'open', parentId: 'n6', edgeLabel: '+1', step: 5 },
      { id: 'n10', label: '13', badge: '#10', sublabel: 'd=5', kind: 'expanded', parentId: 'n8', edgeLabel: '+4', highlight: true, step: 6 },
      { id: 'n11', label: '11', badge: '#11', sublabel: 'open', kind: 'open', parentId: 'n8', edgeLabel: '+2', step: 6 },
      { id: 'n12', label: '15', badge: '#12', sublabel: 'DEAD END', kind: 'deadend', parentId: 'n10', edgeLabel: '+2', step: 7 },
      { id: 'n13', label: '14', badge: '#13', sublabel: 'd=6', kind: 'expanded', parentId: 'n10', edgeLabel: '+1', highlight: true, step: 7 },
      { id: 'n14', label: '16', badge: '#14', sublabel: 'd=7', kind: 'goal', parentId: 'n13', edgeLabel: '+2', highlight: true, step: 8 },
    ],
    stepNotes: {
      1: 'Start DFS at 1#1 (d=0).',
      2: 'Expand 1#1 → 3#2 (+2), 2#3 (+1, open).',
      3: 'Expand 3#2 → 5#4 (+2), 4#5 (+1, open).',
      4: 'Expand 5#4 → 7#6 (+2), 6#7 (+1, open).',
      5: 'Expand 7#6 → 9#8 (+2), 8#9 (+1, open).',
      6: 'Expand 9#8 → 13#10 (+4), 11#11 (+2, open).',
      7: 'Expand 13#10 → 15#12 [DEAD END], 14#13 (+1).',
      8: 'Expand 14#13 → 16#14 [GOAL]! Solution path: 1 → 3 → 5 → 7 → 9 → 13 → 14 → 16 (d=7).',
    },
  },
};

import type { ProblemCollection } from '../../types';

export const EXAM_JUN_2022: ProblemCollection = {
  id: 'exam-jun-2022',
  kind: 'exam',
  title: 'June 2022 Official Exam',
  subtitle: 'Intelligent Systems (2021/2022) — 9 June 2022',
  year: '2022',
  sourceFile: 'june2022.pdf',
  description:
    'Complete official exam covering directed cyclic state-space search (BFS, DFS Tree-Search loop, GBFS, A*, heuristic admissibility, and degenerate H → G analysis), 3-ply Alpha-Beta pruning, 6-state circular Q-Learning (3 episodes & policy convergence), unordered subset key optimization (HC neighborhood, GA crossover & mutation), and Email Read Decision Tree induction & Laplace pruning.',
  problems: [
    // =========================================================================
    // QUESTION 1: STATE-SPACE SEARCH
    // =========================================================================
    {
      id: 'jun2022-q1',
      number: 'Question 1',
      title: 'State-Space Search on Directed Cyclic Graph (A → G)',
      points: '3.50 pts',
      topics: [
        'BFS (Graph-Search)',
        'DFS (Tree-Search)',
        'Greedy Best-First Search (Graph-Search)',
        'A* (Tree-Search)',
        'Admissibility & Dead-End Analysis',
      ],
      unitIds: ['unit-2', 'unit-3'],
      statement:
        'We are given the directed graph in Figure 1 where nodes are states, directed links are actions labeled with their cost, and green dashed squares show heuristic values $h(n)$. We want to find a path from $A$ to $G$. Successors are generated in alphabetical order, and ties in the open list are broken by choosing the oldest node.',
      figures: [
        {
          src: '/figures/exams/jun2022_q1_graph.png',
          caption:
            'Figure 1: Directed search graph from Initial state A to Goal state G with edge costs and heuristic values h(n). Note the cycle D → C → E → D and dead-end F.',
        },
      ],
      dataTables: [
        {
          caption: 'Directed Graph Adjacency List (alphabetical order) & Heuristic Values h(n)',
          headers: ['State', 'h(n)', 'Outgoing Directed Successors (state: cost)'],
          rows: [
            ['A (Initial)', '5', 'B: 3, D: 1'],
            ['B', '5', 'D: 2, E: 1, F: 2'],
            ['C', '5', 'E: 5, F: 4, G: 3, H: 3'],
            ['D', '7', 'C: 2'],
            ['E', '3', 'D: 3, F: 3'],
            ['F', '3', '— (dead end)'],
            ['G (Goal)', '0', '—'],
            ['H', '3', 'F: 5'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jun2022-q1a',
          label: '(a)',
          prompt: 'Apply breadth-first search (BFS) in graph search. [0.5 pts]',
          steps: [
            {
              title: 'Step-by-Step BFS Graph-Search Trace',
              methodUsed: 'Breadth-First Search (FIFO Queue, Graph-Search)',
              unitRef: 'unit-2',
              explanation:
                'Expand level-by-level testing Goal and `explored` upon extraction. Notice that `F6` has no successors, yet expanding `F6` still counts as **expanded** (`Expand(F6)` is called and returns `∅`, adding `F` to `explored`). Also `G12` is generated at step 7 when `C7` expands, but only extracted at step 12 after discarding `D8, F9, E10, F11`.',
              table: {
                caption: 'BFS Graph-Search Complete Execution Trace',
                headers: ['Step', 'Extracted', 'Depth', 'g(n)', 'Action', 'Generated Successors', 'Explored Set (after)'],
                rows: [
                  ['1', 'A1', '0', '0', 'Expand', 'B2(3), D3(1)', '{A}'],
                  ['2', 'B2', '1', '3', 'Expand', 'D4(5), E5(4), F6(5)', '{A, B}'],
                  ['3', 'D3', '1', '1', 'Expand', 'C7(3)', '{A, B, D}'],
                  ['4', 'D4', '2', '5', 'Discard (in explored)', '—', '{A, B, D}'],
                  ['5', 'E5', '2', '4', 'Expand', 'D8(7), F9(7)', '{A, B, D, E}'],
                  ['6', 'F6', '2', '5', 'Expand (no children)', '∅', '{A, B, D, E, F}'],
                  ['7', 'C7', '2', '3', 'Expand', 'E10(8), F11(7), G12(6), H13(6)', '{A, B, D, E, F, C}'],
                  ['8', 'D8', '3', '7', 'Discard (in explored)', '—', '{A, B, D, E, F, C}'],
                  ['9', 'F9', '3', '7', 'Discard (in explored)', '—', '{A, B, D, E, F, C}'],
                  ['10', 'E10', '3', '8', 'Discard (in explored)', '—', '{A, B, D, E, F, C}'],
                  ['11', 'F11', '3', '7', 'Discard (in explored)', '—', '{A, B, D, E, F, C}'],
                  ['12', 'G12', '3', '6', 'GOAL FOUND', '—', 'Terminates'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated BFS Graph-Search Tree:\n' +
                '(A1)\n' +
                ' ├── (B2, g=3)\n' +
                ' │    ├── ==D4==\n' +
                ' │    ├── (E5, g=4)\n' +
                ' │    │    ├── ==D8==\n' +
                ' │    │    └── ==F9==\n' +
                ' │    └── (F6, g=5)  [dead end]\n' +
                ' └── (D3, g=1)\n' +
                '      └── (C7, g=3)\n' +
                '           ├── ==E10==\n' +
                '           ├── ==F11==\n' +
                '           ├── [G12, g=6]  <-- GOAL\n' +
                '           └── H13 (open)',
              result: 'Path: A → D → C → G | Depth = 3 | Cost = 6 | Generated = 13, Explored = 12, Expanded = 6',
            },
          ],
          finalAnswer:
            'Solution: **A → D → C → G** (via `G12`), **Depth = 3**, **Cost = 6** ($1 + 2 + 3$). **Generated = 13**, **Explored = 12**, **Expanded = 6** (`A1, B2, D3, E5, F6, C7`).',
        },
        {
          id: 'jun2022-q1b',
          label: '(b)',
          prompt: 'Apply depth-first search (DFS) in tree search. [0.5 pts]',
          steps: [
            {
              title: 'Step-by-Step DFS Tree-Search Trace (Directed Cycle Trap!)',
              methodUsed: 'Depth-First Search (LIFO Stack, Tree-Search)',
              unitRef: 'unit-2',
              explanation:
                'In **Tree-Search** DFS (no `explored` set), successors are prepended alphabetically so the alphabetically first child is always extracted next. Look at what happens when `C7` expands: it generates `E8, F9, G10, H11`. Because goal testing occurs on **extraction** (not generation) and **`E` comes alphabetically before `G`**, DFS plunges into `E8` → `D12` → `C14` → `E15` → `D19` → `C21` → ... repeating the directed cycle **$D \\rightarrow C \\rightarrow E \\rightarrow D$ forever** and never extracting `G10`!',
              table: {
                caption: 'First 8 Steps of DFS Tree-Search (Infinite Cycle D → C → E → D)',
                headers: ['Step', 'Extracted', 'Depth', 'g(n)', 'Generated Successors', 'Open (front → rear)'],
                rows: [
                  ['1', 'A1', '0', '0', 'B2(3), D3(1)', '[B2, D3]'],
                  ['2', 'B2', '1', '3', 'D4(5), E5(4), F6(5)', '[D4, E5, F6, D3]'],
                  ['3', 'D4', '2', '5', 'C7(7)', '[C7, E5, F6, D3]'],
                  ['4', 'C7', '3', '7', 'E8(12), F9(11), G10(10), H11(10)', '[E8, F9, G10, H11, E5, F6, D3]'],
                  ['5', 'E8', '4', '12', 'D12(15), F13(15)', '[D12, F13, F9, G10, H11, ...]'],
                  ['6', 'D12', '5', '15', 'C14(17)', '[C14, F13, F9, G10, H11, ...]'],
                  ['7', 'C14', '6', '17', 'E15(22), F16(21), G17(20), H18(20)', '[E15, F16, G17, H18, F13, ...]'],
                  ['8', 'E15', '7', '22', 'D19(25), F20(25)', '[D19, F20, F16, G17, ...] → ∞'],
                ],
              },
              diagram:
                'DFS Tree-Search Infinite Branch (never extracts G10!):\n' +
                '(A1)\n' +
                ' ├── (B2)\n' +
                ' │    ├── (D4)\n' +
                ' │    │    └── (C7)\n' +
                ' │    │         ├── (E8)\n' +
                ' │    │         │    ├── (D12)\n' +
                ' │    │         │    │    └── (C14)\n' +
                ' │    │         │    │         ├── (E15) -> (D19) -> (C21) -> ... ∞\n' +
                ' │    │         │    │         ├── F16, G17, H18\n' +
                ' │    │         │    └── F13\n' +
                ' │    │         ├── F9\n' +
                ' │    │         ├── G10 (open, NEVER extracted!)\n' +
                ' │    │         └── H11\n' +
                ' │    ├── E5\n' +
                ' │    └── F6\n' +
                ' └── D3',
              result: 'Does not terminate — trapped in infinite cycle D → C → E → D.',
            },
          ],
          finalAnswer:
            '**Does not terminate (no solution found).** Under Tree-Search DFS (no `explored` set, extraction-time goal test, alphabetical order), the search follows `A1 → B2 → D4 → C7 → E8 → D12 → C14 → E15 → ...`, looping infinitely on the directed cycle $D \\rightarrow C \\rightarrow E \\rightarrow D$ and never reaching `G10`. (Depth, Cost, Generated, Explored, Expanded $\\rightarrow \\infty$.)',
        },
        {
          id: 'jun2022-q1c',
          label: '(c)',
          prompt: 'Apply Greedy Best-First Search in graph search using the given heuristic. [0.75 pts]',
          steps: [
            {
              title: 'Step-by-Step GBFS Graph-Search Trace',
              methodUsed: 'Greedy Best-First Search (Graph-Search, f(n) = h(n))',
              unitRef: 'unit-3',
              formula: 'f(n) = h(n)',
              explanation:
                'Order `open` by ascending $h(n)$, breaking ties by oldest node. Because `h(E) = h(F) = 3` are smaller than `h(D) = 7`, GBFS first explores `B2(5) → E5(3) → F6(3)` (dead end!) and discards `F8(3)` before backtracking to the oldest remaining `h = 7` node **`D3`** (`D3 → C9 → G12`)!',
              table: {
                caption: 'GBFS Graph-Search Complete Execution Trace',
                headers: ['Step', 'Extracted', 'd', 'g(n)', 'h(n)', 'Action', 'Generated Successors', 'Explored Set'],
                rows: [
                  ['1', 'A1', '0', '0', '5', 'Expand', 'B2(g=3,h=5), D3(g=1,h=7)', '{A}'],
                  ['2', 'B2', '1', '3', '5', 'Expand', 'D4(5,h=7), E5(4,h=3), F6(5,h=3)', '{A, B}'],
                  ['3', 'E5', '2', '4', '3', 'Expand', 'D7(7,h=7), F8(7,h=3)', '{A, B, E}'],
                  ['4', 'F6', '2', '5', '3', 'Expand (no children)', '∅', '{A, B, E, F}'],
                  ['5', 'F8', '3', '7', '3', 'Discard (in explored)', '—', '{A, B, E, F}'],
                  ['6', 'D3', '1', '1', '7', 'Expand', 'C9(3,h=5)', '{A, B, E, F, D}'],
                  ['7', 'C9', '2', '3', '5', 'Expand', 'E10(8,h=3), F11(7,h=3), G12(6,h=0), H13(6,h=3)', '{A, B, E, F, D, C}'],
                  ['8', 'G12', '3', '6', '0', 'GOAL FOUND', '—', 'Terminates'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated GBFS Graph-Search Tree:\n' +
                '(A1, h=5)\n' +
                ' ├── (B2, h=5)\n' +
                ' │    ├── D4 (h=7)\n' +
                ' │    ├── (E5, h=3)\n' +
                ' │    │    ├── D7 (h=7)\n' +
                ' │    │    └── ==F8== (h=3)\n' +
                ' │    └── (F6, h=3) [dead end]\n' +
                ' └── (D3, h=7)\n' +
                '      └── (C9, h=5)\n' +
                '           ├── E10 (h=3)\n' +
                '           ├── F11 (h=3)\n' +
                '           ├── [G12, h=0, g=6]  <-- GOAL\n' +
                '           └── H13 (h=3)',
              result: 'Path: A → D → C → G | Depth = 3 | Cost = 6 | Generated = 13, Explored = 8, Expanded = 6',
            },
          ],
          finalAnswer:
            'Solution: **A → D → C → G** (via `G12`), **Depth = 3**, **Cost = 6** ($1 + 2 + 3$). **Generated = 13**, **Explored = 8**, **Expanded = 6** (`A1, B2, E5, F6, D3, C9`).',
        },
        {
          id: 'jun2022-q1d',
          label: '(d)',
          prompt: 'Apply the A* algorithm in tree search using the given heuristic. [0.75 pts]',
          steps: [
            {
              title: 'Step-by-Step A* Tree-Search Trace',
              methodUsed: 'A* Tree-Search (f(n) = g(n) + h(n))',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n)',
              explanation:
                'Order `open` by ascending $f(n) = g(n) + h(n)$, breaking ties by oldest node (no `explored` set in Tree-Search). Watch the ties at $f = 8$: `B2(8)` before `D3(8)`; after `E5(7)`, `D3(8)` is older than `F6(8)` so `D3` expands to `C9(8)`; then `F6(8)` is older than `C9(8)` so `F6` expands (dead end); then `C9(8)` generates `G12(f=6)` which is immediately extracted next!',
              table: {
                caption: 'A* Tree-Search Complete Execution Trace',
                headers: ['Step', 'Extracted', 'd', 'g+h=f', 'Action', 'Generated Successors (g+h=f)', 'Open (sorted by f, id)'],
                rows: [
                  ['1', 'A1', '0', '0+5=5', 'Expand', 'B2(3+5=8), D3(1+7=8)', '[B2(8), D3(8)]'],
                  ['2', 'B2', '1', '3+5=8', 'Expand', 'D4(5+7=12), E5(4+3=7), F6(5+3=8)', '[E5(7), D3(8), F6(8), D4(12)]'],
                  ['3', 'E5', '2', '4+3=7', 'Expand', 'D7(7+7=14), F8(7+3=10)', '[D3(8), F6(8), F8(10), D4(12), D7(14)]'],
                  ['4', 'D3', '1', '1+7=8', 'Expand', 'C9(3+5=8)', '[F6(8), C9(8), F8(10), D4(12), D7(14)]'],
                  ['5', 'F6', '2', '5+3=8', 'Expand (no children)', '∅', '[C9(8), F8(10), D4(12), D7(14)]'],
                  ['6', 'C9', '2', '3+5=8', 'Expand', 'E10(8+3=11), F11(7+3=10), G12(6+0=6), H13(6+3=9)', '[G12(6), H13(9), F8(10), F11(10), E10(11), ...]'],
                  ['7', 'G12', '3', '6+0=6', 'GOAL FOUND', '—', 'Terminates'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated A* Tree-Search Tree:\n' +
                '(A1, f=5)\n' +
                ' ├── (B2, f=8)\n' +
                ' │    ├── D4 (f=12)\n' +
                ' │    ├── (E5, f=7)\n' +
                ' │    │    ├── D7 (f=14)\n' +
                ' │    │    └── F8 (f=10)\n' +
                ' │    └── (F6, f=8) [dead end]\n' +
                ' └── (D3, f=8)\n' +
                '      └── (C9, f=8)\n' +
                '           ├── E10 (f=11)\n' +
                '           ├── F11 (f=10)\n' +
                '           ├── [G12, f=6, g=6]  <-- GOAL\n' +
                '           └── H13 (f=9)',
              result: 'Path: A → D → C → G | Depth = 3 | Cost = 6 (Optimal) | Generated = 13, Explored = 7, Expanded = 6',
            },
          ],
          finalAnswer:
            'Solution: **A → D → C → G** (via `G12`), **Depth = 3**, **Cost = 6** ($1 + 2 + 3$, optimal!). **Generated = 13**, **Explored = 7**, **Expanded = 6** (`A1, B2, E5, D3, F6, C9`).',
        },
        {
          id: 'jun2022-q1e1',
          label: '(e.1)',
          prompt:
            'Is the given heuristic admissible? Justify your answer. If no, provide your own admissible heuristic; if yes, provide a more informed admissible heuristic. [0.5 pts]',
          steps: [
            {
              title: 'Compare h(n) Against True Shortest-Path Costs h*(n)',
              methodUsed: 'Admissibility Verification (h(n) ≤ h*(n))',
              unitRef: 'unit-3',
              formula: 'h(n) \\le h^*(n) \\quad \\forall n',
              explanation:
                'Compute the exact minimum path cost $h^*(n)$ from every state to goal $G$:',
              table: {
                caption: 'Admissibility Check: Given h(n) vs True Cost h*(n)',
                headers: ['State n', 'Shortest Path to G', 'True Cost h*(n)', 'Given h(n)', 'Admissible? (h ≤ h*)', 'Proposed Admissible h′(n)'],
                rows: [
                  ['A', 'A → D → C → G', '1 + 2 + 3 = 6', '5', 'Yes (5 ≤ 6)', '5 (or 6)'],
                  ['B', 'B → D → C → G', '2 + 2 + 3 = 7', '5', 'Yes (5 ≤ 7)', '5 (or 7)'],
                  ['C', 'C → G', '3', '5', 'NO (5 > 3 — VIOLATION!)', '3'],
                  ['D', 'D → C → G', '2 + 3 = 5', '7', 'NO (7 > 5 — VIOLATION!)', '5'],
                  ['E', 'E → D → C → G', '3 + 2 + 3 = 8', '3', 'Yes (3 ≤ 8)', '3 (or 8)'],
                  ['F', 'No path to G', '∞', '3', 'Yes (3 ≤ ∞)', '3'],
                  ['G', 'Goal', '0', '0', 'Yes (0 ≤ 0)', '0'],
                  ['H', 'No path to G (H → F)', '∞', '3', 'Yes (3 ≤ ∞)', '3'],
                ],
              },
              result: 'NOT admissible because h(C) = 5 > h*(C) = 3 and h(D) = 7 > h*(D) = 5.',
            },
          ],
          finalAnswer:
            '**No, the given heuristic is NOT admissible**, because it overestimates the true minimum cost to $G$ at two states: **$h(C) = 5 > h^*(C) = 3$** (path $C \\rightarrow G$) and **$h(D) = 7 > h^*(D) = 5$** (path $D \\rightarrow C \\rightarrow G$).\n' +
            'A valid **admissible heuristic** $h\'$ is obtained by reducing those two values to satisfy $h\'(n) \\le h^*(n)$ everywhere — for example: **$h\'(A)=5, h\'(B)=5, h\'(C)=3, h\'(D)=5, h\'(E)=3, h\'(F)=3, h\'(G)=0, h\'(H)=3$** (or setting $h\'(n) = h^*(n)$ for reachable states: $A:6, B:7, C:3, D:5, E:8, F:3, G:0, H:3$).',
        },
        {
          id: 'jun2022-q1e2',
          label: '(e.2)',
          prompt:
            'If we use initial state H and final state G, is it true that no matter which strategy (from those seen in class) is used, the steps executed are the same? Explain clearly. [0.5 pts]',
          steps: [
            {
              title: 'Analyze Reachable Subgraph from Initial State H',
              methodUsed: 'Search-Tree Structure Analysis',
              unitRef: 'unit-2',
              explanation:
                'Inspect the outgoing directed edges starting from `H`: `H` has **only one outgoing edge** (`H → F`, cost 5), and `F` has **zero outgoing edges** (dead end!). Therefore, the entire search space reachable from `H` consists of just **two nodes**:\n' +
                '1. Start with `open = [H1]`.\n' +
                '2. Extract `H1` (only node in `open`!): not goal (`H ≠ G`), expand `H1` → generates single successor `F2`, so `open = [F2]`.\n' +
                '3. Extract `F2` (only node in `open`!): not goal (`F ≠ G`), expand `F2` → generates `∅`, so `open = ∅`.\n' +
                '4. Return **failure** (goal `G` is unreachable from `H`).\n\n' +
                'Because `open` **never contains more than 1 node at any instant** and there are **no repeated states or cycles**, the ordering criterion ($\\text{depth}$, $-\\text{depth}$, $g(n)$, $h(n)$, or $g(n)+h(n)$) and Tree-Search vs. Graph-Search make **zero difference**: BFS, UCS, DFS, GBFS, and A* (and DLS for any limit $l \\ge 1$) all execute the **exact same steps** (`Generated = 2, Explored = 2, Expanded = 2`, returning `failure`). *(Only the trivial degenerate case of DLS with $l = 0$ would stop at `H1` with `cutoff`, and IDS starts at $l = 0$ before running $l = 1$ which repeats `H1 → F2 → failure`.)*',
              diagram:
                'Complete Search Tree from H (identical for BFS, UCS, DFS, GBFS, A*):\n' +
                '(H1, d=0, g=0, h=3)\n' +
                ' └── (F2, d=1, g=5, h=3)  --> no successors --> open = ∅ --> FAILURE',
              result: 'TRUE for all standard strategies (BFS, UCS, DFS, GBFS, A*): open never has > 1 node and there are no cycles.',
            },
          ],
          finalAnswer:
            '**Yes (for all standard strategies: BFS, UCS, DFS, GBFS, A*, in both Tree and Graph search, as well as DLS with $l \\ge 1$).** From `H`, the only outgoing edge leads to `F` (`H → F`), and `F` is a dead end with no outgoing edges. Thus `open` **never holds more than one node at a time** (`[H1]` → `[F2]` → `∅`) and there are no repeated states, so the strategy\'s priority/queue ordering never influences any decision: every strategy extracts/expands `H1`, then `F2`, and returns **failure** (`Generated = 2, Explored = 2, Expanded = 2`). *(Note: IDS / DLS with $l = 0$ is the sole edge case that checks depth 0 first before reaching failure at $l = 1$.)*',
        },
      ],
    },

    // =========================================================================
    // QUESTION 2: ALPHA-BETA PRUNING
    // =========================================================================
    {
      id: 'jun2022-q2',
      number: 'Question 2',
      title: 'Minimax with Alpha-Beta Pruning (3-Ply Ternary Game Tree)',
      points: '1.50 pts',
      topics: ['Minimax', 'Alpha-Beta Pruning', 'Non-Strict Cutoff (α ≥ β)', 'Ungenerated Node Count'],
      unitIds: ['unit-4'],
      statement:
        'Consider the 3-ply game tree between MAX (upward triangle) and MIN (downward triangle) in Figure 2, with 27 terminal leaf utilities (40 total nodes). Apply Minimax with alpha-beta pruning, detail the process and result, and indicate how many nodes are not generated.',
      figures: [
        {
          src: '/figures/exams/jun2022_q2_gametree.png',
          caption:
            'Figure 2 (rotated upright for readability): 3-ply ternary game tree with Root MAX (▲), Level-1 MIN (▼: M1–M3), Level-2 MAX (▲: X1–X9), and 27 square terminal leaves.',
        },
      ],
      subQuestions: [
        {
          id: 'jun2022-q2a',
          label: 'Solution',
          prompt: 'Apply Alpha-Beta pruning left-to-right, determine the root minimax value and best move, and count all ungenerated nodes.',
          steps: [
            {
              title: 'Subtree M1 (Left MIN) → Value = −14',
              methodUsed: 'Alpha-Beta Search (α ≥ β)',
              unitRef: 'unit-4',
              explanation:
                'Label Level-1 MIN nodes `M1, M2, M3` and Level-2 MAX nodes `X1..X9`. Start at Root MAX with $(\\alpha, \\beta) = (-\\infty, +\\infty)$:\n' +
                '- **`X1` ($-\\infty, +\\infty$)**: visits `-11, 0, 4` ⇒ $v(X_1) = 4$. Back to `M1`: $v(M_1) = 4, \\beta = 4$.\n' +
                '- **`X2` ($-\\infty, 4$)**: visits `1` ($v=1$), then `7` ($v=7, \\alpha = 7 \\ge \\beta = 4$) ⇒ **β-PRUNE!** Skips 1 leaf: **`19`**.\n' +
                '- **`X3` ($-\\infty, 4$)**: visits `-14, -15, -18` ⇒ $v(X_3) = -14$. Back to `M1`: $v(M_1) = \\min(4, 7, -14) = -14$.\n' +
                '- Back to **Root MAX**: $v(\\text{Root}) = -14$, **$\\alpha = -14$**.',
              result: 'M1 = −14; Root α = −14; 1 leaf pruned (19).',
            },
            {
              title: 'Subtree M2 (Middle MIN) → Value = −7',
              methodUsed: 'Alpha-Beta Search',
              unitRef: 'unit-4',
              explanation:
                'Enter `M2` with $(\\alpha = -14, \\beta = +\\infty)$:\n' +
                '- **`X4` ($-14, +\\infty$)**: visits `7, -7, 14` ⇒ $v(X_4) = 14$. Back to `M2`: $v(M_2) = 14, \\beta = 14$.\n' +
                '- **`X5` ($-14, 14$)**: visits `-7, -12, -18` ⇒ $v(X_5) = -7$. Back to `M2`: $v(M_2) = -7, \\beta = -7$. (No prune since $\\alpha = -14 < \\beta = -7$.)\n' +
                '- **`X6` ($-14, -7$)**: visits `8` ⇒ $v = 8, \\alpha = 8 \\ge \\beta = -7$ ⇒ **β-PRUNE!** Skips 2 leaves: **`-9, -16`**.\n' +
                '- Back to `M2`: $v(M_2) = \\min(14, -7, 8) = -7$. Back to **Root MAX**: $v(\\text{Root}) = \\max(-14, -7) = -7$, **$\\alpha = -7$**.',
              result: 'M2 = −7; Root α = −7; 2 leaves pruned (−9, −16).',
            },
            {
              title: 'Subtree M3 (Right MIN) → Value = 7 (Optimal Move!)',
              methodUsed: 'Alpha-Beta Search',
              unitRef: 'unit-4',
              explanation:
                'Enter `M3` with $(\\alpha = -7, \\beta = +\\infty)$:\n' +
                '- **`X7` ($-7, +\\infty$)**: visits `5, 7, -1` ⇒ $v(X_7) = 7$. Back to `M3`: $v(M_3) = 7, \\beta = 7$.\n' +
                '- **`X8` ($-7, 7$)**: visits `17` ⇒ $v = 17, \\alpha = 17 \\ge \\beta = 7$ ⇒ **β-PRUNE!** Skips 2 leaves: **`-4, 16`**.\n' +
                '- **`X9` ($-7, 7$)**: visits `-8` ($v=-8$), then `11` ⇒ $v = 11, \\alpha = 11 \\ge \\beta = 7$ ⇒ **β-PRUNE!** Skips 1 leaf: **`-8`**.\n' +
                '- Back to `M3`: $v(M_3) = \\min(7, 17, 11) = 7$. Back to **Root MAX**: $v(\\text{Root}) = \\max(-14, -7, 7) = \\mathbf{7}$ (chooses right branch **`M3`**).',
              diagram:
                'Annotated Alpha-Beta Game Tree (✂ = pruned / not generated):\n' +
                '                                 ▲ [ROOT MAX: v=7, α=7]\n' +
                '               /                            |                            \\\n' +
                '        ▼ (M1 MIN: -14)              ▼ (M2 MIN: -7)               ▼ (M3 MIN: 7) ★\n' +
                '       /       |       \\            /       |       \\            /       |       \\\n' +
                '   ▲[X1:4] ▲[X2:≥7] ▲[X3:-14]   ▲[X4:14] ▲[X5:-7] ▲[X6:≥8]   ▲[X7:7] ▲[X8:≥17] ▲[X9:≥11]\n' +
                '   / | \\    / | \\     / | \\      / | \\    / | \\    / | \\     / | \\    /  |  \\    / | \\\n' +
                ' -11 0 4   1  7 ✂19 -14-15-18   7 -7 14 -7-12-18  8 ✂-9✂-16 5 7 -1  17 ✂-4 ✂16 -8 11 ✂-8\n' +
                '\n' +
                'Pruned nodes: 0 internal nodes + 6 leaf nodes (19, -9, -16, -4, 16, -8) = 6 nodes NOT generated.',
              table: {
                caption: 'Summary of Pruned (Ungenerated) Nodes',
                headers: ['Pruning Site', 'Condition Triggered', 'Internal Nodes Skipped', 'Leaf Nodes Skipped', 'Total Skipped'],
                rows: [
                  ['MAX X2', 'α = 7 ≥ β = 4', '0', '1 (19)', '1'],
                  ['MAX X6', 'α = 8 ≥ β = −7', '0', '2 (−9, −16)', '2'],
                  ['MAX X8', 'α = 17 ≥ β = 7', '0', '2 (−4, 16)', '2'],
                  ['MAX X9', 'α = 11 ≥ β = 7', '0', '1 (−8)', '1'],
                  ['TOTAL', '—', '0 internal nodes', '6 leaf nodes', '6 nodes (34/40 generated)'],
                ],
                highlightLastRow: true,
              },
              result: 'Root Minimax value = 7 (Right branch M3); 6 leaf nodes not generated (34/40 generated).',
            },
          ],
          finalAnswer:
            'The root MAX minimax value is **7**, achieved by selecting the **right branch ($M_3$)** ($M_1 = -14, M_2 = -7, M_3 = 7$). Thanks to alpha-beta pruning, **6 nodes are not generated** out of 40 total nodes (all 6 are leaf nodes: **`19, -9, -16, -4, 16, -8`**; 34 nodes are generated).',
        },
      ],
    },

    // =========================================================================
    // QUESTION 3: Q-LEARNING ON 6-STATE RING
    // =========================================================================
    {
      id: 'jun2022-q3',
      number: 'Question 3',
      title: 'Q-Learning on a 6-State Circular Environment',
      points: '1.50 pts',
      topics: ['Q-Learning (Greedy / No Exploration)', 'Episode-by-Episode Q-Table Trace', 'Policy Optimality & Convergence'],
      unitIds: ['unit-5'],
      statement:
        'Consider the 6-state ring $\\{1, 2, 3, 4, 5, 6\\}$ in Figure 3, with initial state `1` and final (terminal) state `4`. The agent moves deterministically to contiguous states via clockwise (`R`: $1\\to 2\\to 3\\to 4\\to 5\\to 6\\to 1$) or counterclockwise (`C`: $1\\to 6\\to 5\\to 4\\to 3\\to 2\\to 1$). Rewards are $+5$ for final state `4` and $-1$ for all other states. Ties break in favor of `R` over `C`. Use $\\alpha = 0.5$, $\\gamma = 1.0$, and **no exploration** (purely greedy).',
      figures: [
        {
          src: '/figures/exams/jun2022_q3_rl.png',
          caption:
            'Figure 3: 6-state circular RL environment with initial state 1 (triangle marker), terminal state 4 (green), and clockwise (R) / counterclockwise (C) actions.',
        },
      ],
      subQuestions: [
        {
          id: 'jun2022-q3a',
          label: '(a)',
          prompt: 'Run three complete episodes of the Q-learning algorithm. Show the initial Q-table and the Q-table after each episode with all steps detailed.',
          steps: [
            {
              title: 'Initial Q-Table & UCLM Q-Learning Update Rule',
              methodUsed: 'Model-Free Q-Learning (α = 0.5, γ = 1.0, Greedy)',
              unitRef: 'unit-5',
              formula:
                '\\hat{Q}(s, a) \\leftarrow (1 - \\alpha)\\hat{Q}(s, a) + \\alpha \\, y, \\qquad y = \\begin{cases} r + \\gamma R(s\') = -1 + 5 = 4 & \\text{if } s\' = 4 \\text{ (terminal)} \\\\ r + \\gamma \\max_{a\'} \\hat{Q}(s\', a\') = -1 + \\max_{a\'} \\hat{Q}(s\', a\') & \\text{otherwise} \\end{cases}',
              explanation:
                'Initialize $\\hat{Q}(s, a) = 0$ for all non-terminal states $s \\in \\{1, 2, 3, 5, 6\\}$ and actions $a \\in \\{R, C\\}$. Following the UCLM 2026/2027 Lesson 5 convention, taking an action from a non-terminal state gives immediate step reward $r = -1$, and entering terminal state `4` adds $\\gamma R(4) = 1.0 \\times 5$, so the terminal target is $y = -1 + 5 = 4$. *(Exam note: in the older 2021/2022 convention where reward is assigned purely to the entered state $R(s\')$, the terminal target was $y = 5$ instead of $4$; as noted below, **every single action, state transition, and greedy policy is 100% identical** under both!)*',
              table: {
                caption: 'Initial Q-Table (Episode 0)',
                headers: ['State s', '1', '2', '3', '5', '6'],
                rows: [
                  ['Q(s, R)', '0', '0', '0', '0', '0'],
                  ['Q(s, C)', '0', '0', '0', '0', '0'],
                ],
              },
              result: 'All Q(s, a) initialized to 0; ties prefer R over C.',
            },
            {
              title: 'Episode 1 (3 Steps: 1 → 2 → 3 → 4)',
              methodUsed: 'Greedy Q-Learning Trace',
              unitRef: 'unit-5',
              calculation:
                'Step 1 (s=1): Q(1,R)=0 = Q(1,C)=0 → tie ⇒ choose R → s′=2.\n' +
                '   y = -1 + max(0, 0) = -1   ⇒  Q(1,R) = 0.5(0) + 0.5(-1) = -0.5\n' +
                'Step 2 (s=2): Q(2,R)=0 = Q(2,C)=0 → tie ⇒ choose R → s′=3.\n' +
                '   y = -1 + max(0, 0) = -1   ⇒  Q(2,R) = 0.5(0) + 0.5(-1) = -0.5\n' +
                'Step 3 (s=3): Q(3,R)=0 = Q(3,C)=0 → tie ⇒ choose R → s′=4 (TERMINAL!).\n' +
                '   y = -1 + 1.0·(5) = 4      ⇒  Q(3,R) = 0.5(0) + 0.5(4) = +2.0   [21/22 conv: +2.5]\n' +
                'Episode 1 ends!',
              explanation:
                'Because every state starts with tied $0$s, the agent takes `R` three times straight into terminal `4`, turning `Q(1,R)` and `Q(2,R)` negative (`-0.5`) while lifting `Q(3,R)` to `+2.0`.',
              table: {
                caption: 'Q-Table After Episode 1',
                headers: ['State s', '1', '2', '3', '5', '6'],
                rows: [
                  ['Q(s, R)', '−0.5', '−0.5', '2.0', '0', '0'],
                  ['Q(s, C)', '0', '0', '0', '0', '0'],
                ],
              },
              result: 'After Ep. 1: Q(1,R)=−0.5, Q(2,R)=−0.5, Q(3,R)=+2.0 (others 0).',
            },
            {
              title: 'Episode 2 (9 Steps: 1 → 6 → 1 → 2 → 1 → 6 → 5 → 6 → 5 → 4)',
              methodUsed: 'Greedy Q-Learning Trace',
              unitRef: 'unit-5',
              calculation:
                'Step 1 (s=1): Q(1,C)=0 > Q(1,R)=-0.5 → choose C → s′=6.\n' +
                '   y = -1 + max(0,0) = -1           ⇒  Q(1,C) = 0.5(0) + 0.5(-1) = -0.5\n' +
                'Step 2 (s=6): Q(6,R)=0 = Q(6,C)=0 → tie ⇒ choose R → s′=1.\n' +
                '   y = -1 + max(-0.5,-0.5) = -1.5   ⇒  Q(6,R) = 0.5(0) + 0.5(-1.5) = -0.75\n' +
                'Step 3 (s=1): Q(1,R)=-0.5 = Q(1,C)=-0.5 → tie ⇒ choose R → s′=2.\n' +
                '   y = -1 + max(-0.5, 0) = -1       ⇒  Q(1,R) = 0.5(-0.5) + 0.5(-1) = -0.75\n' +
                'Step 4 (s=2): Q(2,C)=0 > Q(2,R)=-0.5 → choose C → s′=1.\n' +
                '   y = -1 + max(-0.75,-0.5) = -1.5  ⇒  Q(2,C) = 0.5(0) + 0.5(-1.5) = -0.75\n' +
                'Step 5 (s=1): Q(1,C)=-0.5 > Q(1,R)=-0.75 → choose C → s′=6.\n' +
                '   y = -1 + max(-0.75, 0) = -1      ⇒  Q(1,C) = 0.5(-0.5) + 0.5(-1) = -0.75\n' +
                'Step 6 (s=6): Q(6,C)=0 > Q(6,R)=-0.75 → choose C → s′=5.\n' +
                '   y = -1 + max(0, 0) = -1          ⇒  Q(6,C) = 0.5(0) + 0.5(-1) = -0.5\n' +
                'Step 7 (s=5): Q(5,R)=0 = Q(5,C)=0 → tie ⇒ choose R → s′=6.\n' +
                '   y = -1 + max(-0.75,-0.5) = -1.5  ⇒  Q(5,R) = 0.5(0) + 0.5(-1.5) = -0.75\n' +
                'Step 8 (s=6): Q(6,C)=-0.5 > Q(6,R)=-0.75 → choose C → s′=5.\n' +
                '   y = -1 + max(-0.75, 0) = -1      ⇒  Q(6,C) = 0.5(-0.5) + 0.5(-1) = -0.75\n' +
                'Step 9 (s=5): Q(5,C)=0 > Q(5,R)=-0.75 → choose C → s′=4 (TERMINAL!).\n' +
                '   y = -1 + 1.0·(5) = 4             ⇒  Q(5,C) = 0.5(0) + 0.5(4) = +2.0   [21/22 conv: +2.5]\n' +
                'Episode 2 ends!',
              explanation:
                'Notice how unvisited $Q = 0$ values act optimistically compared to negative $-0.5$ values, causing the greedy agent to naturally explore the counterclockwise side of the ring until discovering `5 —C→ 4`!',
              table: {
                caption: 'Q-Table After Episode 2',
                headers: ['State s', '1', '2', '3', '5', '6'],
                rows: [
                  ['Q(s, R)', '−0.75', '−0.5', '2.0', '−0.75', '−0.75'],
                  ['Q(s, C)', '−0.75', '−0.75', '0', '2.0', '−0.75'],
                ],
              },
              result: 'Episode 2 explores the counterclockwise half and sets Q(5, C) = +2.0.',
            },
            {
              title: 'Episode 3 (3 Steps: 1 → 2 → 3 → 4)',
              methodUsed: 'Greedy Q-Learning Trace',
              unitRef: 'unit-5',
              calculation:
                'Step 1 (s=1): Q(1,R)=-0.75 = Q(1,C)=-0.75 → tie ⇒ choose R → s′=2.\n' +
                '   y = -1 + max(-0.5, -0.75) = -1.5 ⇒  Q(1,R) = 0.5(-0.75) + 0.5(-1.5) = -1.125\n' +
                'Step 2 (s=2): Q(2,R)=-0.5 > Q(2,C)=-0.75 → choose R → s′=3.\n' +
                '   y = -1 + max(2.0, 0) = +1.0      ⇒  Q(2,R) = 0.5(-0.5) + 0.5(1.0) = +0.25   [21/22: +0.50]\n' +
                'Step 3 (s=3): Q(3,R)=2.0 > Q(3,C)=0 → choose R → s′=4 (TERMINAL!).\n' +
                '   y = -1 + 1.0·(5) = 4             ⇒  Q(3,R) = 0.5(2.0) + 0.5(4) = +3.0       [21/22: +3.75]\n' +
                'Episode 3 ends!',
              explanation:
                'The positive reward propagates backward one more step from state `3` into `Q(2, R) = +0.25`, while `Q(1, R)` temporarily drops to `-1.125` because `Q(2, R)` was still `-0.5` when step 1 occurred!',
              table: {
                caption: 'Final Q-Table After Episode 3 (UCLM 26/27 Convention)',
                headers: ['State s', '1', '2', '3', '5', '6'],
                rows: [
                  ['Q(s, R)', '−1.125', '0.25', '3.0', '−0.75', '−0.75'],
                  ['Q(s, C)', '−0.75', '−0.75', '0', '2.0', '−0.75'],
                  ['Greedy π₃(s)', 'C (−0.75)', 'R (0.25)', 'R (3.0)', 'C (2.0)', 'R (tie −0.75)'],
                ],
                highlightLastRow: true,
              },
              result: 'After Ep. 3: Q(1,R)=−1.125, Q(1,C)=−0.75; Q(2,R)=0.25; Q(3,R)=3.0; Q(5,C)=2.0; Q(6,R)=Q(6,C)=−0.75.',
            },
          ],
          finalAnswer:
            'After 3 episodes (UCLM $y = r + \\gamma R(s\')$ convention): $Q(1, R) = -1.125, Q(1, C) = -0.75$; $Q(2, R) = 0.25, Q(2, C) = -0.75$; $Q(3, R) = 3.0, Q(3, C) = 0$; $Q(5, R) = -0.75, Q(5, C) = 2.0$; $Q(6, R) = -0.75, Q(6, C) = -0.75$. *(Under the older $y = R(s\')$ convention, only the positive propagated entries differ slightly: $Q(2, R) = 0.5, Q(3, R) = 3.75, Q(5, C) = 2.5$; all other entries, all episode paths, and the resulting policy are identical.)*',
        },
        {
          id: 'jun2022-q3b',
          label: '(b)',
          prompt:
            'Show the greedy policy obtained after the three episodes. Is this policy actually optimal? Would this policy change if more episodes were run? Justify your answer.',
          steps: [
            {
              title: 'Extract π₃ and Check Against True Optimal Policies π*',
              methodUsed: 'Policy Extraction & Optimality Check',
              unitRef: 'unit-5',
              explanation:
                'Extracting $\\pi_3(s) = \\arg\\max_a \\hat{Q}(s, a)$ (breaking ties in favor of `R`) gives:\n' +
                '- $\\pi_3(1) = C$ (`1 → 6`, since $-0.75 > -1.125$)\n' +
                '- $\\pi_3(2) = R$ (`2 → 3`, since $0.25 > -0.75$)\n' +
                '- $\\pi_3(3) = R$ (`3 → 4`, since $3.0 > 0$)\n' +
                '- $\\pi_3(5) = C$ (`5 → 4`, since $2.0 > -0.75$)\n' +
                '- $\\pi_3(6) = R$ (`6 → 1`, tie at $-0.75$ broken in favor of `R`!)\n\n' +
                '**Is $\\pi_3$ optimal? NO!** Starting from `1` or `6`, $\\pi_3$ traps the agent in an **infinite loop `1 → 6 → 1 → 6 → ...`** (an improper policy with return $-\\infty$!). By symmetry of the ring, the true optimal policies have $\\pi^*(2) = R$, $\\pi^*(3) = R$, $\\pi^*(5) = C$, $\\pi^*(6) = C$, and $\\pi^*(1) \\in \\{R, C\\}$ (both 3-step paths `1→2→3→4` and `1→6→5→4` achieve the optimal return $+2$, or $+3$ in 21/22 convention).',
              result: 'π₃ = {1:C, 2:R, 3:R, 5:C, 6:R} is NOT optimal — it loops 1 ↔ 6 forever!',
            },
            {
              title: 'Does the Policy Change with More Episodes? (YES — Episode 4 Fixes It!)',
              methodUsed: 'Forward Simulation of Episode 4+',
              unitRef: 'unit-5',
              calculation:
                'Episode 4 trace (even with ZERO explicit exploration!):\n' +
                '  Step 1 (s=1): choose C → s′=6;  Q(1,C) = 0.5(-0.75) + 0.5(-1 - 0.75) = -1.25\n' +
                '  Step 2 (s=6): choose R → s′=1;  Q(6,R) = 0.5(-0.75) + 0.5(-1 - 1.125) = -1.4375\n' +
                '                (Now Q(6,C) = -0.75 > Q(6,R) = -1.4375  ⇒  π(6) flips to C!)\n' +
                '  Step 3 (s=1): Q(1,R)=-1.125 > Q(1,C)=-1.25 → choose R → s′=2;\n' +
                '                Q(1,R) = 0.5(-1.125) + 0.5(-1 + 0.25) = -0.9375  ⇒  π(1) flips to R!\n' +
                '  Step 4 (s=2): choose R → s′=3;  Q(2,R) = 0.5(0.25) + 0.5(-1 + 3.0) = +1.125\n' +
                '  Step 5 (s=3): choose R → s′=4;  Q(3,R) = 0.5(3.0) + 0.5(4.0) = +3.50\n' +
                'Result after Episode 4: π₄ = {1: R, 2: R, 3: R, 5: C, 6: C} — OPTIMAL!',
              explanation:
                '**YES, the policy WILL change if more episodes are executed!** Even without random exploration, looping between `1` and `6` incurs `-1` penalties at every step, driving `Q(1, C)` down to `-1.25` (below `Q(1, R) = -1.125`) and `Q(6, R)` down to `-1.4375` (below `Q(6, C) = -0.75`). In **Episode 4 alone**, the policy switches to **`{1: R, 2: R, 3: R, 5: C, 6: C}`**, which is a **true optimal policy** and remains optimal for all subsequent episodes (with `Q(1, R) → 2`, `Q(2, R) → 3`, `Q(3, R) → 4`).',
              result: 'Yes! Starting in Episode 4, the policy changes to {1:R, 2:R, 3:R, 5:C, 6:C}, which IS optimal.',
            },
          ],
          finalAnswer:
            'Policy after 3 episodes: **$\\pi_3(1)=C, \\pi_3(2)=R, \\pi_3(3)=R, \\pi_3(5)=C, \\pi_3(6)=R$**.\n' +
            '- **Optimal?** **No** — it gets stuck in an infinite loop `1 ↔ 6` (never reaching terminal `4` from `1` or `6`). Optimal policies require $\\pi^*(2)=R, \\pi^*(3)=R, \\pi^*(5)=C, \\pi^*(6)=C$, and $\\pi^*(1) \\in \\{R, C\\}$.\n' +
            '- **Changes with more episodes?** **Yes!** In **Episode 4**, stepping `1 —C→ 6 —R→ 1` lowers `Q(1, C)` to `-1.25` and `Q(6, R)` to `-1.4375`, flipping both decisions immediately to **$\\pi_4 = \\{1:R, 2:R, 3:R, 5:C, 6:C\\}$**, which is a **true optimal policy** (and stays optimal from Episode 4 onward).',
        },
      ],
    },

    // =========================================================================
    // QUESTION 4: COMBINATORIAL OPTIMIZATION (SECRET KEY SUBSET)
    // =========================================================================
    {
      id: 'jun2022-q4',
      number: 'Question 4',
      title: 'Combinatorial Optimization: Unordered Key Subset Operators',
      points: '1.50 pts',
      topics: ['Subset Representation', 'Closed Neighborhood Operator (HC)', 'Set-Preserving Crossover (GA)', 'Replacement Mutation (GA)'],
      unitIds: ['unit-6', 'unit-7', 'unit-8'],
      statement:
        'A device has a key of $n$ positions drawn without repetition from an alphabet $A$ of size $m > n$, where the **order does not matter** (each candidate solution $c$ is a size-$n$ vector viewed as an unordered set of distinct symbol indices). For $A = \\{0, \\dots, 9\\}$ ($m = 10$) and $n = 4$, an example solution is $x = [1, 3, 5, 9]$.',
      subQuestions: [
        {
          id: 'jun2022-q4a',
          label: '(a)',
          prompt: 'Define a reasonable neighborhood generation operator for Hill Climbing and apply it to x = [1, 3, 5, 9].',
          steps: [
            {
              title: 'Closed 1-Element Replacement Neighborhood',
              methodUsed: 'Subset Neighborhood Operator',
              unitRef: 'unit-7',
              explanation:
                'Swapping two positions inside $x$ does nothing because order does not matter! A reasonable **closed** neighborhood operator replaces **one symbol currently in $x$** with **one unused symbol from $A \\setminus x$** (always preserving size $n$ and no duplicates). Its size is:\n' +
                '$$|N(x)| = n \\cdot (m - n)$$\n' +
                'For $n = 4, m = 10$ and $x = [1, 3, 5, 9]$, the unused symbols are $A \\setminus x = \\{0, 2, 4, 6, 7, 8\\}$ ($6$ symbols), giving **$4 \\times 6 = 24$ distinct neighbors**:',
              table: {
                caption: 'All 24 Neighbors of x = [1, 3, 5, 9] (Replacing 1 Symbol with an Unused Symbol)',
                headers: ['Replaced Symbol', 'Resulting 6 Neighbors (sorted for canonical display)'],
                rows: [
                  ['Replace 1', '[0,3,5,9], [2,3,5,9], [3,4,5,9], [3,5,6,9], [3,5,7,9], [3,5,8,9]'],
                  ['Replace 3', '[0,1,5,9], [1,2,5,9], [1,4,5,9], [1,5,6,9], [1,5,7,9], [1,5,8,9]'],
                  ['Replace 5', '[0,1,3,9], [1,2,3,9], [1,3,4,9], [1,3,6,9], [1,3,7,9], [1,3,8,9]'],
                  ['Replace 9', '[0,1,3,5], [1,2,3,5], [1,3,4,5], [1,3,5,6], [1,3,5,7], [1,3,5,8]'],
                ],
              },
              result: '1-element replacement yields n(m − n) = 24 feasible neighbors.',
            },
          ],
          finalAnswer:
            '**Operator**: Replace exactly **1 symbol** in $x$ by **1 symbol** from $A \\setminus x$ (size $|N(x)| = n(m - n)$). Applied to $x = [1, 3, 5, 9]$ with $A \\setminus x = \\{0, 2, 4, 6, 7, 8\\}$, this produces the **$4 \\times 6 = 24$** neighbors listed in the table above (e.g., `[0,3,5,9]`, `[1,2,5,9]`, `[1,3,4,9]`, `[1,3,5,8]`, etc.).',
        },
        {
          id: 'jun2022-q4b',
          label: '(b)',
          prompt: 'Describe a reasonable crossover operator for a Genetic Algorithm and apply it to x₁ = [1, 3, 5, 9] and x₂ = [1, 2, 3, 7].',
          steps: [
            {
              title: 'Closed Common-Elements-Preserving Set Crossover',
              methodUsed: 'Closed Subset Crossover',
              unitRef: 'unit-8',
              explanation:
                'Standard 1-point or uniform vector crossover risks introducing **duplicate symbols** (e.g., crossing `[1,3|5,9]` with `[1,2|3,7]` yields invalid `[1,3,3,7]`). Instead, design a **closed set-recombination crossover**:\n' +
                '1. Compute the **intersection** $I = x_1 \\cap x_2$ (common symbols shared by both parents) and copy all of $I$ into **both** children $c_1$ and $c_2$.\n' +
                '2. Compute the **symmetric difference** $D = (x_1 \\setminus x_2) \\cup (x_2 \\setminus x_1)$ (unique symbols appearing in only one parent; $|D| = 2(n - |I|)$).\n' +
                '3. Randomly partition $D$ into two disjoint halves of size $n - |I|$: add one half to $c_1$ and the complementary half to $c_2$ (avoiding simply reproducing the original parents when $|D| \\ge 4$).\n\n' +
                '**Application to $x_1 = [1, 3, 5, 9]$ and $x_2 = [1, 2, 3, 7]$**:\n' +
                '- Intersection: $I = \\{1, 3\\}$ (2 shared symbols copied to both $c_1$ and $c_2$; each child needs $4 - 2 = 2$ more).\n' +
                '- Symmetric difference: $D = \\{5, 9\\} \\cup \\{2, 7\\} = \\{2, 5, 7, 9\\}$.\n' +
                '- Partition $D$ into $\\{5, 2\\}$ and $\\{9, 7\\}$ (or $\\{5, 7\\}$ and $\\{9, 2\\}$):\n' +
                '  - **$c_1 = [1, 2, 3, 5]$** (valid set of 4 distinct symbols!)\n' +
                '  - **$c_2 = [1, 3, 7, 9]$** (valid set of 4 distinct symbols!)',
              result: 'x₁=[1,3,5,9] × x₂=[1,2,3,7] → c₁=[1,2,3,5], c₂=[1,3,7,9] (closed, no duplicates, preserves {1,3}).',
            },
          ],
          finalAnswer:
            '**Common-Elements-Preserving Set Crossover**: Copy the shared intersection $x_1 \\cap x_2$ into both children, then split the remaining unique symbols $(x_1 \\triangle x_2)$ evenly and disjointly between the two children (always closed: size $n$, no duplicates). For $x_1 = [1, 3, 5, 9]$ and $x_2 = [1, 2, 3, 7]$: $I = \\{1, 3\\}$ and $D = \\{2, 5, 7, 9\\}$, giving e.g. **$c_1 = [1, 2, 3, 5]$** and **$c_2 = [1, 3, 7, 9]$** (or `[1, 3, 5, 7]` and `[1, 2, 3, 9]`).',
        },
        {
          id: 'jun2022-q4c',
          label: '(c)',
          prompt: 'Describe a reasonable mutation operator for a Genetic Algorithm and apply it to x = [1, 3, 5, 9].',
          steps: [
            {
              title: 'Closed Random Symbol-Replacement Mutation',
              methodUsed: 'Subset Replacement Mutation',
              unitRef: 'unit-8',
              explanation:
                'With mutation probability $p_m$, select one position $i \\in \\{1, \\dots, n\\}$ uniformly at random (or iterate over each position with per-gene probability $p_m = 1/n$), and **replace $x[i]$ with a symbol chosen uniformly at random from the currently unused alphabet $A \\setminus x$**. This is a closed operator (no duplicates, exact size $n$) and guarantees that symbols missing from the entire population can always be introduced.\n\n' +
                '**Application to $x = [1, 3, 5, 9]$**:\n' +
                '- Unused symbols: $A \\setminus x = \\{0, 2, 4, 6, 7, 8\\}$.\n' +
                '- Randomly select position 3 (symbol `5`) and replace it with randomly chosen unused symbol `4`:\n' +
                '- Mutated individual: **$x\' = [1, 3, 4, 9]$**.',
              result: 'Replace random element of x with random element from A \\ x: [1, 3, 5, 9] → [1, 3, 4, 9].',
            },
          ],
          finalAnswer:
            '**Random Symbol-Replacement Mutation**: Pick a symbol in $x$ at random and replace it with a randomly chosen symbol from $A \\setminus x$ (preserving size $n$ and uniqueness, while introducing new symbols into the population). Example on $x = [1, 3, 5, 9]$: replacing `5` with `4` $\\in \\{0, 2, 4, 6, 7, 8\\}$ produces **$x\' = [1, 3, 4, 9]$**.',
        },
      ],
    },

    // =========================================================================
    // QUESTION 5: DECISION TREE & PRUNING (READ EMAIL)
    // =========================================================================
    {
      id: 'jun2022-q5',
      number: 'Question 5',
      title: 'Decision Tree Learning & Laplace Pruning (Email Reading Classifier)',
      points: '2.00 pts',
      topics: ['ConstructTree (Classification Error)', 'Tie-Breaking (A, S, L, P & yes)', 'Bottom-Up Laplace Post-Pruning'],
      unitIds: ['unit-10'],
      statement:
        'Using the 18 email records in Table 1, build a decision tree to predict `Read` ∈ {yes, no} from `Author (A)` ∈ {known, unknown}, `Subject (S)` ∈ {new, old}, `Length (L)` ∈ {long, short}, and `Place (P)` ∈ {home, work}. Leaf notation: $(y, n)$ with $y$ = yes, $n$ = no. Attribute ties break in order **`A, S, L, P`**. Leaf `(yes, no)` ties break in favor of **`yes`**.',
      dataTables: [
        {
          caption: 'Table 1: Email Training Dataset (N = 18: 9 yes, 9 no)',
          headers: ['ID', 'Author (A)', 'Subject (S)', 'Length (L)', 'Place (P)', 'Read'],
          rows: [
            ['e01', 'known', 'new', 'long', 'home', 'no'],
            ['e02', 'unknown', 'new', 'short', 'work', 'yes'],
            ['e03', 'unknown', 'old', 'long', 'work', 'no'],
            ['e04', 'known', 'old', 'long', 'home', 'no'],
            ['e05', 'known', 'new', 'short', 'home', 'yes'],
            ['e06', 'known', 'old', 'long', 'work', 'no'],
            ['e07', 'unknown', 'old', 'short', 'work', 'no'],
            ['e08', 'unknown', 'new', 'short', 'work', 'yes'],
            ['e09', 'known', 'old', 'long', 'home', 'no'],
            ['e10', 'known', 'new', 'long', 'work', 'no'],
            ['e11', 'unknown', 'old', 'short', 'home', 'no'],
            ['e12', 'known', 'new', 'long', 'work', 'no'],
            ['e13', 'known', 'old', 'short', 'home', 'yes'],
            ['e14', 'known', 'new', 'short', 'work', 'yes'],
            ['e15', 'known', 'new', 'short', 'home', 'yes'],
            ['e16', 'known', 'old', 'short', 'work', 'yes'],
            ['e17', 'known', 'new', 'short', 'home', 'yes'],
            ['e18', 'unknown', 'new', 'short', 'work', 'yes'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jun2022-q5a',
          label: '(a)',
          prompt: 'Build the decision tree by applying the recursive algorithm studied in class, with full calculations and leaf annotations (y, n).',
          steps: [
            {
              title: 'Root Node Evaluation (N = 18: 9 yes, 9 no)',
              methodUsed: 'Classification Error',
              unitRef: 'unit-10',
              explanation: 'Evaluate all four attributes on all 18 emails (remember: leaf ties favor `yes`):',
              table: {
                caption: 'Root Node Attribute Evaluation (N = 18)',
                headers: ['Attribute', 'Branch Breakdown (yes, no) → Pred [err]', 'Total Error'],
                rows: [
                  ['Length (L) ★', 'long: (0,7)→no [0]; short: (9,2)→yes [2]', '2/18 (11.1%)'],
                  ['Subject (S)', 'new: (7,3)→yes [3]; old: (2,6)→no [2]', '5/18 (27.8%)'],
                  ['Author (A)', 'known: (6,6)→yes [6]; unknown: (3,3)→yes [3]', '9/18 (50.0%)'],
                  ['Place (P)', 'home: (4,4)→yes [4]; work: (5,5)→yes [5]', '9/18 (50.0%)'],
                ],
              },
              result: 'Select Length (L) as root! L = long → pure Leaf no (0, 7); recurse on L = short (11 examples).',
            },
            {
              title: 'Branch Length = short (N = 11: 9 yes, 2 no — e02, e05, e07, e08, e11, e13–e18)',
              methodUsed: 'Classification Error + Tie-Break Order (A, S, L, P)',
              unitRef: 'unit-10',
              explanation:
                'Remaining attributes: `{Author (A), Subject (S), Place (P)}`. All three achieve **the exact same error 2/11**, all have 2 values, and all predict `yes` on both branches! Applying the stated tie-break order **`A, S, L, P`**, **`Author (A)`** is selected!',
              table: {
                caption: 'Attribute Evaluation for Length = short (N = 11)',
                headers: ['Attribute', 'Branch Breakdown (yes, no) → Pred [err]', 'Total Error', 'Tie-Break'],
                rows: [
                  ['Author (A) ★', 'known: (6,0)→yes [0]; unknown: (3,2)→yes [2]', '2/11 (18.2%)', 'First in order A,S,L,P ★'],
                  ['Subject (S)', 'new: (7,0)→yes [0]; old: (2,2)→yes [2]', '2/11 (18.2%)', 'Second'],
                  ['Place (P)', 'home: (4,1)→yes [1]; work: (5,1)→yes [1]', '2/11 (18.2%)', 'Fourth'],
                ],
              },
              result: 'Select Author (A): known → pure Leaf yes (6, 0); unknown → recurse on {e02, e07, e08, e11, e18}.',
            },
            {
              title: 'Sub-branch Length = short ∧ Author = unknown (N = 5: 3 yes, 2 no)',
              methodUsed: 'Recursive Split Evaluation',
              unitRef: 'unit-10',
              explanation:
                'Remaining attributes `{Subject (S), Place (P)}` on `{e02 (new,work,yes), e07 (old,work,no), e08 (new,work,yes), e11 (old,home,no), e18 (new,work,yes)}`:\n' +
                '- **`Subject (S)`**: `new` → `(3, 0) → yes [0]`; `old` → `(0, 2) → no [0]` ⇒ **Error = 0/5 (0%)** ★.\n' +
                '- `Place (P)`: `home` → `(0, 1) → no [0]`; `work` → `(3, 1) → yes [1]` ⇒ Error = 1/5 (20%).\n' +
                'Select **`Subject (S)`**: both branches become pure leaves!',
              diagram:
                'Complete Induced Decision Tree (leaf counts = (yes, no)):\n' +
                '              [Length (L)]\n' +
                '              /          \\\n' +
                '           long         short\n' +
                '           /               \\\n' +
                '         no            [Author (A)]\n' +
                '        (0,7)          /          \\\n' +
                '                    known       unknown\n' +
                '                    /              \\\n' +
                '                  yes         [Subject (S)]\n' +
                '                 (6,0)         /         \\\n' +
                '                             new         old\n' +
                '                             /             \\\n' +
                '                           yes             no\n' +
                '                          (3,0)           (0,2)',
              result: '3 internal nodes (L, A, S), 4 pure leaves, 100% training accuracy (18/18).',
            },
          ],
          finalAnswer:
            'Root = **`Length (L)`**: `long → no (0, 7)`; `short → Author (A)` where `known → yes (6, 0)` and `unknown → Subject (S)` with `new → yes (3, 0)` and `old → no (0, 2)`. (3 internal nodes, 4 leaves, 0% training error.)',
        },
        {
          id: 'jun2022-q5b',
          label: '(b)',
          prompt: 'Apply in detail the pruning process to the tree obtained in the previous section.',
          steps: [
            {
              title: 'Bottom-Up Laplace Pruning (k = 2: {yes, no})',
              methodUsed: 'Sub-Tree Replacement with Laplace Error Estimate',
              unitRef: 'unit-10',
              formula: 'E_{\\text{leaf}}(\\text{Node}) = \\frac{N - n + 1}{N + 2}, \\qquad \\text{Prune iff } E_{\\text{leaf}} \\le E_{\\text{sub-tree}}',
              calculation:
                'Step 1 — Deepest sub-tree Subject (S) under (L=short, A=unknown), N=5 (3, 2):\n' +
                '  Leaf new (3, 0): N=3, n=3 ⇒ E = (3 - 3 + 1)/(3 + 2) = 1/5 = 0.2000\n' +
                '  Leaf old (0, 2): N=2, n=2 ⇒ E = (2 - 2 + 1)/(2 + 2) = 1/4 = 0.2500\n' +
                '  E_sub(S) = (3/5)(0.2000) + (2/5)(0.2500) = 0.1200 + 0.1000 = 0.2200\n' +
                '  Collapsed leaf yes (3, 2): N=5, n=3 ⇒ E_leaf(S) = (5 - 3 + 1)/(5 + 2) = 3/7 ≈ 0.4286\n' +
                '  Since 0.4286 > 0.2200  ⇒  DO NOT PRUNE S (propagate E = 0.2200).\n\n' +
                'Step 2 — Parent sub-tree Author (A) under (L=short), N=11 (9, 2):\n' +
                '  Leaf known (6, 0): N=6, n=6 ⇒ E = (6 - 6 + 1)/(6 + 2) = 1/8 = 0.1250\n' +
                '  Unpruned unknown (3, 2): N=5 ⇒ E = 0.2200\n' +
                '  E_sub(A) = (6/11)(0.1250) + (5/11)(0.2200) = (0.75 + 1.10)/11 = 1.85/11 = 37/220 ≈ 0.1682\n' +
                '  Collapsed leaf yes (9, 2): N=11, n=9 ⇒ E_leaf(A) = (11 - 9 + 1)/(11 + 2) = 3/13 ≈ 0.2308\n' +
                '  Since 0.2308 > 0.1682  ⇒  DO NOT PRUNE A (propagate E = 37/220 ≈ 0.1682).\n\n' +
                'Step 3 — Root sub-tree Length (L), N=18 (9, 9):\n' +
                '  Leaf long (0, 7): N=7, n=7 ⇒ E = (7 - 7 + 1)/(7 + 2) = 1/9 ≈ 0.1111\n' +
                '  Unpruned short (9, 2): N=11 ⇒ E = 37/220 ≈ 0.1682\n' +
                '  E_sub(L) = (7/18)(1/9) + (11/18)(37/220) = 7/162 + 37/360 = 473/3240 ≈ 0.1460\n' +
                '  Collapsed leaf yes (9, 9): N=18, n=9 ⇒ E_leaf(L) = (18 - 9 + 1)/(18 + 2) = 10/20 = 0.5000\n' +
                '  Since 0.5000 > 0.1460  ⇒  DO NOT PRUNE L.',
              explanation: 'Evaluating all 3 internal nodes bottom-up shows $E_{\\text{leaf}} > E_{\\text{sub-tree}}$ at every level:',
              table: {
                caption: 'Bottom-Up Laplace Pruning Summary',
                headers: ['Internal Node', 'Counts (y, n)', 'E_sub-tree', 'E_leaf', 'E_leaf ≤ E_sub?', 'Decision'],
                rows: [
                  ['Subject (L=short, A=unknown)', '(3, 2)', '0.2200', '3/7 ≈ 0.4286', 'No', 'Keep'],
                  ['Author (L=short)', '(9, 2)', '37/220 ≈ 0.1682', '3/13 ≈ 0.2308', 'No', 'Keep'],
                  ['Length (Root)', '(9, 9)', '473/3240 ≈ 0.1460', '0.5000', 'No', 'Keep'],
                ],
              },
              result: 'No sub-tree is pruned; the final tree remains identical to part (a).',
            },
          ],
          finalAnswer:
            'Using bottom-up Laplace error estimation ($k = 2$), every internal node has $E_{\\text{leaf}} > E_{\\text{sub-tree}}$ (`Subject`: $0.4286 > 0.2200$; `Author`: $0.2308 > 0.1682$; `Length`: $0.5000 > 0.1460$). Therefore, **no sub-tree is pruned** and the final decision tree remains unchanged.',
        },
      ],
    },
  ],
};

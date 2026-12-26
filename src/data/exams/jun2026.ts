import type { ProblemCollection } from '../../types';

export const EXAM_JUN_2026: ProblemCollection = {
  id: 'exam-jun-2026',
  kind: 'exam',
  title: 'June 2026 Official Exam',
  subtitle: 'Intelligent Systems (2025/2026) — 19 June 2026',
  year: '2026',
  sourceFile: 'june2026.pdf',
  description:
    'Complete official exam covering directed DAG state-space search (BFS, DFS, GBFS, A*, consistency), Autonomous Vacuum-Cleaning Robot MDP (Value Iteration equations, U₄ step, and Q-Learning update), Elective Course Subset Combinatorial Optimization (Hill Climbing & GA operators), and Fidelia Churn Decision Tree induction & Laplace pruning.',
  problems: [
    // =========================================================================
    // QUESTION 1: STATE-SPACE SEARCH
    // =========================================================================
    {
      id: 'jun2026-q1',
      number: 'Question 1',
      title: 'State-Space Search on Directed Graph (A → I)',
      points: '3.50 pts',
      topics: [
        'BFS (Graph-Search)',
        'DFS (Tree-Search)',
        'Greedy Best-First Search',
        'A* (Graph-Search)',
        'Heuristic Consistency Repair',
      ],
      unitIds: ['unit-2', 'unit-3'],
      statement:
        'We are given the directed graph in Figure 1 where each node is a state, directed arcs are actions labeled with their cost, and dashed boxes show heuristic values $h(n)$. We want to find a path from $A$ (Initial) to $I$ (Goal). Successors are generated in alphabetical order; ties in the open list are broken by choosing the oldest node (smallest generation number).',
      figures: [
        {
          src: '/figures/exams/jun2026_q1_graph.png',
          caption:
            'Figure 1: Directed search graph from Initial state A to Goal state I with edge costs and heuristic values h(n).',
        },
      ],
      dataTables: [
        {
          caption: 'Directed Graph Adjacency List (alphabetical order) & Heuristic Values h(n)',
          headers: ['State', 'h(n)', 'Outgoing Directed Successors (state: cost)'],
          rows: [
            ['A (Initial)', '8', 'B: 2, C: 4, D: 3'],
            ['B', '9', 'E: 5, F: 6'],
            ['C', '6', 'F: 2, G: 5'],
            ['D', '7', 'G: 4'],
            ['E', '5', 'H: 4'],
            ['F', '3', 'H: 2, I: 6'],
            ['G', '2', 'I: 3'],
            ['H', '1', 'I: 2'],
            ['I (Goal)', '0', '—'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jun2026-q1a',
          label: '(a)',
          prompt: 'Apply breadth-first search (BFS) with graph search.',
          steps: [
            {
              title: 'Algorithm Setup & Extraction-Time Checks',
              methodUsed: 'Breadth-First Search (FIFO Queue, Graph-Search)',
              unitRef: 'unit-2',
              explanation:
                'BFS uses a FIFO `open` queue, generating successors alphabetically and testing both Goal and `explored` membership upon extraction. Note that `F7`, `G9`, and `H11` are generated via alternative paths, extracted later, and discarded because `F`, `G`, and `H` are already in `explored`.',
              result: 'Initial open = [A1], explored = ∅',
            },
            {
              title: 'Step-by-Step Execution Trace',
              methodUsed: 'BFS Graph-Search Loop',
              unitRef: 'unit-2',
              explanation:
                'Although `I12` is generated when `F6` expands at step 6, BFS continues extracting all remaining depth-2 and earlier depth-3 nodes before extracting `I12` at step 12:',
              table: {
                caption: 'BFS Graph-Search Complete Execution Trace',
                headers: ['Step', 'Extracted', 'Depth', 'g(n)', 'Action', 'Generated Successors', 'Explored Set (after)'],
                rows: [
                  ['1', 'A1', '0', '0', 'Expand', 'B2(2), C3(4), D4(3)', '{A}'],
                  ['2', 'B2', '1', '2', 'Expand', 'E5(7), F6(8)', '{A, B}'],
                  ['3', 'C3', '1', '4', 'Expand', 'F7(6), G8(9)', '{A, B, C}'],
                  ['4', 'D4', '1', '3', 'Expand', 'G9(7)', '{A, B, C, D}'],
                  ['5', 'E5', '2', '7', 'Expand', 'H10(11)', '{A, B, C, D, E}'],
                  ['6', 'F6', '2', '8', 'Expand', 'H11(10), I12(14)', '{A, B, C, D, E, F}'],
                  ['7', 'F7', '2', '6', 'Discard (in explored)', '—', '{A, B, C, D, E, F}'],
                  ['8', 'G8', '2', '9', 'Expand', 'I13(12)', '{A, B, C, D, E, F, G}'],
                  ['9', 'G9', '2', '7', 'Discard (in explored)', '—', '{A, B, C, D, E, F, G}'],
                  ['10', 'H10', '3', '11', 'Expand', 'I14(13)', '{A, B, C, D, E, F, G, H}'],
                  ['11', 'H11', '3', '10', 'Discard (in explored)', '—', '{A, B, C, D, E, F, G, H}'],
                  ['12', 'I12', '3', '14', 'GOAL FOUND', '—', 'Terminates'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated BFS Graph-Search Tree:\n' +
                '(A1)\n' +
                ' ├── (B2, g=2)\n' +
                ' │    ├── (E5, g=7)\n' +
                ' │    │    └── (H10, g=11)\n' +
                ' │    │         └── I14 (open, g=13)\n' +
                ' │    └── (F6, g=8)\n' +
                ' │         ├── ==H11==\n' +
                ' │         └── [I12, g=14]  <-- GOAL\n' +
                ' ├── (C3, g=4)\n' +
                ' │    ├── ==F7==\n' +
                ' │    └── (G8, g=9)\n' +
                ' │         └── I13 (open, g=12)\n' +
                ' └── (D4, g=3)\n' +
                '      └── ==G9==',
              result: 'Path: A → B → F → I | Depth = 3 | Cost = 14 | Generated = 14, Explored = 12, Expanded = 8',
            },
          ],
          finalAnswer:
            'Solution: **A → B → F → I** (via `I12`), **Depth = 3**, **Cost = 14** ($2 + 6 + 6$). **Generated = 14**, **Explored = 12**, **Expanded = 8** (`A1, B2, C3, D4, E5, F6, G8, H10`).',
        },
        {
          id: 'jun2026-q1b',
          label: '(b)',
          prompt: 'Apply depth-first search (DFS) with tree search.',
          steps: [
            {
              title: 'Step-by-Step DFS Tree-Search Trace',
              methodUsed: 'Depth-First Search (LIFO Stack, Tree-Search)',
              unitRef: 'unit-2',
              explanation:
                'Because this graph is a **directed acyclic graph (DAG)** (all edges move strictly left-to-right toward `I`), DFS Tree-Search cannot loop! Prepending alphabetically sorted successors to the front of `open` plunges straight down the leftmost alphabetical branch `A → B → E → H → I`.',
              table: {
                caption: 'DFS Tree-Search Complete Execution Trace',
                headers: ['Step', 'Extracted', 'Depth', 'g(n)', 'Action', 'Generated Successors', 'Open (front → rear)'],
                rows: [
                  ['1', 'A1', '0', '0', 'Expand', 'B2(2), C3(4), D4(3)', '[B2, C3, D4]'],
                  ['2', 'B2', '1', '2', 'Expand', 'E5(7), F6(8)', '[E5, F6, C3, D4]'],
                  ['3', 'E5', '2', '7', 'Expand', 'H7(11)', '[H7, F6, C3, D4]'],
                  ['4', 'H7', '3', '11', 'Expand', 'I8(13)', '[I8, F6, C3, D4]'],
                  ['5', 'I8', '4', '13', 'GOAL FOUND', '—', 'Terminates'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated DFS Tree-Search Tree:\n' +
                '(A1)\n' +
                ' ├── (B2, g=2)\n' +
                ' │    ├── (E5, g=7)\n' +
                ' │    │    └── (H7, g=11)\n' +
                ' │    │         └── [I8, g=13]  <-- GOAL\n' +
                ' │    └── F6 (open)\n' +
                ' ├── C3 (open)\n' +
                ' └── D4 (open)',
              result: 'Path: A → B → E → H → I | Depth = 4 | Cost = 13 | Generated = 8, Explored = 5, Expanded = 4',
            },
          ],
          finalAnswer:
            'Solution: **A → B → E → H → I** (via `I8`), **Depth = 4**, **Cost = 13** ($2 + 5 + 4 + 2$). **Generated = 8**, **Explored = 5**, **Expanded = 4** (`A1, B2, E5, H7`).',
        },
        {
          id: 'jun2026-q1c',
          label: '(c)',
          prompt: 'Apply best-first search (Greedy Best-First Search) with tree search using the given heuristic.',
          steps: [
            {
              title: 'Step-by-Step GBFS Tree-Search Trace',
              methodUsed: 'Greedy Best-First Search (Tree-Search, f(n) = h(n))',
              unitRef: 'unit-3',
              formula: 'f(n) = h(n)',
              explanation:
                'Expand the open node with minimum $h(n)$ at each step (oldest node on ties): `A1(8)` → `C3(6)` → `G6(2)` → `I7(0)`!',
              table: {
                caption: 'GBFS Tree-Search Complete Execution Trace',
                headers: ['Step', 'Extracted', 'Depth', 'g(n)', 'h(n)', 'Action', 'Generated Successors', 'Open (sorted by h, id)'],
                rows: [
                  ['1', 'A1', '0', '0', '8', 'Expand', 'B2(g=2,h=9), C3(g=4,h=6), D4(g=3,h=7)', '[C3(6), D4(7), B2(9)]'],
                  ['2', 'C3', '1', '4', '6', 'Expand', 'F5(g=6,h=3), G6(g=9,h=2)', '[G6(2), F5(3), D4(7), B2(9)]'],
                  ['3', 'G6', '2', '9', '2', 'Expand', 'I7(g=12,h=0)', '[I7(0), F5(3), D4(7), B2(9)]'],
                  ['4', 'I7', '3', '12', '0', 'GOAL FOUND', '—', 'Terminates'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated GBFS Tree-Search Tree:\n' +
                '(A1, h=8)\n' +
                ' ├── B2 (h=9)\n' +
                ' ├── (C3, h=6, g=4)\n' +
                ' │    ├── F5 (h=3)\n' +
                ' │    └── (G6, h=2, g=9)\n' +
                ' │         └── [I7, h=0, g=12]  <-- GOAL\n' +
                ' └── D4 (h=7)',
              result: 'Path: A → C → G → I | Depth = 3 | Cost = 12 | Generated = 7, Explored = 4, Expanded = 3',
            },
          ],
          finalAnswer:
            'Solution: **A → C → G → I** (via `I7`), **Depth = 3**, **Cost = 12** ($4 + 5 + 3$). **Generated = 7**, **Explored = 4**, **Expanded = 3** (`A1, C3, G6`).',
        },
        {
          id: 'jun2026-q1d',
          label: '(d)',
          prompt: 'Apply A* with graph search using the given heuristic.',
          steps: [
            {
              title: 'Step-by-Step A* Graph-Search Trace',
              methodUsed: 'A* Graph-Search (f(n) = g(n) + h(n))',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n)',
              explanation:
                'Watch the tie-breaking closely! After expanding `A1`, `C3(f=10)` and `D4(f=10)` tie → **oldest node `C3`** is expanded first! Then `F5(f=9)` drops in $f$ (revealing inconsistency on $C \\rightarrow F$!) and expands to `H7(f=9)` which generates `I9(f=10)`. Next, `D4(f=10)` is older than `I9(f=10)` → `D4` expands to `G10(f=9)`, which expands to `I11(f=10)`. Finally, between `I9(f=10)` and `I11(f=10)`, **oldest node `I9`** is extracted!',
              table: {
                caption: 'A* Graph-Search Complete Execution Trace',
                headers: ['Step', 'Extracted', 'd', 'g+h=f', 'Action', 'Generated Successors (g+h=f)', 'Explored Set'],
                rows: [
                  ['1', 'A1', '0', '0+8=8', 'Expand', 'B2(2+9=11), C3(4+6=10), D4(3+7=10)', '{A}'],
                  ['2', 'C3', '1', '4+6=10', 'Expand', 'F5(6+3=9), G6(9+2=11)', '{A, C}'],
                  ['3', 'F5', '2', '6+3=9', 'Expand', 'H7(8+1=9), I8(12+0=12)', '{A, C, F}'],
                  ['4', 'H7', '3', '8+1=9', 'Expand', 'I9(10+0=10)', '{A, C, F, H}'],
                  ['5', 'D4', '1', '3+7=10', 'Expand', 'G10(7+2=9)', '{A, C, F, H, D}'],
                  ['6', 'G10', '2', '7+2=9', 'Expand', 'I11(10+0=10)', '{A, C, F, H, D, G}'],
                  ['7', 'I9', '4', '10+0=10', 'GOAL FOUND', '—', 'Terminates'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated A* Graph-Search Tree:\n' +
                '(A1, f=8)\n' +
                ' ├── B2 (f=11)\n' +
                ' ├── (C3, f=10)\n' +
                ' │    ├── (F5, f=9)\n' +
                ' │    │    ├── (H7, f=9)\n' +
                ' │    │    │    └── [I9, f=10, g=10]  <-- GOAL (older than I11)\n' +
                ' │    │    └── I8 (f=12)\n' +
                ' │    └── G6 (f=11)\n' +
                ' └── (D4, f=10)\n' +
                '      └── (G10, f=9)\n' +
                '           └── I11 (f=10, open)',
              result: 'Path: A → C → F → H → I | Depth = 4 | Cost = 10 (Optimal) | Generated = 11, Explored = 7, Expanded = 6',
            },
          ],
          finalAnswer:
            'Solution: **A → C → F → H → I** (via `I9`), **Depth = 4**, **Cost = 10** ($4 + 2 + 2 + 2$, optimal; note `A → D → G → I` also has optimal cost 10, but `I9` is older than `I11`). **Generated = 11**, **Explored = 7**, **Expanded = 6** (`A1, C3, F5, H7, D4, G10`).',
        },
        {
          id: 'jun2026-q1e',
          label: '(e)',
          prompt:
            'The given heuristic is admissible, but is it consistent? If not, indicate at least one value that would need to be modified for it to be consistent, indicating the new value to repair that violation. Justify your answer.',
          steps: [
            {
              title: 'Verify Admissibility & Audit Every Directed Edge for Consistency',
              methodUsed: 'Triangle Inequality Check h(u) ≤ c(u,v) + h(v)',
              unitRef: 'unit-3',
              formula: 'h(u) \\le c(u, v) + h(v) \\quad \\forall (u, v) \\in E',
              explanation:
                'True shortest-path distances $h^*(n)$ to $I$ are: $h^*(I)=0, h^*(H)=2, h^*(G)=3, h^*(F)=4, h^*(E)=6, h^*(D)=7, h^*(C)=6, h^*(B)=10, h^*(A)=10$. Indeed $h(n) \\le h^*(n)$ for every state, so $h$ is **admissible**. Now check consistency on all 13 directed edges:',
              table: {
                caption: 'Complete Edge-by-Edge Consistency Audit (13 Directed Edges)',
                headers: ['Edge u → v', 'c(u,v)', 'h(u)', 'c(u,v) + h(v)', 'Consistent?'],
                rows: [
                  ['A → B', '2', '8', '2 + 9 = 11', 'Yes (8 ≤ 11)'],
                  ['A → C', '4', '8', '4 + 6 = 10', 'Yes (8 ≤ 10)'],
                  ['A → D', '3', '8', '3 + 7 = 10', 'Yes (8 ≤ 10)'],
                  ['B → E', '5', '9', '5 + 5 = 10', 'Yes (9 ≤ 10)'],
                  ['B → F', '6', '9', '6 + 3 = 9', 'Yes (9 ≤ 9)'],
                  ['C → F', '2', '6', '2 + 3 = 5', 'NO (6 > 5 — VIOLATION 1!)'],
                  ['C → G', '5', '6', '5 + 2 = 7', 'Yes (6 ≤ 7)'],
                  ['D → G', '4', '7', '4 + 2 = 6', 'NO (7 > 6 — VIOLATION 2!)'],
                  ['E → H', '4', '5', '4 + 1 = 5', 'Yes (5 ≤ 5)'],
                  ['F → H', '2', '3', '2 + 1 = 3', 'Yes (3 ≤ 3)'],
                  ['F → I', '6', '3', '6 + 0 = 6', 'Yes (3 ≤ 6)'],
                  ['G → I', '3', '2', '3 + 0 = 3', 'Yes (2 ≤ 3)'],
                  ['H → I', '2', '1', '2 + 0 = 2', 'Yes (1 ≤ 2)'],
                ],
              },
              result: 'NOT consistent: two violations on C → F (6 > 5) and D → G (7 > 6).',
            },
            {
              title: 'Safe Repair Without Introducing New Violations',
              methodUsed: 'Global Consistency Verification',
              unitRef: 'unit-3',
              explanation:
                'Both violations must be fixed for the heuristic to become globally consistent:\n' +
                '- **Violation 1 ($C \\rightarrow F$: $6 > 2 + 3 = 5$)**: **Decrease $h(C)$ from $6$ to $5$** (or any value in $[4, 5]$ so $A \\rightarrow C$: $8 \\le 4 + h(C)$ still holds!). *(Careful: raising $h(F)$ to $4$ would break $F \\rightarrow H$ since $4 > 2 + 1 = 3$!)*\n' +
                '- **Violation 2 ($D \\rightarrow G$: $7 > 4 + 2 = 6$)**: **Decrease $h(D)$ from $7$ to $6$** (or any value in $[5, 6]$ so $A \\rightarrow D$: $8 \\le 3 + h(D)$ still holds; alternatively, raising $h(G)$ from $2$ to $3$ also works because $G \\rightarrow I$: $3 \\le 3 + 0 = 3$ remains valid!).\n' +
                'Setting **$h(C) = 5$ and $h(D) = 6$** (keeping all other values unchanged) guarantees $h(u) \\le c(u, v) + h(v)$ on all 13 edges and preserves admissibility everywhere.',
              result: 'Set h(C) = 5 (fixes C → F) and h(D) = 6 (fixes D → G) → 0 violations.',
            },
          ],
          finalAnswer:
            '**No, the heuristic is NOT consistent.** There are **two** triangle-inequality violations (which also caused $f$ to decrease along paths during A*: $f(C_3)=10 \\to f(F_5)=9$ and $f(D_4)=10 \\to f(G_{10})=9$):\n' +
            '1. Edge **$C \\rightarrow F$**: $h(C) = 6 > c(C,F) + h(F) = 2 + 3 = 5$. Repair: set **$h(C) = 5$** (note: raising $h(F)$ to $4$ would break $F \\rightarrow H$).\n' +
            '2. Edge **$D \\rightarrow G$**: $h(D) = 7 > c(D,G) + h(G) = 4 + 2 = 6$. Repair: set **$h(D) = 6$** (or raise $h(G) = 3$).\n' +
            'With **$h(C) = 5$ and $h(D) = 6$**, every edge satisfies consistency and the heuristic remains admissible.',
        },
      ],
    },

    // =========================================================================
    // QUESTION 2: VACUUM-CLEANING ROBOT MDP & Q-LEARNING
    // =========================================================================
    {
      id: 'jun2026-q2',
      number: 'Question 2',
      title: 'Vacuum-Cleaning Robot MDP: Value Iteration & Q-Learning',
      points: '2.00 pts',
      topics: ['Value Iteration Equations', 'Bellman Update Computation', 'Q-Learning TD Update'],
      unitIds: ['unit-5'],
      statement:
        'Consider the autonomous vacuum-cleaning robot MDP with non-terminal states `B` = Base, `D` = Clear, `O` = Obstacles, `S` = Very Dirty, and terminal states `CC` = Cleaning Completed ($R = +10$) and `RS` = Robot Stuck ($R = -5$). Action rewards and transition probabilities are shown in the figure.',
      figures: [
        {
          src: '/figures/exams/jun2026_q2_mdp.png',
          caption:
            'MDP for the vacuum-cleaning robot environment with immediate action rewards R(s, a), transition probabilities T(s, a, s′), and terminal state rewards (+10 and −5).',
        },
      ],
      dataTables: [
        {
          caption: 'Extracted MDP Transition & Reward Model (verified from figure)',
          headers: ['State', 'Action', 'R(s, a)', 'Transitions T(s, a, s′)'],
          rows: [
            ['B (Base)', 'leave', '−1', '1.0 → D'],
            ['D (Clear)', 'fast', '−1', '0.2 → S,  0.8 → CC (+10)'],
            ['D (Clear)', 'careful', '−2', '0.1 → O,  0.9 → CC (+10)'],
            ['O (Obstacles)', 'fast', '−1', '0.5 → D,  0.5 → RS (−5)'],
            ['O (Obstacles)', 'careful', '−2', '0.7 → D,  0.3 → O'],
            ['S (Very Dirty)', 'fast', '−1', '0.6 → O,  0.4 → CC (+10)'],
            ['S (Very Dirty)', 'careful', '−2', '0.2 → S,  0.8 → CC (+10)'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jun2026-q2a',
          label: '(a)',
          prompt: 'Write the Value Iteration update equations for all non-terminal states, assuming a discount factor γ = 0.9. Use the abbreviated state names (B, D, O, S).',
          steps: [
            {
              title: 'Bellman Optimality Update Template',
              methodUsed: 'Value Iteration (UCLM R(s,a) + γ Σ T U_k Convention)',
              unitRef: 'unit-5',
              formula: 'U_{k+1}(s) = \\max_{a \\in A(s)} \\left[ R(s, a) + \\gamma \\sum_{s\'} T(s, a, s\') U_k(s\') \\right]',
              explanation:
                'Terminal utilities remain fixed at $U_k(\\text{CC}) = +10$ and $U_k(\\text{RS}) = -5$ for all $k \\ge 0$. Substituting $\\gamma = 0.9$ for each non-terminal state $s \\in \\{B, D, O, S\\}$ yields:',
              calculation:
                'U_{k+1}(B) = -1 + 0.9 · [ 1.0 · U_k(D) ]\n' +
                '           = -1 + 0.9 U_k(D)\n\n' +
                'U_{k+1}(D) = max( fast:    -1 + 0.9 · [ 0.2 U_k(S) + 0.8 · (10) ],\n' +
                '                  careful: -2 + 0.9 · [ 0.1 U_k(O) + 0.9 · (10) ] )\n' +
                '           = max( 6.2 + 0.18 U_k(S),   6.1 + 0.09 U_k(O) )\n\n' +
                'U_{k+1}(O) = max( fast:    -1 + 0.9 · [ 0.5 U_k(D) + 0.5 · (-5) ],\n' +
                '                  careful: -2 + 0.9 · [ 0.7 U_k(D) + 0.3 U_k(O) ] )\n' +
                '           = max( -3.25 + 0.45 U_k(D),   -2 + 0.63 U_k(D) + 0.27 U_k(O) )\n\n' +
                'U_{k+1}(S) = max( fast:    -1 + 0.9 · [ 0.6 U_k(O) + 0.4 · (10) ],\n' +
                '                  careful: -2 + 0.9 · [ 0.2 U_k(S) + 0.8 · (10) ] )\n' +
                '           = max( 2.6 + 0.54 U_k(O),   5.2 + 0.18 U_k(S) )',
              result: 'All four synchronous Value Iteration update equations verified (reproduce the given U₃ to 4 decimal places!).',
            },
          ],
          finalAnswer:
            '- $U_{k+1}(B) = -1 + 0.9\\,U_k(D)$\n' +
            '- $U_{k+1}(D) = \\max\\!\\big(-1 + 0.9[0.2\\,U_k(S) + 0.8(10)],\\; -2 + 0.9[0.1\\,U_k(O) + 0.9(10)]\\big)$\n' +
            '- $U_{k+1}(O) = \\max\\!\\big(-1 + 0.9[0.5\\,U_k(D) + 0.5(-5)],\\; -2 + 0.9[0.7\\,U_k(D) + 0.3\\,U_k(O)]\\big)$\n' +
            '- $U_{k+1}(S) = \\max\\!\\big(-1 + 0.9[0.6\\,U_k(O) + 0.4(10)],\\; -2 + 0.9[0.2\\,U_k(S) + 0.8(10)]\\big)$',
        },
        {
          id: 'jun2026-q2b',
          label: '(b)',
          prompt:
            'Given U₃(B) = 5.4224, U₃(D) = 7.3045, U₃(O) = 2.8645, U₃(S) = 6.3045, compute U₄(B), U₄(D), U₄(O), and U₄(S) showing all intermediate calculations.',
          steps: [
            {
              title: 'Plug Given U₃ Values into Each Bellman Update',
              methodUsed: 'Synchronous Value Iteration Sweep (k = 3 → 4)',
              unitRef: 'unit-5',
              explanation:
                'Substitute the given $U_3$ values synchronously into all four equations from part (a) (note: running exact arithmetic from $U_0 = 0$ gives $U_3 = (5.42240, 7.30448, 2.86450, 6.30448)$, matching the problem statement\'s rounded values!):',
              calculation:
                '1) State B (leave):\n' +
                '   U_4(B) = -1 + 0.9 × 7.3045 = -1 + 6.57405 = 5.57405  (≈ 5.5741)\n\n' +
                '2) State D:\n' +
                '   Q_4(D, fast)    = -1 + 0.9 × (0.2 × 6.3045 + 0.8 × 10)\n' +
                '                   = -1 + 0.9 × (1.2609 + 8.0) = -1 + 0.9 × 9.2609 = -1 + 8.33481 = 7.33481\n' +
                '   Q_4(D, careful) = -2 + 0.9 × (0.1 × 2.8645 + 0.9 × 10)\n' +
                '                   = -2 + 0.9 × (0.28645 + 9.0) = -2 + 0.9 × 9.28645 = -2 + 8.357805 = 6.357805\n' +
                '   U_4(D) = max(7.33481, 6.357805) = 7.33481  (≈ 7.3348, action: fast)\n\n' +
                '3) State O:\n' +
                '   Q_4(O, fast)    = -1 + 0.9 × (0.5 × 7.3045 + 0.5 × (-5))\n' +
                '                   = -1 + 0.9 × (3.65225 - 2.5) = -1 + 0.9 × 1.15225 = -1 + 1.037025 = 0.037025\n' +
                '   Q_4(O, careful) = -2 + 0.9 × (0.7 × 7.3045 + 0.3 × 2.8645)\n' +
                '                   = -2 + 0.9 × (5.11315 + 0.85935) = -2 + 0.9 × 5.9725 = -2 + 5.37525 = 3.37525\n' +
                '   U_4(O) = max(0.037025, 3.37525) = 3.37525  (≈ 3.3753, action: careful)\n\n' +
                '4) State S:\n' +
                '   Q_4(S, fast)    = -1 + 0.9 × (0.6 × 2.8645 + 0.4 × 10)\n' +
                '                   = -1 + 0.9 × (1.7187 + 4.0) = -1 + 0.9 × 5.7187 = -1 + 5.14683 = 4.14683\n' +
                '   Q_4(S, careful) = -2 + 0.9 × (0.2 × 6.3045 + 0.8 × 10)\n' +
                '                   = -2 + 0.9 × (1.2609 + 8.0) = -2 + 0.9 × 9.2609 = -2 + 8.33481 = 6.33481\n' +
                '   U_4(S) = max(4.14683, 6.33481) = 6.33481  (≈ 6.3348, action: careful)',
              table: {
                caption: 'Iteration 4 Utility & Action Comparison',
                headers: ['State', 'Q₄(s, leave/fast)', 'Q₄(s, careful)', 'U₄(s) (exact from U₃)', 'U₄(s) (4 dec.)', 'Best Action'],
                rows: [
                  ['B', '5.57405', '—', '5.57405', '5.5741', 'leave'],
                  ['D', '7.33481', '6.357805', '7.33481', '7.3348', 'fast'],
                  ['O', '0.037025', '3.37525', '3.37525', '3.3753', 'careful'],
                  ['S', '4.14683', '6.33481', '6.33481', '6.3348', 'careful'],
                ],
              },
              result: 'U₄(B) = 5.5741, U₄(D) = 7.3348, U₄(O) = 3.3753, U₄(S) = 6.3348.',
            },
          ],
          finalAnswer:
            '**$U_4(B) = 5.57405 \\approx 5.5741$**, **$U_4(D) = 7.33481 \\approx 7.3348$** (`fast`), **$U_4(O) = 3.37525 \\approx 3.3753$** (`careful`), **$U_4(S) = 6.33481 \\approx 6.3348$** (`careful`).',
        },
        {
          id: 'jun2026-q2c',
          label: '(c)',
          prompt:
            'Under Q-Learning with α = 0.5 and γ = 0.9, the agent is in state D, chooses action fast, receives reward −1, and moves to state S. Given the Q-table, indicate which Q(X, Y) value must be updated, explain why, and compute its updated value.',
          steps: [
            {
              title: 'Identify the Updated Entry & Apply Q-Learning TD Update',
              methodUsed: 'Off-Policy Q-Learning Update',
              unitRef: 'unit-5',
              formula:
                '\\hat{Q}(s, a) \\leftarrow (1 - \\alpha)\\hat{Q}(s, a) + \\alpha \\left[ r + \\gamma \\max_{a\'} \\hat{Q}(s\', a\') \\right]',
              explanation:
                'Q-Learning updates the entry corresponding to the **origin state and executed action**, i.e., **$\\hat{Q}(D, \\text{fast})$**, because the observed experience tuple $(s = D, a = \\text{fast}, r = -1, s\' = S)$ provides a new sample estimate of the return of taking `fast` in state `D` (not of state `S`, whose action has not yet been executed).\n' +
                'Since $s\' = S$ is **non-terminal**, the bootstrap term uses the greedy maximum over actions in $S$: $\\max_{a\'} \\hat{Q}(S, a\') = \\max(8, 7) = 8$.',
              calculation:
                'Current value: Q(D, fast) = 5\n' +
                'Target y = r + γ · max_{a\'} Q(S, a\') = -1 + 0.9 · max(8, 7) = -1 + 0.9 · 8 = -1 + 7.2 = 6.2\n' +
                'Updated Q(D, fast) = (1 - 0.5) · 5 + 0.5 · 6.2 = 2.5 + 3.1 = 5.6\n' +
                '(Equivalently: 5 + 0.5 · (6.2 - 5) = 5 + 0.6 = 5.6)',
              result: 'Update Q(D, fast) from 5 to 5.6.',
            },
          ],
          finalAnswer:
            'The entry to update is **`Q(D, fast)`**, because Q-learning updates the action-value of the state-action pair $(s, a) = (D, \\text{fast})$ that actually generated the observed reward $r = -1$ and transition to $s\' = S$. With $\\max_{a\'} Q(S, a\') = \\max(8, 7) = 8$, the new value is **$Q(D, \\text{fast}) = 0.5(5) + 0.5(-1 + 0.9 \\times 8) = 2.5 + 3.1 = 5.6$**.',
        },
      ],
    },

    // =========================================================================
    // QUESTION 3: COMBINATORIAL OPTIMIZATION (ELECTIVE COURSES)
    // =========================================================================
    {
      id: 'jun2026-q3',
      number: 'Question 3',
      title: 'Combinatorial Optimization: Choosing 3 of 5 Elective Courses',
      points: '2.50 pts',
      topics: ['Binary Subset Encoding', 'Swap Neighborhood', 'Hill Climbing on a Plateau', 'GA Crossover & Mutation'],
      unitIds: ['unit-6', 'unit-7', 'unit-8'],
      statement:
        'A student must choose **exactly 3** elective courses from 5 options `{A, B, C, D, E}`. Maximize $f(x) = \\text{total interest} - \\text{total workload}$.',
      dataTables: [
        {
          caption: 'Elective Course Interest & Workload Table',
          headers: ['Course', 'Interest', 'Workload', 'Net Contribution (Interest − Workload)'],
          rows: [
            ['A', '8', '4', '4'],
            ['B', '6', '2', '4'],
            ['C', '7', '3', '4'],
            ['D', '5', '1', '4'],
            ['E', '9', '5', '4'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jun2026-q3a',
          label: '(a)',
          prompt: 'Compute the value of the objective function for the initial solution x₀ = {A, C, D}.',
          steps: [
            {
              title: 'Evaluate f(x₀)',
              methodUsed: 'Objective Function Calculation',
              unitRef: 'unit-6',
              formula: 'f(x) = \\sum_{i \\in x} \\text{Interest}(i) - \\sum_{i \\in x} \\text{Workload}(i)',
              calculation:
                'Total Interest(A, C, D) = 8 + 7 + 5 = 20\n' +
                'Total Workload(A, C, D) = 4 + 3 + 1 = 8\n' +
                'f(x₀) = 20 - 8 = 12',
              explanation: 'Sum the interests and workloads of `A`, `C`, and `D`, then subtract.',
              result: 'f(x₀) = 12',
            },
          ],
          finalAnswer: '$f(x_0) = (8 + 7 + 5) - (4 + 3 + 1) = 20 - 8 = \\mathbf{12}$.',
        },
        {
          id: 'jun2026-q3b',
          label: '(b)',
          prompt: 'Propose a concrete encoding for an individual, making clear how the selected courses are represented. Put an example codifying x₀.',
          steps: [
            {
              title: 'Fixed-Weight Binary Vector Encoding (with Cardinality Constraint)',
              methodUsed: 'Combinatorial Representation Design',
              unitRef: 'unit-6',
              explanation:
                'Represent a candidate solution as a **binary vector of length 5**, $c = (c_A, c_B, c_C, c_D, c_E) \\in \\{0, 1\\}^5$, where $c_i = 1$ means course $i$ is selected and $c_i = 0$ means it is not selected, subject to the cardinality constraint $\\sum_{i} c_i = 3$ (exactly three `1`s and two `0`s). This gives a feasible search space of $\\binom{5}{3} = 10$ valid configurations (eliminating course-ordering redundancy completely).\n' +
                '*(Alternative valid encoding: a 3-element subset/index vector of distinct courses, e.g., `[A, C, D]`, viewing the vector as an unordered set.)*\n' +
                'For $x_0 = \\{A, C, D\\}$, courses `A, C, D` are set to `1` and `B, E` to `0`: **$x_0 = (1, 0, 1, 1, 0)$**.',
              result: 'Binary encoding c = (c_A, c_B, c_C, c_D, c_E) with Σ c_i = 3; x₀ = (1, 0, 1, 1, 0).',
            },
          ],
          finalAnswer:
            'Use a **5-bit binary vector** $c = (c_A, c_B, c_C, c_D, c_E) \\in \\{0, 1\\}^5$ with $\\sum c_i = 3$, where `1` indicates the course is selected and `0` indicates it is not. Thus $x_0 = \\{A, C, D\\}$ is encoded as **`(1, 0, 1, 1, 0)`**.',
        },
        {
          id: 'jun2026-q3c',
          label: '(c)',
          prompt: 'Using your proposed encoding, define the neighbourhood to be considered and apply one iteration of the Hill Climbing algorithm starting from x₀.',
          steps: [
            {
              title: 'Closed 1-Swap (0 ↔ 1) Neighborhood Operator',
              methodUsed: 'Constraint-Preserving Neighborhood Design',
              unitRef: 'unit-7',
              explanation:
                'A single bit-flip would violate the constraint $\\sum c_i = 3$ (yielding 2 or 4 courses). Instead, define a **closed 1-swap neighborhood** $N(x)$: **swap one `1` bit with one `0` bit** (i.e., drop one currently selected course and add one unselected course). This preserves feasibility automatically and has size $|N(x)| = 3 \\times 2 = \\mathbf{6}$ neighbors.',
              result: '|N(x₀)| = 3 × 2 = 6 feasible neighbors.',
            },
            {
              title: 'One Iteration of Steepest-Ascent Hill Climbing from x₀ = (1, 0, 1, 1, 0)',
              methodUsed: 'Hill Climbing Evaluation & Plateau Detection',
              unitRef: 'unit-7',
              explanation:
                'Evaluate all 6 neighbors of $x_0 = (1, 0, 1, 1, 0)$ ($f(x_0) = 12$). Notice a striking mathematical property of the given table: **every single course has $\\text{Interest} - \\text{Workload} = 4$** (`A: 8-4=4`, `B: 6-2=4`, `C: 7-3=4`, `D: 5-1=4`, `E: 9-5=4`), so **every valid 3-course subset has $f(x) = 12$** (a completely flat plateau where all 10 feasible solutions are global optima)!',
              table: {
                caption: 'Full Neighborhood Evaluation of x₀ = (1, 0, 1, 1, 0) [f = 12]',
                headers: ['Swap (Drop → Add)', 'Neighbor Encoding', 'Courses Selected', 'Interest − Workload', 'f(x′)'],
                rows: [
                  ['A → B (pos 1 ↔ 2)', '(0, 1, 1, 1, 0)', '{B, C, D}', '(6+7+5) − (2+3+1) = 18 − 6', '12'],
                  ['A → E (pos 1 ↔ 5)', '(0, 0, 1, 1, 1)', '{C, D, E}', '(7+5+9) − (3+1+5) = 21 − 9', '12'],
                  ['C → B (pos 3 ↔ 2)', '(1, 1, 0, 1, 0)', '{A, B, D}', '(8+6+5) − (4+2+1) = 19 − 7', '12'],
                  ['C → E (pos 3 ↔ 5)', '(1, 0, 0, 1, 1)', '{A, D, E}', '(8+5+9) − (4+1+5) = 22 − 10', '12'],
                  ['D → B (pos 4 ↔ 2)', '(1, 1, 1, 0, 0)', '{A, B, C}', '(8+6+7) − (4+2+3) = 21 − 9', '12'],
                  ['D → E (pos 4 ↔ 5)', '(1, 0, 1, 0, 1)', '{A, C, E}', '(8+7+9) − (4+3+5) = 24 − 12', '12'],
                ],
              },
              result: 'No neighbor strictly improves f(x₀) = 12 (all 6 neighbors score 12) → Hill Climbing stops at x₀ = (1, 0, 1, 1, 0).',
            },
          ],
          finalAnswer:
            'Using the **closed `1 ↔ 0` bit-swap neighborhood** ($|N(x_0)| = 3 \\times 2 = 6$ feasible neighbors), every single neighbor achieves **$f(x\') = 12$** (since every course has net score $\\text{Interest} - \\text{Workload} = 4$). Because no neighbor strictly improves upon $f(x_0) = 12$, standard Hill Climbing **makes no move and terminates at $x_0 = (1, 0, 1, 1, 0)$** ($f = 12$, which is in fact globally optimal).',
        },
        {
          id: 'jun2026-q3d',
          label: '(d)',
          prompt:
            'Define crossover and mutation operators for a Genetic Algorithm using the proposed encoding. Comment on their advantages and disadvantages, and give an example of each.',
          steps: [
            {
              title: 'Crossover Operator: Standard 1-Point Crossover + Cardinality Repair (or Closed Common-Genes Crossover)',
              methodUsed: 'Constrained Binary Crossover Design',
              unitRef: 'unit-8',
              explanation:
                '**Option 1 — Closed Subset-Preserving (Uniform-Balanced) Crossover** (recommended as a closed operator):\n' +
                '1. Copy all **identical** gene positions (where $p_i^1 = p_i^2$, both `1` or both `0`) directly into both children.\n' +
                '2. Among the differing positions (where one parent has `1` and the other has `0`), randomly assign the remaining required `1`s to Child 1 and assign the complementary differing positions to Child 2.\n' +
                '- **Example**: $P_1 = (1, 0, 1, 1, 0)$ (`{A,C,D}`) and $P_2 = (1, 1, 0, 0, 1)$ (`{A,B,E}`). Shared position: `A=1` (1 course placed; 2 more needed from differing set `{B, C, D, E}`). Pick `{B, D}` for $C_1$ and complement `{C, E}` for $C_2$:\n' +
                '  - $C_1 = (1, 1, 0, 1, 0)$ (`{A, B, D}`, valid: 3 ones!)\n' +
                '  - $C_2 = (1, 0, 1, 0, 1)$ (`{A, C, E}`, valid: 3 ones!)\n' +
                '- **Advantages**: **Closed operator** (always produces feasible children with exactly 3 ones — zero repair or penalization needed), preserves common good building blocks shared by both parents.\n' +
                '- **Disadvantages**: Slightly more complex to implement than raw binary 1-point crossover; cannot introduce a course absent from both parents (that role belongs to mutation).\n\n' +
                '*(Note: One can also apply standard **1-point crossover** followed by a **repair step** flipping excess `1`s to `0` or `0`s to `1` randomly — simple to code, but the repair adds extra random noise and breaks parent schema.)*',
              result: 'Closed common-genes crossover preserves feasibility (Σ c_i = 3) and shared genes.',
            },
            {
              title: 'Mutation Operator: Random 1 ↔ 0 Bit-Swap Mutation',
              methodUsed: 'Closed Binary Swap Mutation',
              unitRef: 'unit-8',
              explanation:
                'With mutation probability $p_m$ (per individual), randomly choose one position with value `1` and one position with value `0`, and **swap** them (replacing one selected course with one unselected course).\n' +
                '- **Example**: Starting from $x_0 = (1, 0, 1, 1, 0)$ (`{A, C, D}`), swap position 3 (`C=1`) with position 5 (`E=0`) ⇒ $x\' = (1, 0, 0, 1, 1)$ (`{A, D, E}`).\n' +
                '- **Advantages**: **Closed** (always maintains exactly 3 ones, no invalid individuals), **ergodic** (any valid 3-course subset is reachable via at most 2 swaps), and **gentle perturbation** (small step size avoids destroying good solutions).\n' +
                '- **Disadvantages**: Modifies two bits simultaneously (so $p_m$ must be defined per individual rather than per bit); in very large problems a single swap changes only one course, which may explore slowly unless multiple swaps are occasionally allowed.',
              result: 'Swap mutation (1 ↔ 0) guarantees valid offspring and full search-space reachability.',
            },
          ],
          finalAnswer:
            '- **Crossover (Closed Common-Genes Crossover)**: Preserve positions where both parents agree, and partition the remaining differing `1`-slots equally between the two children (e.g., `(1,0,1,1,0)` × `(1,1,0,0,1)` → `(1,1,0,1,0)` and `(1,0,1,0,1)`). *Advantage*: closed (always valid, preserves shared genes). *Disadvantage*: slightly more complex than 1-point crossover; cannot introduce genes absent from both parents.\n' +
            '- **Mutation (`1 ↔ 0` Bit-Swap)**: Swap one random `1` with one random `0` (e.g., `(1,0,1,1,0)` → `(1,0,0,1,1)`). *Advantage*: closed, gentle, and restores lost diversity across the whole feasible space. *Disadvantage*: applied per individual and makes only single-course changes per step.',
        },
      ],
    },

    // =========================================================================
    // QUESTION 4: DECISION TREE & PRUNING (FIDELIA CHURN)
    // =========================================================================
    {
      id: 'jun2026-q4',
      number: 'Question 4',
      title: 'Decision Tree Learning & Laplace Pruning (Fidelia Customer Churn)',
      points: '2.00 pts',
      topics: ['ConstructTree (Classification Error)', 'Custom Tie-Breaking Order', 'Bottom-Up Laplace Pruning', 'Instance Classification'],
      unitIds: ['unit-10'],
      statement:
        'Fidelia provides 16 customer records with attributes `Incidents` ∈ {High, Low}, `Usage` ∈ {High, Low}, `ContractType` ∈ {Monthly, Annual}, and `Seniority` ∈ {New, Medium, High} to predict `Churn` ∈ {Yes, No}. Leaf notation is $(a, b)$ with $a$ = Yes, $b$ = No. Attribute ties prefer fewer values and different consequents, then the fixed Spanish alphabetical order: **`Seniority, Incidents, ContractType, Usage`**. Leaf `(Yes, No)` ties break in favor of **No**.',
      dataTables: [
        {
          caption: 'Fidelia Churn Training Dataset (N = 16: 8 Yes, 8 No)',
          headers: ['ID', 'Incidents', 'Usage', 'ContractType', 'Seniority', 'Churn'],
          rows: [
            ['1', 'High', 'Low', 'Monthly', 'New', 'Yes'],
            ['2', 'High', 'Low', 'Monthly', 'Medium', 'Yes'],
            ['3', 'High', 'Low', 'Monthly', 'High', 'Yes'],
            ['4', 'High', 'Low', 'Annual', 'Medium', 'Yes'],
            ['5', 'High', 'Low', 'Annual', 'High', 'Yes'],
            ['6', 'High', 'High', 'Annual', 'New', 'Yes'],
            ['7', 'Low', 'Low', 'Monthly', 'New', 'Yes'],
            ['8', 'Low', 'High', 'Annual', 'New', 'Yes'],
            ['9', 'High', 'High', 'Monthly', 'Medium', 'No'],
            ['10', 'High', 'High', 'Monthly', 'High', 'No'],
            ['11', 'Low', 'Low', 'Monthly', 'Medium', 'No'],
            ['12', 'Low', 'Low', 'Annual', 'High', 'No'],
            ['13', 'Low', 'High', 'Monthly', 'New', 'No'],
            ['14', 'Low', 'High', 'Monthly', 'High', 'No'],
            ['15', 'Low', 'High', 'Annual', 'Medium', 'No'],
            ['16', 'Low', 'High', 'Annual', 'High', 'No'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jun2026-q4a',
          label: '(a)',
          prompt: 'Build the decision tree using the recursive algorithm studied in class with full calculations and leaf annotations (a, b).',
          steps: [
            {
              title: 'Root Node Evaluation (N = 16: 8 Yes, 8 No)',
              methodUsed: 'Classification Error + Spanish Alphabetical Tie-Break',
              unitRef: 'unit-10',
              explanation:
                '`Incidents` and `Usage` both achieve minimum error **4/16 (25.0%)**, both have 2 values, and both generate different consequents (`Yes` and `No`). By the tie-break order `Seniority < Incidents < ContractType < Usage`, **`Incidents`** beats `Usage`!',
              table: {
                caption: 'Root Node Attribute Evaluation (N = 16)',
                headers: ['Attribute', 'Branch Breakdown (Yes, No) → Pred [err]', 'Total Error', 'Tie-Break'],
                rows: [
                  ['Incidents ★', 'High: (6,2)→Yes [2]; Low: (2,6)→No [2]', '4/16 (25.0%)', '2 vals, diff cons., before Usage ★'],
                  ['Usage', 'High: (2,6)→No [2]; Low: (6,2)→Yes [2]', '4/16 (25.0%)', '2 vals, diff cons., after Incidents'],
                  ['Seniority', 'New: (4,1)→Yes [1]; Medium: (2,3)→No [2]; High: (2,4)→No [2]', '5/16 (31.25%)', '3 vals'],
                  ['ContractType', 'Monthly: (4,5)→No [4]; Annual: (4,3)→Yes [3]', '7/16 (43.75%)', '2 vals'],
                ],
              },
              result: 'Root = Incidents. Recurse on Incidents = High (8 ex.) and Incidents = Low (8 ex.).',
            },
            {
              title: 'Branch Incidents = High (IDs 1–6, 9, 10 → 6 Yes, 2 No)',
              methodUsed: 'Recursive Split Evaluation',
              unitRef: 'unit-10',
              explanation:
                '1. **At `Incidents = High` (N = 8)**, remaining `{Usage, ContractType, Seniority}`:\n' +
                '   - **`Usage`**: `High` → `(1, 2) → No [1]`; `Low` → `(5, 0) → Yes [0]` ⇒ **Error = 1/8 (12.5%)** ★.\n' +
                '   - `ContractType`: `Monthly` → `(3, 2) → Yes [2]`; `Annual` → `(3, 0) → Yes [0]` ⇒ Error = 2/8.\n' +
                '   - `Seniority`: `New` → `(2, 0) → Yes [0]`; `Medium` → `(2, 1) → Yes [1]`; `High` → `(2, 1) → Yes [1]` ⇒ Error = 2/8.\n' +
                '   Select **`Usage`**: `Low` becomes pure leaf **`Yes (5, 0)`**; recurse on `Usage = High` (IDs `{6, 9, 10}`, counts `(1, 2)`).\n' +
                '2. **At `Incidents = High ∧ Usage = High` (N = 3)**, remaining `{ContractType, Seniority}`:\n' +
                '   - **`ContractType`**: `Monthly` → `(0, 2) → No [0]`; `Annual` → `(1, 0) → Yes [0]` ⇒ **Error = 0/3 (2 values)** ★.\n' +
                '   - `Seniority`: `New` → `(1, 0) → Yes [0]`; `Medium` → `(0, 1) → No [0]`; `High` → `(0, 1) → No [0]` ⇒ Error = 0/3 (3 values).\n' +
                '   Both tie at 0/3 error with different consequents; **`ContractType` wins because it has fewer attribute values (2 < 3)**!',
              result: 'Incidents=High → Usage (Low → Yes (5,0); High → ContractType [Monthly → No (0,2), Annual → Yes (1,0)]).',
            },
            {
              title: 'Branch Incidents = Low (IDs 7, 8, 11–16 → 2 Yes, 6 No)',
              methodUsed: 'Recursive Split Evaluation',
              unitRef: 'unit-10',
              explanation:
                '1. **At `Incidents = Low` (N = 8)**, remaining `{Usage, ContractType, Seniority}`:\n' +
                '   - **`Seniority`**: `New` → `(2, 1) → Yes [1]`; `Medium` → `(0, 2) → No [0]`; `High` → `(0, 3) → No [0]` ⇒ **Error = 1/8 (12.5%)** ★.\n' +
                '   - `ContractType`: `Monthly` → `(1, 3) → No [1]`; `Annual` → `(1, 3) → No [1]` ⇒ Error = 2/8.\n' +
                '   - `Usage`: `High` → `(1, 4) → No [1]`; `Low` → `(1, 2) → No [1]` ⇒ Error = 2/8.\n' +
                '   Select **`Seniority`**: `Medium → No (0, 2)`, `High → No (0, 3)`; recurse on `Seniority = New` (IDs `{7, 8, 13}`, counts `(2, 1)`).\n' +
                '2. **At `Incidents = Low ∧ Seniority = New` (N = 3)**, remaining `{ContractType, Usage}`:\n' +
                '   - **`ContractType`**: `Monthly` → `(1, 1) → No [1]`; `Annual` → `(1, 0) → Yes [0]` ⇒ **Error = 1/3** (2 vals, diff cons., before Usage ★).\n' +
                '   - `Usage`: `High` → `(1, 1) → No [1]`; `Low` → `(1, 0) → Yes [0]` ⇒ Error = 1/3 (2 vals, diff cons.).\n' +
                '   Tie broken by Spanish alphabetical order (`ContractType` < `Usage`) → select **`ContractType`** (`Annual → Yes (1, 0)`; recurse on `Monthly`, IDs `{7, 13}`, counts `(1, 1)`).\n' +
                '3. **At `Incidents = Low ∧ Seniority = New ∧ ContractType = Monthly` (N = 2)**, only `{Usage}` left:\n' +
                '   - **`Usage`**: `High` → `(0, 1) → No [0]`; `Low` → `(1, 0) → Yes [0]` ⇒ **Error = 0/2**!',
              diagram:
                'Complete Induced Decision Tree (leaf counts = (Yes, No)):\n' +
                '                       [Incidents]\n' +
                '                     /             \\\n' +
                '                  High              Low\n' +
                '                  /                    \\\n' +
                '              [Usage]               [Seniority]\n' +
                '              /     \\               /    |     \\\n' +
                '           High     Low          New  Medium   High\n' +
                '           /          \\          /      |        \\\n' +
                '   [ContractType]    Yes  [ContractType] No      No\n' +
                '      /      \\      (5,0)    /      \\   (0,2)   (0,3)\n' +
                '  Monthly  Annual       Monthly   Annual\n' +
                '    /         \\           /          \\\n' +
                '  No          Yes      [Usage]       Yes\n' +
                ' (0,2)       (1,0)     /     \\      (1,0)\n' +
                '                    High     Low\n' +
                '                    /          \\\n' +
                '                  No           Yes\n' +
                '                 (0,1)        (1,0)',
              result: '6 internal nodes, 8 pure leaves, 100% training accuracy (16/16).',
            },
          ],
          finalAnswer:
            'Root = **`Incidents`**. Left (`High`) → **`Usage`** (`Low → Yes (5,0)`; `High → ContractType` with `Monthly → No (0,2)`, `Annual → Yes (1,0)`). Right (`Low`) → **`Seniority`** (`Medium → No (0,2)`, `High → No (0,3)`, `New → ContractType` with `Annual → Yes (1,0)`, `Monthly → Usage` with `High → No (0,1)`, `Low → Yes (1,0)`).',
        },
        {
          id: 'jun2026-q4b',
          label: '(b)',
          prompt: 'Apply in detail the pruning process to the tree obtained in the previous section.',
          steps: [
            {
              title: 'Bottom-Up Laplace Pruning (Left Sub-tree: Incidents = High)',
              methodUsed: 'Laplace Sub-Tree Replacement (k = 2)',
              unitRef: 'unit-10',
              formula: 'E_{\\text{leaf}} = \\frac{N - n + 1}{N + 2}, \\qquad \\text{Prune iff } E_{\\text{leaf}} \\le E_{\\text{sub-tree}}',
              calculation:
                '1. Sub-tree ContractType under (Inc=High, Usage=High), N=3 (1, 2):\n' +
                '   Monthly (0, 2): E = 1/4 = 0.2500;  Annual (1, 0): E = 1/3 ≈ 0.3333\n' +
                '   E_sub = (2/3)(1/4) + (1/3)(1/3) = 5/18 ≈ 0.2778\n' +
                '   Collapsed leaf No (1, 2): E_leaf = (3 - 2 + 1)/(3 + 2) = 2/5 = 0.4000 > 0.2778 => DO NOT PRUNE\n\n' +
                '2. Sub-tree Usage under (Inc=High), N=8 (6, 2):\n' +
                '   High (1, 2): N=3, E = 5/18 ≈ 0.2778;  Low (5, 0): N=5, E = 1/7 ≈ 0.1429\n' +
                '   E_sub = (3/8)(5/18) + (5/8)(1/7) = 5/48 + 5/56 = 65/336 ≈ 0.1935\n' +
                '   Collapsed leaf Yes (6, 2): E_leaf = (8 - 6 + 1)/(8 + 2) = 3/10 = 0.3000 > 0.1935 => DO NOT PRUNE',
              explanation: 'Neither `ContractType` nor `Usage` under `Incidents = High` is pruned.',
              result: 'Left branch kept intact; E(Inc=High) = 65/336 ≈ 0.1935.',
            },
            {
              title: 'Bottom-Up Laplace Pruning (Right Sub-tree: Incidents = Low & Root)',
              methodUsed: 'Laplace Sub-Tree Replacement (k = 2)',
              unitRef: 'unit-10',
              calculation:
                '3. Sub-tree Usage under (Inc=Low, Sen=New, CT=Monthly), N=2 (1, 1):\n' +
                '   High (0, 1): E = 1/3;  Low (1, 0): E = 1/3\n' +
                '   E_sub = (1/2)(1/3) + (1/2)(1/3) = 1/3 ≈ 0.3333\n' +
                '   Collapsed leaf No (1, 1): E_leaf = (2 - 1 + 1)/(2 + 2) = 2/4 = 0.5000 > 0.3333 => DO NOT PRUNE\n\n' +
                '4. Sub-tree ContractType under (Inc=Low, Sen=New), N=3 (2, 1):\n' +
                '   Monthly (1, 1): N=2, E = 1/3;  Annual (1, 0): N=1, E = 1/3\n' +
                '   E_sub = (2/3)(1/3) + (1/3)(1/3) = 1/3 ≈ 0.3333\n' +
                '   Collapsed leaf Yes (2, 1): E_leaf = (3 - 2 + 1)/(3 + 2) = 2/5 = 0.4000 > 0.3333 => DO NOT PRUNE\n\n' +
                '5. Sub-tree Seniority under (Inc=Low), N=8 (2, 6):\n' +
                '   New (2, 1): N=3, E = 1/3;  Medium (0, 2): N=2, E = 1/4;  High (0, 3): N=3, E = 1/5\n' +
                '   E_sub = (3/8)(1/3) + (2/8)(1/4) + (3/8)(1/5) = 1/8 + 1/16 + 3/40 = 21/80 = 0.2625\n' +
                '   Collapsed leaf No (2, 6): E_leaf = (8 - 6 + 1)/(8 + 2) = 3/10 = 0.3000 > 0.2625 => DO NOT PRUNE\n\n' +
                '6. Root Incidents, N=16 (8, 8):\n' +
                '   High: N=8, E = 65/336 ≈ 0.1935;  Low: N=8, E = 21/80 = 0.2625\n' +
                '   E_sub = 0.5(0.193452) + 0.5(0.2625) ≈ 0.2280\n' +
                '   Collapsed leaf No (8, 8): E_leaf = 9/18 = 0.5000 > 0.2280 => DO NOT PRUNE',
              explanation: 'Every single internal node satisfies $E_{\\text{leaf}} > E_{\\text{sub-tree}}$, so no sub-tree is pruned.',
              table: {
                caption: 'Complete Bottom-Up Laplace Pruning Summary',
                headers: ['Internal Node (Path)', 'Counts (Y, N)', 'E_sub-tree', 'E_leaf', 'Decision'],
                rows: [
                  ['ContractType (Inc=High, Usage=High)', '(1, 2)', '5/18 ≈ 0.2778', '0.4000', 'Keep'],
                  ['Usage (Inc=High)', '(6, 2)', '65/336 ≈ 0.1935', '0.3000', 'Keep'],
                  ['Usage (Inc=Low, Sen=New, CT=Mon)', '(1, 1)', '1/3 ≈ 0.3333', '0.5000', 'Keep'],
                  ['ContractType (Inc=Low, Sen=New)', '(2, 1)', '1/3 ≈ 0.3333', '0.4000', 'Keep'],
                  ['Seniority (Inc=Low)', '(2, 6)', '21/80 = 0.2625', '0.3000', 'Keep'],
                  ['Incidents (Root)', '(8, 8)', '≈ 0.2280', '0.5000', 'Keep'],
                ],
              },
              result: 'Zero sub-trees pruned; the tree remains unchanged.',
            },
          ],
          finalAnswer:
            'Because $E_{\\text{leaf}} > E_{\\text{sub-tree}}$ at every internal node checked bottom-up (see summary table above), **no sub-tree is pruned** and the final tree is identical to the unpruned tree from part (a).',
        },
        {
          id: 'jun2026-q4c',
          label: '(c)',
          prompt: 'Apply the decision tree to the three new customer situations and show their classification and path.',
          steps: [
            {
              title: 'Root-to-Leaf Classification of the Three Cases',
              methodUsed: 'Decision Tree Inference',
              unitRef: 'unit-10',
              explanation: 'Trace each test customer from the root (`Incidents`) to its matching leaf:',
              table: {
                caption: 'Classification of the Three New Customers',
                headers: ['#', 'Incidents', 'Usage', 'ContractType', 'Seniority', 'Decision Path Followed', 'Leaf', 'Predicted Churn'],
                rows: [
                  ['1', 'High', 'Low', 'Annual', 'New', 'Incidents=High → Usage=Low', 'Yes (5, 0)', 'Yes'],
                  ['2', 'High', 'High', 'Annual', 'High', 'Incidents=High → Usage=High → ContractType=Annual', 'Yes (1, 0)', 'Yes'],
                  ['3', 'Low', 'Low', 'Monthly', 'Medium', 'Incidents=Low → Seniority=Medium', 'No (0, 2)', 'No'],
                ],
              },
              result: 'Predictions: 1 → Yes, 2 → Yes, 3 → No.',
            },
          ],
          finalAnswer:
            '1. `(High, Low, Annual, New)` → **Churn = Yes** (`Incidents=High → Usage=Low`).\n' +
            '2. `(High, High, Annual, High)` → **Churn = Yes** (`Incidents=High → Usage=High → ContractType=Annual`).\n' +
            '3. `(Low, Low, Monthly, Medium)` → **Churn = No** (`Incidents=Low → Seniority=Medium`).',
        },
      ],
    },
  ],
};

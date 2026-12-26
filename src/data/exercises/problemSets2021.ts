import { ProblemCollection } from '../../types';

export const EX_PROBLEM_SETS_2021: ProblemCollection[] = [
  // ===========================================================================
  // PROBLEM SET I (2020/2021): STATE SPACE & HEURISTIC SEARCH
  // ===========================================================================
  {
    id: 'ps2021-set1',
    kind: 'exercise',
    title: 'Problem Set I — State Space & Heuristic Search (2020/2021)',
    subtitle: 'Units 2 & 3: UCS, DFS, DLS, BFS (Tree/Graph), GBFS, A*, Admissibility & Consistency',
    year: '2020/2021',
    sourceFile: 'ProblemSetI-EN-2021.pdf (also in problemSetAll-SSII-EN-2021.pdf)',
    description:
      'Two comprehensive search exercises following official UCLM course conventions (goal & explored tests at extraction, alphabetical/numeric generation order, tie-breaking by oldest node, depth 0 at root). Exercise 1 explores a weighted graph with an admissible-but-inconsistent heuristic; Exercise 2 models the fRog & fly problem to expose state-space Markov pitfalls and heuristic admissibility.',
    problems: [
      // -----------------------------------------------------------------------
      // PS I — EXERCISE 1
      // -----------------------------------------------------------------------
      {
        id: 'ps2021-s1-ex1',
        number: 'Exercise 1',
        title: 'Directed & Undirected Weighted Graph Search (UCS, DFS, DLS, A*)',
        topics: [
          'Uniform-Cost Search (UCS)',
          'Depth-First Search (DFS)',
          'Depth-Limited Search (DLS)',
          'A* Graph-Search',
          'Admissibility & Consistency',
        ],
        unitIds: ['unit-2', 'unit-3'],
        statement:
          'Considering the directed graph shown in Figure 1, where $S$ is the initial state and $G$ is the goal state, every edge carries the action cost from origin to destination, and the red number next to each state gives its heuristic value $h(n)$. Successors are generated in alphabetical order. Using course conventions (root depth $0$, numbering from $1$, goal and explored checks at extraction, tie-breaking by oldest node), solve subparts 1–5 and report for every search: solution path, cost, generated, explored, and expanded node counts, together with the annotated search tree.',
        figures: [
          {
            src: '/figures/exercises/ps2021_ps1_ex1_graph.png',
            caption: 'Figure 1: Directed weighted graph with heuristic values h(n) in red (S = initial, G = goal).',
          },
        ],
        dataTables: [
          {
            caption: 'Graph transitions (directed costs) and heuristic values h(n)',
            headers: ['State', 'h(n)', 'Outgoing Directed Edges (cost)', 'Undirected Neighbors (subpart 3)'],
            rows: [
              ['S (start)', '17', 'A (6), B (5), C (10)', 'A (6), B (5), C (10)'],
              ['A', '10', 'E (6)', 'E (6), S (6)'],
              ['B', '13', 'D (7), E (6)', 'D (7), E (6), S (5)'],
              ['C', '4', 'D (6)', 'D (6), S (10)'],
              ['D', '2', 'F (6)', 'B (7), C (6), F (6)'],
              ['E', '4', 'F (4)', 'A (6), B (6), F (4)'],
              ['F', '1', 'G (3)', 'D (6), E (4), G (3)'],
              ['G (goal)', '0', '—', 'F (3)'],
            ],
          },
        ],
        subQuestions: [
          {
            id: 'ps2021-s1-ex1-q1',
            label: '1',
            prompt:
              'Apply Uniform-Cost Search (UCS) in trees. Is the optimal solution found? Can it be guaranteed that the optimal solution is always found? What if the search is done in graphs?',
            steps: [
              {
                title: 'Execute Uniform-Cost Search (Tree-Search)',
                methodUsed: 'Uniform-Cost Search (Tree-Search)',
                unitRef: 'unit-2',
                formula: 'f(n) = g(n) = \\sum_{i} c(s_{i-1}, a_i, s_i)',
                explanation:
                  'UCS maintains `open` as a priority queue ordered by ascending path cost $g(n)$, breaking ties by **oldest node** (smallest generation index). Goal test occurs strictly upon **extraction** from `open`.',
                table: {
                  caption: 'Step-by-step UCS (Tree-Search) execution trace',
                  headers: ['Step', 'Extracted', 'g(n)', 'Depth', 'Action', 'Generated Successors'],
                  rows: [
                    ['1', 'S1', '0', '0', 'Expand', 'A2 (6), B3 (5), C4 (10)'],
                    ['2', 'B3', '5', '1', 'Expand', 'D5 (12), E6 (11)'],
                    ['3', 'A2', '6', '1', 'Expand', 'E7 (12)'],
                    ['4', 'C4', '10', '1', 'Expand', 'D8 (16)'],
                    ['5', 'E6', '11', '2', 'Expand', 'F9 (15)'],
                    ['6', 'D5', '12', '2', 'Expand (tie w/ E7, older)', 'F10 (18)'],
                    ['7', 'E7', '12', '2', 'Expand', 'F11 (16)'],
                    ['8', 'F9', '15', '3', 'Expand', 'G12 (18)'],
                    ['9', 'D8', '16', '2', 'Expand (tie w/ F11, older)', 'F13 (22)'],
                    ['10', 'F11', '16', '3', 'Expand', 'G14 (19)'],
                    ['11', 'F10', '18', '3', 'Expand (tie w/ G12, older!)', 'G15 (21)'],
                    ['12', 'G12', '18', '4', 'GOAL', '—'],
                  ],
                  highlightLastRow: true,
                },
                diagram: `UCS (Tree-Search)   [(X)=expanded, [X]=goal, X=open]
                        (S1:0)
              /            |            \\
          (A2:6)        (B3:5)         (C4:10)
            |          /      \\           |
         (E7:12)   (D5:12)  (E6:11)    (D8:16)
            |         |        |          |
        (F11:16)  (F10:18)  (F9:15)     F13:22
            |         |        |
         G14:19    G15:21   [G12:18]`,
                result:
                  'Path: S → B → E → F → G | Cost: 18 | Depth: 4 | Generated: 15 | Explored: 12 | Expanded: 11.',
              },
              {
                title: 'Optimality Guarantee & Graph-Search Comparison',
                methodUsed: 'UCS Optimality & Graph-Search Analysis',
                unitRef: 'unit-2',
                explanation:
                  'Notice at Step 11 that `F10` ($g=18$) and `G12` ($g=18$) tie; because ties are broken by **oldest node**, `F10` is expanded before `G12` is extracted at Step 12. **Yes**, the optimal solution (`S-B-E-F-G`, cost $18$) is found, and UCS **always guarantees optimality** (and completeness) whenever all action costs satisfy $c(s, a, s\') \\ge \\epsilon > 0$ (here $\\min c = 3 > 0$) and branching factor $b$ is finite, because nodes are extracted in non-decreasing order of true cost $g(n)$.\n\nIn **UCS Graph-Search**, optimality is **still guaranteed** under the same condition: the very first time any state $s$ is extracted from `open`, it is guaranteed to be reached via its minimum-cost path $g^*(s)$, so closing $s$ never discards a cheaper route. Running UCS in graphs avoids re-expanding duplicates `E7`, `D8`, and `F10`:',
                table: {
                  caption: 'UCS Tree-Search vs. UCS Graph-Search on Figure 1',
                  headers: ['Variant', 'Solution Path', 'Cost', 'Depth', 'Generated', 'Explored', 'Expanded', 'Closed Duplicates'],
                  rows: [
                    ['UCS (Tree-Search)', 'S → B → E → F → G', '18', '4', '15', '12', '11', '—'],
                    ['UCS (Graph-Search)', 'S → B → E → F → G', '18', '4', '11', '11', '7', 'E7, D8, F10'],
                  ],
                },
                result:
                  'UCS is guaranteed optimal in both Tree-Search and Graph-Search (step costs ≥ ε > 0). Graph-Search reduces generated nodes from 15 to 11 and expanded nodes from 11 to 7.',
              },
            ],
            finalAnswer:
              'UCS (Tree-Search) finds the optimal path **S → B → E → F → G** with **cost 18** (depth 4), **15 generated**, **12 explored**, and **11 expanded** nodes. Optimality is always guaranteed (in both trees and graphs) as long as all step costs are strictly positive ($\\ge \\epsilon > 0$). In Graph-Search, the same optimal path is found with **11 generated**, **11 explored**, and **7 expanded** nodes.',
          },
          {
            id: 'ps2021-s1-ex1-q2',
            label: '2',
            prompt: 'Apply Depth-First Search (DFS) in trees on the directed graph.',
            steps: [
              {
                title: 'Execute Depth-First Search (Tree-Search, Directed)',
                methodUsed: 'Depth-First Search (Tree-Search)',
                unitRef: 'unit-2',
                explanation:
                  'Per UCLM course convention, successors are generated in alphabetical order and prepended to the front of the LIFO frontier preserving their alphabetical order (so the alphabetically smallest successor is extracted first).',
                table: {
                  caption: 'Step-by-step DFS (Tree-Search, directed graph) trace',
                  headers: ['Step', 'Extracted', 'g(n)', 'Depth', 'Action', 'Generated Successors'],
                  rows: [
                    ['1', 'S1', '0', '0', 'Expand', 'A2 (6), B3 (5), C4 (10)'],
                    ['2', 'A2', '6', '1', 'Expand', 'E5 (12)'],
                    ['3', 'E5', '12', '2', 'Expand', 'F6 (16)'],
                    ['4', 'F6', '16', '3', 'Expand', 'G7 (19)'],
                    ['5', 'G7', '19', '4', 'GOAL', '—'],
                  ],
                  highlightLastRow: true,
                },
                diagram: `DFS (Tree-Search, Directed)
          (S1:0)
        /    |    \\
    (A2:6)  B3:5  C4:10
      |
   (E5:12)
      |
   (F6:16)
      |
   [G7:19]`,
                result:
                  'Path: S → A → E → F → G | Cost: 19 (suboptimal!) | Depth: 4 | Generated: 7 | Explored: 5 | Expanded: 4.',
              },
            ],
            finalAnswer:
              'DFS (Tree-Search) finds the **suboptimal** path **S → A → E → F → G** with **cost 19** (depth 4), **7 generated**, **5 explored**, and **4 expanded** nodes.',
          },
          {
            id: 'ps2021-s1-ex1-q3',
            label: '3',
            prompt:
              'Treat the graph as undirected. Apply Depth-First Search in trees again — what happens? Then apply Depth-Limited Search (DLS) with limit $l = 4$ — what is the result?',
            steps: [
              {
                title: 'Undirected DFS in Trees — Infinite Loop',
                methodUsed: 'Depth-First Search (Tree-Search)',
                unitRef: 'unit-2',
                explanation:
                  'When the graph is undirected, every edge can be traversed backwards. Generating neighbors in alphabetical order gives: $S \\to \\{A, B, C\\}$, $A \\to \\{E, S\\}$, and $E \\to \\{A, B, F\\}$. Because Tree-Search keeps no `explored` set, DFS plunges into the infinite cycle $S \\to A \\to E \\to A \\to E \\to \\dots$ and **never terminates** (demonstrating that Tree-Search DFS is **not complete** in graphs with cycles).',
                diagram: `Undirected DFS (Tree-Search) — INFINITE LOOP
  (S1:0)
  ├── (A2:6)
  │   ├── (E5:12)
  │   │   ├── (A7:18)
  │   │   │   ├── (E10:24)
  │   │   │   │   ├── (A12:30) -> (E15:36) -> ... (loops forever!)
  │   │   │   │   ├── B13:30
  │   │   │   │   └── F14:28
  │   │   │   └── S11:24
  │   │   ├── B8:18
  │   │   └── F9:16
  │   └── S6:12
  ├── B3:5
  └── C4:10`,
                result: 'No solution found: DFS enters an infinite loop S → A → E → A → E → ...',
              },
              {
                title: 'Undirected Depth-Limited Search (DLS) with Limit l = 4',
                methodUsed: 'Depth-Limited Search (Tree-Search, l = 4)',
                unitRef: 'unit-2',
                explanation:
                  'With depth limit $l = 4$, nodes at depth $4$ are **explored** (extracted and goal-tested) but **not expanded** (cutoff). Once the loopy branch `A7` hits depth $4$ (`E10`, `S11`), DLS backtracks to `B8`, explores its depth-4 children (`D12`, `E13`, `S14`), backtracks to `F9`, and finds goal `G17` at depth $4$!',
                table: {
                  caption: 'Step-by-step DLS (Tree-Search, undirected, l = 4) trace',
                  headers: ['Step', 'Extracted', 'g(n)', 'Depth', 'Action', 'Generated Successors'],
                  rows: [
                    ['1', 'S1', '0', '0', 'Expand', 'A2 (6), B3 (5), C4 (10)'],
                    ['2', 'A2', '6', '1', 'Expand', 'E5 (12), S6 (12)'],
                    ['3', 'E5', '12', '2', 'Expand', 'A7 (18), B8 (18), F9 (16)'],
                    ['4', 'A7', '18', '3', 'Expand', 'E10 (24), S11 (24)'],
                    ['5', 'E10', '24', '4', 'Cutoff (d=4)', '—'],
                    ['6', 'S11', '24', '4', 'Cutoff (d=4)', '—'],
                    ['7', 'B8', '18', '3', 'Expand', 'D12 (25), E13 (24), S14 (23)'],
                    ['8', 'D12', '25', '4', 'Cutoff (d=4)', '—'],
                    ['9', 'E13', '24', '4', 'Cutoff (d=4)', '—'],
                    ['10', 'S14', '23', '4', 'Cutoff (d=4)', '—'],
                    ['11', 'F9', '16', '3', 'Expand', 'D15 (22), E16 (20), G17 (19)'],
                    ['12', 'D15', '22', '4', 'Cutoff (d=4)', '—'],
                    ['13', 'E16', '20', '4', 'Cutoff (d=4)', '—'],
                    ['14', 'G17', '19', '4', 'GOAL', '—'],
                  ],
                  highlightLastRow: true,
                },
                diagram: `DLS (Tree-Search, Undirected, l = 4)
(S1:0)
├── (A2:6)
│   ├── (E5:12)
│   │   ├── (A7:18)  ──► (E10:24)|cut, (S11:24)|cut
│   │   ├── (B8:18)  ──► (D12:25)|cut, (E13:24)|cut, (S14:23)|cut
│   │   └── (F9:16)  ──► (D15:22)|cut, (E16:20)|cut, [G17:19]
│   └── S6:12 (open)
├── B3:5 (open)
└── C4:10 (open)`,
                result:
                  'Path: S → A → E → F → G | Cost: 19 | Depth: 4 | Generated: 17 | Explored: 14 | Expanded: 6.',
              },
            ],
            finalAnswer:
              'On the undirected graph, **DFS in trees** loops infinitely along `S → A → E → A → E → ...` and never finds a solution. **DLS with $l = 4$** breaks the infinite loop and finds **S → A → E → F → G** with **cost 19** (depth 4), **17 generated**, **14 explored**, and **6 expanded** nodes.',
          },
          {
            id: 'ps2021-s1-ex1-q4',
            label: '4',
            prompt:
              'Apply A* search in graphs (directed graph). Is the optimal solution found? Can it be guaranteed that the optimal solution can always be found?',
            steps: [
              {
                title: 'Execute Standard A* Graph-Search (without reopening)',
                methodUsed: 'A* Graph-Search (Lesson 2/3 standard scheme)',
                unitRef: 'unit-3',
                formula: 'f(n) = g(n) + h(n)',
                explanation:
                  'In standard `Graph-Search` A* (without node reopening), once a state is expanded and added to `explored`, any subsequent extraction of the same state is discarded (closed path). Ties in $f(n)$ are broken by **oldest node**.',
                table: {
                  caption: 'Step-by-step A* (Graph-Search, without reopening) trace',
                  headers: ['Step', 'Extracted', 'g', 'h', 'f = g+h', 'Action', 'Generated Successors'],
                  rows: [
                    ['1', 'S1', '0', '17', '17', 'Expand', 'A2 (6+10=16), B3 (5+13=18), C4 (10+4=14)'],
                    ['2', 'C4', '10', '4', '14', 'Expand', 'D5 (16+2=18)'],
                    ['3', 'A2', '6', '10', '16', 'Expand', 'E6 (12+4=16)'],
                    ['4', 'E6', '12', '4', '16', 'Expand (closes E at g=12!)', 'F7 (16+1=17)'],
                    ['5', 'F7', '16', '1', '17', 'Expand (closes F at g=16!)', 'G8 (19+0=19)'],
                    ['6', 'B3', '5', '13', '18', 'Expand (tie w/ D5, older)', 'D9 (12+2=14), E10 (11+4=15)'],
                    ['7', 'D9', '12', '2', '14', 'Expand (closes D)', 'F11 (18+1=19)'],
                    ['8', 'E10', '11', '4', '15', 'CLOSED (E ∈ explored!)', '—'],
                    ['9', 'D5', '16', '2', '18', 'CLOSED (D ∈ explored)', '—'],
                    ['10', 'G8', '19', '0', '19', 'GOAL', '—'],
                  ],
                  highlightLastRow: true,
                },
                diagram: `A* (Graph-Search, without reopening)  [== means closed duplicate]
                        (S1: 0+17=17)
              /               |               \\
       (A2: 6+10=16)    (B3: 5+13=18)    (C4: 10+4=14)
             |           /          \\           |
      (E6: 12+4=16) (D9:12+2=14) E10:11+4=15  D5:16+2=18
             |          |            ==           ==
      (F7: 16+1=17)  F11:18+1=19
             |
      [G8: 19+0=19]`,
                result:
                  'Suboptimal path found: S → A → E → F → G | Cost: 19 (optimal is 18!) | Depth: 4 | Generated: 11 | Explored: 10 | Expanded: 7.',
              },
              {
                title: 'Why Optimality Fails Here (and Note on Node Reopening)',
                methodUsed: 'A* Graph-Search Optimality Theorem',
                unitRef: 'unit-3',
                explanation:
                  '**No**, standard Graph-Search A* (without reopening) **does NOT find the optimal solution** (`cost 19` instead of `18`), and optimality **cannot be guaranteed** merely from admissibility in Graph-Search without reopening. Because $h$ is **inconsistent** ($h(B) = 13 > c(B,E) + h(E) = 10$), `E` is first expanded along the suboptimal path `S → A → E` ($g=12, f=16$) before `B3` ($f=18$) is even expanded. When the strictly cheaper node `E10` ($g=11, f=15$) is later extracted at Step 8, it is discarded because `E` is already closed.\n\n**Modern 2026/2027 course note (Lesson 3, Slide 44):** To guarantee optimality in Graph-Search A*, either (1) the heuristic must be **consistent** (if no reopening is allowed), OR (2) A* must implement **node reopening** (`if node.PATH-COST < BestCost(node.STATE, explored)`), which reopens `E10` ($11 < 12$) and `F12` ($15 < 16$), finding the optimal path `S → B → E → F → G` (cost $18$, Gen $13$, Explored $11$, Expanded $9$).',
                result:
                  'Without reopening: consistency is required for Graph-Search A* optimality. With node reopening (Lesson 3 Slide 44): admissibility suffices and recovers S → B → E → F → G (cost 18).',
              },
            ],
            finalAnswer:
              'Standard Graph-Search A* (without reopening) finds the **suboptimal** path **S → A → E → F → G** with **cost 19** (depth 4), **11 generated**, **10 explored**, and **7 expanded** nodes. It does **not** guarantee optimality because $h$ is inconsistent (Graph-Search without reopening requires **consistency**, whereas only Tree-Search or Graph-Search **with node reopening** guarantees optimality under mere admissibility).',
          },
          {
            id: 'ps2021-s1-ex1-q5',
            label: '5',
            prompt: 'Is the given heuristic admissible and consistent? Justify your answer.',
            steps: [
              {
                title: 'Check Admissibility: h(n) ≤ h*(n) for Every State',
                methodUsed: 'Admissibility Definition',
                unitRef: 'unit-3',
                formula: '\\forall n,\\quad h(n) \\le h^*(n)',
                explanation:
                  'Compute the true optimal remaining cost $h^*(n)$ from every state to goal $G$ by backwards dynamic programming from $G$:',
                table: {
                  caption: 'Admissibility verification for every state in Figure 1',
                  headers: ['State n', 'Optimal Path to G', 'h*(n)', 'Given h(n)', 'h(n) ≤ h*(n)?'],
                  rows: [
                    ['G', 'G', '0', '0', 'Yes (0 ≤ 0)'],
                    ['F', 'F → G', '3', '1', 'Yes (1 ≤ 3)'],
                    ['E', 'E → F → G', '4 + 3 = 7', '4', 'Yes (4 ≤ 7)'],
                    ['D', 'D → F → G', '6 + 3 = 9', '2', 'Yes (2 ≤ 9)'],
                    ['A', 'A → E → F → G', '6 + 7 = 13', '10', 'Yes (10 ≤ 13)'],
                    ['B', 'B → E → F → G', 'min(6+7, 7+9) = 13', '13', 'Yes (13 ≤ 13)'],
                    ['C', 'C → D → F → G', '6 + 9 = 15', '4', 'Yes (4 ≤ 15)'],
                    ['S', 'S → B → E → F → G', 'min(6+13, 5+13, 10+15) = 18', '17', 'Yes (17 ≤ 18)'],
                  ],
                },
                result: 'The heuristic IS ADMISSIBLE: h(n) ≤ h*(n) holds for all 8 states.',
              },
              {
                title: 'Check Consistency (Monotonicity): h(u) ≤ c(u, v) + h(v)',
                methodUsed: 'Triangle Inequality Test',
                unitRef: 'unit-3',
                formula: '\\forall (u, v) \\in E,\\quad h(u) \\le c(u, v) + h(v)',
                explanation:
                  'Testing every directed edge shows **4 violations** of the triangle inequality (one counterexample already suffices to disprove consistency):',
                table: {
                  caption: 'Consistency verification across all 10 directed edges',
                  headers: ['Edge u → v', 'h(u)', 'c(u, v) + h(v)', 'Consistent?'],
                  rows: [
                    ['S → A', '17', '6 + 10 = 16', 'NO (17 > 16)'],
                    ['S → B', '17', '5 + 13 = 18', 'Yes (17 ≤ 18)'],
                    ['S → C', '17', '10 + 4 = 14', 'NO (17 > 14)'],
                    ['A → E', '10', '6 + 4 = 10', 'Yes (10 ≤ 10)'],
                    ['B → D', '13', '7 + 2 = 9', 'NO (13 > 9)'],
                    ['B → E', '13', '6 + 4 = 10', 'NO (13 > 10)'],
                    ['C → D', '4', '6 + 2 = 8', 'Yes (4 ≤ 8)'],
                    ['D → F', '2', '6 + 1 = 7', 'Yes (2 ≤ 7)'],
                    ['E → F', '4', '4 + 1 = 5', 'Yes (4 ≤ 5)'],
                    ['F → G', '1', '3 + 0 = 3', 'Yes (1 ≤ 3)'],
                  ],
                },
                result: 'The heuristic is NOT CONSISTENT (violates triangle inequality on S→A, S→C, B→D, and B→E).',
              },
            ],
            finalAnswer:
              'The heuristic is **admissible** ($h(n) \\le h^*(n)$ for every state) but **NOT consistent** (fails $h(u) \\le c(u, v) + h(v)$ on four edges, e.g., $S \\to A$: $17 > 6 + 10 = 16$, and $B \\to E$: $13 > 6 + 4 = 10$). This directly explains why Graph-Search A* without reopening returned a suboptimal path in subpart 4.',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // PS I — EXERCISE 2
      // -----------------------------------------------------------------------
      {
        id: 'ps2021-s1-ex2',
        number: 'Exercise 2',
        title: 'The fRog & Fly Problem (Formulation, State Parity Pitfall, BFS, GBFS & A*)',
        topics: [
          'Search Problem Formulation',
          'BFS Tree-Search vs Graph-Search',
          'Markov State-Space Representation',
          'Greedy Best-First Search (GBFS)',
          'Heuristic Design & A* Search',
        ],
        unitIds: ['unit-2', 'unit-3'],
        statement:
          'A frog (`R`) moves strictly forward along a numbered strip from position $1$ to catch a fly (`f`) at position $21$, avoiding lethal cells marked `X`. From any position, the frog can jump forward $1, 2, 3,$ or $4$ cells, subject to an alternation constraint: after an **odd** jump ($1$ or $3$), the next jump must be **even** ($2$ or $4$), and vice versa. In the initial state, all four actions $\\{1, 2, 3, 4\\}$ are eligible. Action application order is $\\{1, 2, 3, 4\\}$. Solve subparts 1–8.',
        figures: [
          {
            src: '/figures/exercises/ps2021_ps1_ex2_frog.png',
            caption: 'Figure 2: Specific instance of the fRog & fly environment (R at 1, f at 21, X at 3, 6, 7, 10, 13, 15, 16, 19, 22, 23).',
          },
        ],
        dataTables: [
          {
            caption: 'Safe and lethal (X) positions in Figure 2',
            headers: ['Category', 'Cell Numbers'],
            rows: [
              ['Start (R)', '1'],
              ['Goal (f)', '21'],
              ['Safe intermediate cells', '2, 4, 5, 8, 9, 11, 12, 14, 17, 18, 20, 24+'],
              ['Lethal cells (X — forbidden)', '3, 6, 7, 10, 13, 15, 16, 19, 22, 23'],
            ],
          },
        ],
        subQuestions: [
          {
            id: 'ps2021-s1-ex2-q1',
            label: '1',
            prompt: 'Define clearly the state space, set of states, initial state, actions, successor function, goal test, and path cost.',
            steps: [
              {
                title: 'Formal 6-Component Search Problem Formulation',
                methodUsed: 'Unit 2 Problem Formulation (Slide 24)',
                unitRef: 'unit-2',
                explanation:
                  'Notice that subparts 3 and 4 deliberately invite checking what happens if a naive state representation `s = pos` is used first. Below is the complete formal specification, highlighting both the **naive** state (`pos`) and the **Markov-complete** state `(pos, p)` needed for Graph-Search:\n\n' +
                  '1. **State space:** A state is an integer position $x \\in \\mathbb{Z}^+$ on the safe cells (naive formulation: $s = x$; complete Markov formulation needed in subpart 4: $s = (x, p)$ where $p \\in \\{\\text{None}, \\text{Odd}, \\text{Even}\\}$ records the parity of the last jump).\n' +
                  '2. **Initial state:** $s_0 = 1$ (or $(1, \\text{None})$ — frog at cell $1$, no previous jump).\n' +
                  '3. **Actions (`PossibleActions(s)`):** Subsets of $\\{+1, +2, +3, +4\\}$ in ascending order, restricted by both the alternation rule and obstacle avoidance ($x + j \\notin X_{\\text{death}}$):\n' +
                  '   - If no previous jump ($p = \\text{None}$): $j \\in \\{1, 2, 3, 4\\}$ such that $x + j \\notin X_{\\text{death}}$.\n' +
                  '   - If previous jump was odd ($p = \\text{Odd}$): $j \\in \\{2, 4\\}$ such that $x + j \\notin X_{\\text{death}}$.\n' +
                  '   - If previous jump was even ($p = \\text{Even}$): $j \\in \\{1, 3\\}$ such that $x + j \\notin X_{\\text{death}}$.\n' +
                  '4. **Successor function (`ApplyAction(s, j)`):** Moves the frog from $x$ to $x\' = x + j$ and updates parity $p\' = \\text{Odd}$ if $j \\in \\{1, 3\\}$, else $p\' = \\text{Even}$.\n' +
                  '5. **Goal test (`TestGoal(s)`):** True iff $x = x_f$ (for Figure 2, $x = 21$).\n' +
                  '6. **Path cost:** Unit cost per jump, $c(s, j) = 1$, so $g(n) = \\text{depth}(n)$ (total number of jumps taken).',
                result:
                  'Complete 6-component specification with unit step cost (minimizing number of jumps) and action order {1, 2, 3, 4}.',
              },
            ],
            finalAnswer:
              'States: position $x \\notin X_{\\text{death}}$ (and, for Markov completeness in Graph-Search, last-jump parity $p \\in \\{\\text{None}, \\text{O}, \\text{E}\\}$). Initial state: $(1, \\text{None})$. Actions: jump $+j \\in \\{1,2,3,4\\}$ obeying alternation and avoiding `X`. Goal test: $x = 21$. Path cost: $1$ per jump.',
          },
          {
            id: 'ps2021-s1-ex2-q2',
            label: '2',
            prompt: 'Apply Breadth-First Search (BFS) in trees using the instance in Figure 2.',
            steps: [
              {
                title: 'Execute BFS (Tree-Search) with Action Order {1, 2, 3, 4}',
                methodUsed: 'Breadth-First Search (Tree-Search)',
                unitRef: 'unit-2',
                explanation:
                  'In Tree-Search, we track each node\'s position and incoming jump parity `(pos, O/E)` to know its legal successors (`O` $\\to$ next jump in $\\{2, 4\\}$; `E` $\\to$ next jump in $\\{1, 3\\}$). Since BFS uses a FIFO queue and goal-tests at extraction, every node at depths $0..6$ is expanded and nodes at depth $7$ ahead of `21` in the queue (`17#20`, `17#21`) are also expanded before `(21, O)#22` is extracted.',
                table: {
                  caption: 'Complete BFS (Tree-Search) trace on Figure 2',
                  headers: ['Step', 'Extracted', 'Depth', 'Action', 'Generated Successors [jump]'],
                  rows: [
                    ['1', '(1,-)#1', '0', 'Expand', '(2,O)#2 [+1], (4,O)#3 [+3], (5,E)#4 [+4]  (+2→3X blocked)'],
                    ['2', '(2,O)#2', '1', 'Expand', '(4,E)#5 [+2]  (+4→6X)'],
                    ['3', '(4,O)#3', '1', 'Expand', '(8,E)#6 [+4]  (+2→6X)'],
                    ['4', '(5,E)#4', '1', 'Expand', '(8,O)#7 [+3]  (+1→6X)'],
                    ['5', '(4,E)#5', '2', 'Expand', '(5,O)#8 [+1]  (+3→7X)'],
                    ['6', '(8,E)#6', '2', 'Expand', '(9,O)#9 [+1], (11,O)#10 [+3]'],
                    ['7', '(8,O)#7', '2', 'Expand', '(12,E)#11 [+4]  (+2→10X)'],
                    ['8', '(5,O)#8', '3', 'Expand', '(9,E)#12 [+4]  (+2→7X)'],
                    ['9', '(9,O)#9', '3', 'Expand', '(11,E)#13 [+2]  (+4→13X)'],
                    ['10', '(11,O)#10', '3', 'Expand', '∅ (+2→13X, +4→15X)'],
                    ['11', '(12,E)#11', '3', 'Expand', '∅ (+1→13X, +3→15X)'],
                    ['12', '(9,E)#12', '4', 'Expand', '(12,O)#14 [+3]  (+1→10X)'],
                    ['13', '(11,E)#13', '4', 'Expand', '(12,O)#15 [+1], (14,O)#16 [+3]'],
                    ['14', '(12,O)#14', '5', 'Expand', '(14,E)#17 [+2]  (+4→16X)'],
                    ['15', '(12,O)#15', '5', 'Expand', '(14,E)#18 [+2]  (+4→16X)'],
                    ['16', '(14,O)#16', '5', 'Expand', '(18,E)#19 [+4]  (+2→16X)'],
                    ['17', '(14,E)#17', '6', 'Expand', '(17,O)#20 [+3]  (+1→15X)'],
                    ['18', '(14,E)#18', '6', 'Expand', '(17,O)#21 [+3]  (+1→15X)'],
                    ['19', '(18,E)#19', '6', 'Expand', '(21,O)#22 [+3]  (+1→19X)'],
                    ['20', '(17,O)#20', '7', 'Expand', '(21,E)#23 [+4]  (+2→19X)'],
                    ['21', '(17,O)#21', '7', 'Expand', '(21,E)#24 [+4]  (+2→19X)'],
                    ['22', '(21,O)#22', '7', 'GOAL', '—'],
                  ],
                  highlightLastRow: true,
                },
                result:
                  'Optimal path: 1 →(+3) 4 →(+4) 8 →(+1) 9 →(+2) 11 →(+3) 14 →(+4) 18 →(+3) 21 | Cost: 7 | Depth: 7 | Generated: 24 | Explored: 22 | Expanded: 21.',
              },
            ],
            finalAnswer:
              'BFS (Tree-Search) finds the optimal path **1 → 4 → 8 → 9 → 11 → 14 → 18 → 21** (jumps: `+3, +4, +1, +2, +3, +4, +3`) with **cost 7** (depth 7), **24 generated**, **22 explored**, and **21 expanded** nodes.',
          },
          {
            id: 'ps2021-s1-ex2-q3',
            label: '3',
            prompt: 'Apply Breadth-First Search in graphs using the instance in Figure 2 (with the naive position-only state representation).',
            steps: [
              {
                title: 'Execute BFS (Graph-Search) with Naive State = Position Only',
                methodUsed: 'Breadth-First Search (Graph-Search)',
                unitRef: 'unit-2',
                explanation:
                  'If the state is represented **only by the cell number** $s = x$ (ignoring jump parity), then `explored` stores cell numbers. Watch what happens as soon as cell `4`, cell `8`, and critically cell `11` are closed via the *wrong* parity:',
                table: {
                  caption: 'BFS (Graph-Search) trace with naive state s = pos',
                  headers: ['Step', 'Extracted', 'Depth', 'Last Jump', 'Action', 'Generated Successors'],
                  rows: [
                    ['1', '1#1', '0', '—', 'Expand (close 1)', '2#2 [+1], 4#3 [+3], 5#4 [+4]'],
                    ['2', '2#2', '1', 'O', 'Expand (close 2)', '4#5 [+2]'],
                    ['3', '4#3', '1', 'O', 'Expand (close 4)', '8#6 [+4]'],
                    ['4', '5#4', '1', 'E', 'Expand (close 5)', '8#7 [+3]'],
                    ['5', '4#5', '2', 'E', 'CLOSED (4 ∈ explored)', '—'],
                    ['6', '8#6', '2', 'E', 'Expand (close 8)', '9#8 [+1], 11#9 [+3]'],
                    ['7', '8#7', '2', 'O', 'CLOSED (8 ∈ explored)', '—'],
                    ['8', '9#8', '3', 'O', 'Expand (close 9)', '11#10 [+2]'],
                    ['9', '11#9', '3', 'O', 'Expand (close 11)', '∅ (even jumps +2→13X, +4→15X!)'],
                    ['10', '11#10', '4', 'E', 'CLOSED (11 ∈ explored!)', '— (frontier now EMPTY!)'],
                  ],
                  highlightLastRow: true,
                },
                diagram: `BFS (Graph-Search, Naive State = pos) — FAILURE!
            (1#1)
         /    |    \\
      (2#2) (4#3)  (5#4)
       |      |      |
      4#5   (8#6)   8#7
      ==    /   \\    ==
         (9#8) (11#9)  <-- dead end, closes 11!
          |
        11#10
         ==   <-- BLOCKED! Queue empty => FAILURE`,
                result: 'FAILURE (no solution found)! Generated: 10 | Explored: 10 | Expanded: 7.',
              },
            ],
            finalAnswer:
              'With the naive position-only state representation, BFS (Graph-Search) returns **FAILURE** (no solution found!) after **10 generated**, **10 explored**, and **7 expanded** nodes, because reaching cell `11` via an odd jump (`11#9`, a dead end) closes `11` and blocks the viable even-jump arrival `11#10`.',
          },
          {
            id: 'ps2021-s1-ex2-q4',
            label: '4',
            prompt:
              'Explain the cause of this strange failure, redefine the state representation to fix it, and re-run BFS in graphs with the new representation.',
            steps: [
              {
                title: 'Diagnose the State-Representation Flaw (Markov Property)',
                methodUsed: 'State-Space Modeling',
                unitRef: 'unit-2',
                explanation:
                  'Graph-Search assumes that two nodes representing the **same state** are completely equivalent with respect to future actions and transitions (the **Markov property**). Using only `pos` violates this assumption because the frog\'s legal actions at cell `x` depend on whether the previous jump was **odd** or **even**! At cell `11`, arriving with an odd jump (`11#9`) allows only $\\{+2, +4\\}$ (both lethal: `13X, 15X`), whereas arriving with an even jump (`11#10`) allows $\\{+1, +3\\}$ (`12, 14`, which lead to the goal).\n\n**Corrected representation:** Define every state as an ordered pair **$s = (x, p)$**, where $x$ is the current cell and $p \\in \\{\\text{None}, \\text{O}, \\text{E}\\}$ is the parity of the last jump (equivalently, the set of allowed next jumps). Now `(11, O)` and `(11, E)` are **distinct states**, so closing `(11, O)` does not block `(11, E)`.',
                result: 'Redefined state: s = (position, last_jump_parity) ∈ ℤ⁺ × {None, O, E}.',
              },
              {
                title: 'Re-run BFS (Graph-Search) with Corrected State s = (x, p)',
                methodUsed: 'Breadth-First Search (Graph-Search)',
                unitRef: 'unit-2',
                explanation:
                  'With $s = (x, p)$, only genuine duplicates (same cell AND same parity) are closed — specifically `(12, O)#15` is closed because `(12, O)#14` was already expanded at Step 14!',
                table: {
                  caption: 'BFS (Graph-Search) trace with corrected state s = (x, p)',
                  headers: ['Step', 'Extracted', 'Depth', 'Action', 'Generated Successors'],
                  rows: [
                    ['1', '(1,-)#1', '0', 'Expand', '(2,O)#2 [+1], (4,O)#3 [+3], (5,E)#4 [+4]'],
                    ['2', '(2,O)#2', '1', 'Expand', '(4,E)#5 [+2]'],
                    ['3', '(4,O)#3', '1', 'Expand', '(8,E)#6 [+4]'],
                    ['4', '(5,E)#4', '1', 'Expand', '(8,O)#7 [+3]'],
                    ['5', '(4,E)#5', '2', 'Expand', '(5,O)#8 [+1]'],
                    ['6', '(8,E)#6', '2', 'Expand', '(9,O)#9 [+1], (11,O)#10 [+3]'],
                    ['7', '(8,O)#7', '2', 'Expand', '(12,E)#11 [+4]'],
                    ['8', '(5,O)#8', '3', 'Expand', '(9,E)#12 [+4]'],
                    ['9', '(9,O)#9', '3', 'Expand', '(11,E)#13 [+2]'],
                    ['10', '(11,O)#10', '3', 'Expand', '∅'],
                    ['11', '(12,E)#11', '3', 'Expand', '∅'],
                    ['12', '(9,E)#12', '4', 'Expand', '(12,O)#14 [+3]'],
                    ['13', '(11,E)#13', '4', 'Expand', '(12,O)#15 [+1], (14,O)#16 [+3]'],
                    ['14', '(12,O)#14', '5', 'Expand', '(14,E)#17 [+2]'],
                    ['15', '(12,O)#15', '5', 'CLOSED ((12,O) ∈ explored)', '—'],
                    ['16', '(14,O)#16', '5', 'Expand', '(18,E)#18 [+4]'],
                    ['17', '(14,E)#17', '6', 'Expand', '(17,O)#19 [+3]'],
                    ['18', '(18,E)#18', '6', 'Expand', '(21,O)#20 [+3]'],
                    ['19', '(17,O)#19', '7', 'Expand', '(21,E)#21 [+4]'],
                    ['20', '(21,O)#20', '7', 'GOAL', '—'],
                  ],
                  highlightLastRow: true,
                },
                result:
                  'Path: 1 → 4 → 8 → 9 → 11 → 14 → 18 → 21 | Cost: 7 | Depth: 7 | Generated: 21 | Explored: 20 | Expanded: 18.',
              },
            ],
            finalAnswer:
              'The failure occurred because cell position alone is not Markovian (legal jumps depend on previous jump parity). Redefining the state as **`(pos, last_parity)`** restores completeness and optimality: BFS (Graph-Search) finds **1 → 4 → 8 → 9 → 11 → 14 → 18 → 21** (**cost 7**, depth 7) with **21 generated**, **20 explored**, and **18 expanded** nodes (closing duplicate `(12, O)#15`).',
          },
          {
            id: 'ps2021-s1-ex2-q5',
            label: '5',
            prompt:
              'If the only available information is the frog\'s current position $x$ and the fly\'s position $x_f$, provide a general heuristic valid for any instance.',
            steps: [
              {
                title: 'Define Remaining Distance Heuristic h₁(s)',
                methodUsed: 'Heuristic Design',
                unitRef: 'unit-3',
                formula: 'h_1(s) = \\begin{cases} x_f - x & \\text{if } x \\le x_f \\\\ +\\infty & \\text{if } x > x_f \\end{cases}',
                explanation:
                  'Knowing only the current position $x$ and target position $x_f$ (and that the frog moves strictly forward), the most direct general heuristic is the **remaining 1D distance** to the fly, $h_1(s) = x_f - x$ when $x \\le x_f$, and $+\\infty$ if $x > x_f$ (since overshooting the fly makes the goal unreachable). It satisfies $h_1(x_f) = 0$ and guides greedy search directly toward the fly.',
                result: 'General distance heuristic: h₁(s) = x_f − x (for x ≤ x_f), +∞ (for x > x_f).',
              },
            ],
            finalAnswer:
              'A general heuristic using only $(x, x_f)$ is the remaining distance $h_1(s) = x_f - x$ for $x \\le x_f$ (and $+\\infty$ for $x > x_f$ since the frog can only move forward). For Figure 2 ($x_f = 21$), $h_1(s) = 21 - x$.',
          },
          {
            id: 'ps2021-s1-ex2-q6',
            label: '6',
            prompt: 'Using your heuristic $h_1$, apply Greedy Best-First Search (GBFS) in trees on Figure 2.',
            steps: [
              {
                title: 'Execute Greedy Best-First Search (Tree-Search) with h₁(s) = 21 − x',
                methodUsed: 'Greedy Best-First Search (Tree-Search)',
                unitRef: 'unit-3',
                formula: 'f(n) = h_1(n) = 21 - x',
                explanation:
                  'GBFS orders `open` strictly by ascending $h_1(n)$ (ties broken by oldest node). It initially tries the largest jump `+4` to `(5, E)#4` ($h_1=16$), follows that branch to dead end `(12, E)#6`, then backtracks to `(4, O)#3` ($h_1=17$) and goes almost straight to the goal!',
                table: {
                  caption: 'Complete GBFS (Tree-Search, h₁ = 21 − x) trace',
                  headers: ['Step', 'Extracted', 'g', 'h₁', 'Action', 'Generated Successors'],
                  rows: [
                    ['1', '(1,-)#1', '0', '20', 'Expand', '(2,O)#2 (h=19), (4,O)#3 (h=17), (5,E)#4 (h=16)'],
                    ['2', '(5,E)#4', '1', '16', 'Expand', '(8,O)#5 (h=13)'],
                    ['3', '(8,O)#5', '2', '13', 'Expand', '(12,E)#6 (h=9)'],
                    ['4', '(12,E)#6', '3', '9', 'Expand', '∅ (dead end)'],
                    ['5', '(4,O)#3', '1', '17', 'Expand', '(8,E)#7 (h=13)'],
                    ['6', '(8,E)#7', '2', '13', 'Expand', '(9,O)#8 (h=12), (11,O)#9 (h=10)'],
                    ['7', '(11,O)#9', '3', '10', 'Expand', '∅ (dead end)'],
                    ['8', '(9,O)#8', '3', '12', 'Expand', '(11,E)#10 (h=10)'],
                    ['9', '(11,E)#10', '4', '10', 'Expand', '(12,O)#11 (h=9), (14,O)#12 (h=7)'],
                    ['10', '(14,O)#12', '5', '7', 'Expand', '(18,E)#13 (h=3)'],
                    ['11', '(18,E)#13', '6', '3', 'Expand', '(21,O)#14 (h=0)'],
                    ['12', '(21,O)#14', '7', '0', 'GOAL', '—'],
                  ],
                  highlightLastRow: true,
                },
                diagram: `GBFS (Tree-Search, h1 = 21 - x)
                  (1,-)#1 [h=20]
             /          |           \\
      (2,O)#2[19]  (4,O)#3[17]   (5,E)#4[16]
                        |             |
                   (8,E)#7[13]   (8,O)#5[13]
                   /         \\        |
            (9,O)#8[12] (11,O)#9[10] (12,E)#6[9] (dead)
                |         (dead)
           (11,E)#10[10]
           /           \\
     (12,O)#11[9]  (14,O)#12[7]
                        |
                   (18,E)#13[3]
                        |
                  [(21,O)#14 [0]]`,
                result:
                  'Path: 1 → 4 → 8 → 9 → 11 → 14 → 18 → 21 | Cost: 7 | Depth: 7 | Generated: 14 | Explored: 12 | Expanded: 11.',
              },
            ],
            finalAnswer:
              'GBFS (Tree-Search) with $h_1(s) = 21 - x$ finds **1 → 4 → 8 → 9 → 11 → 14 → 18 → 21** with **cost 7** (depth 7), **14 generated**, **12 explored**, and **11 expanded** nodes (far fewer than BFS\'s 24 generated, though GBFS does not guarantee optimality in general).',
          },
          {
            id: 'ps2021-s1-ex2-q7',
            label: '7',
            prompt:
              'Evaluate using $h_1$ in A* search. Is it reasonable for A*? Redefine the heuristic to make A* behave properly, and apply A* in trees on Figure 2.',
            steps: [
              {
                title: 'Why h₁(s) = x_f − x Is Unsuitable for A* & Admissible Refinement h₂',
                methodUsed: 'Relaxed-Problem Heuristic Design',
                unitRef: 'unit-3',
                formula: 'h_2(s) = \\begin{cases} \\left\\lceil \\dfrac{x_f - x}{4} \\right\\rceil & \\text{if } x \\le x_f \\\\ +\\infty & \\text{if } x > x_f \\end{cases}',
                explanation:
                  'Under unit step cost ($g(n) = \\text{number of jumps}$), $h_1(s) = x_f - x$ is **inadmissible** and mixes incompatible units (jumps + cells): since each jump covers up to $4$ cells, $h_1$ can overestimate $h^*(s)$ by up to $4\\times$ (e.g., at $x = 18$, $h_1 = 3 > h^* = 1$). Consequently, $h_1$ dominates $g$ in $f = g + h_1$, making A* act like Greedy Best-First Search and losing A*\'s **optimality guarantee**.\n\n**Refinement via problem relaxation:** Relax both obstacles (`X`) and the odd/even alternation rule so the frog can jump up to $4$ cells per step. The exact minimum number of jumps to cover distance $x_f - x$ is $h_2(s) = \\lceil (x_f - x)/4 \\rceil$ (and $+\\infty$ if $x > x_f$). It uses **only $(x, x_f)$**, matches the units of $g(n)$ (jumps), and is guaranteed admissible and consistent!\n\n*(Note: Relaxing only obstacles while keeping parity alternation yields an even tighter admissible & consistent heuristic $h_{\\text{alt}}(x, p)$ with max 2-step advance $4+3=7$, which solves Figure 2 in 16 generated / 14 explored / 13 expanded nodes; here we trace the general position-only $h_2(s) = \\lceil (21-x)/4 \\rceil$.)*',
                result: 'Refined admissible & consistent heuristic: h₂(s) = ⌈(x_f − x)/4⌉ (in jumps).',
              },
              {
                title: 'Execute A* (Tree-Search) with h₂(s) = ⌈(21 − x)/4⌉',
                methodUsed: 'A* Search (Tree-Search)',
                unitRef: 'unit-3',
                formula: 'f(n) = g(n) + \\left\\lceil \\frac{21 - x}{4} \\right\\rceil',
                explanation:
                  'Order `open` by ascending $f(n)$, breaking ties by **oldest node** (smallest generation number):',
                table: {
                  caption: 'Complete A* (Tree-Search, h₂ = ⌈(21−x)/4⌉) trace',
                  headers: ['Step', 'Extracted', 'g', 'h₂', 'f', 'Action', 'Generated Successors (g+h₂=f)'],
                  rows: [
                    ['1', '(1,-)#1', '0', '5', '5', 'Expand', '(2,O)#2 (1+5=6), (4,O)#3 (1+5=6), (5,E)#4 (1+4=5)'],
                    ['2', '(5,E)#4', '1', '4', '5', 'Expand', '(8,O)#5 (2+4=6)'],
                    ['3', '(2,O)#2', '1', '5', '6', 'Expand', '(4,E)#6 (2+5=7)'],
                    ['4', '(4,O)#3', '1', '5', '6', 'Expand', '(8,E)#7 (2+4=6)'],
                    ['5', '(8,O)#5', '2', '4', '6', 'Expand', '(12,E)#8 (3+3=6)'],
                    ['6', '(8,E)#7', '2', '4', '6', 'Expand', '(9,O)#9 (3+3=6), (11,O)#10 (3+3=6)'],
                    ['7', '(12,E)#8', '3', '3', '6', 'Expand', '∅'],
                    ['8', '(9,O)#9', '3', '3', '6', 'Expand', '(11,E)#11 (4+3=7)'],
                    ['9', '(11,O)#10', '3', '3', '6', 'Expand', '∅'],
                    ['10', '(4,E)#6', '2', '5', '7', 'Expand', '(5,O)#12 (3+4=7)'],
                    ['11', '(11,E)#11', '4', '3', '7', 'Expand', '(12,O)#13 (5+3=8), (14,O)#14 (5+2=7)'],
                    ['12', '(5,O)#12', '3', '4', '7', 'Expand', '(9,E)#15 (4+3=7)'],
                    ['13', '(14,O)#14', '5', '2', '7', 'Expand', '(18,E)#16 (6+1=7)'],
                    ['14', '(9,E)#15', '4', '3', '7', 'Expand', '(12,O)#17 (5+3=8)'],
                    ['15', '(18,E)#16', '6', '1', '7', 'Expand', '(21,O)#18 (7+0=7)'],
                    ['16', '(21,O)#18', '7', '0', '7', 'GOAL', '—'],
                  ],
                  highlightLastRow: true,
                },
                result:
                  'Optimal path: 1 → 4 → 8 → 9 → 11 → 14 → 18 → 21 | Cost: 7 | Depth: 7 | Generated: 18 | Explored: 16 | Expanded: 15.',
              },
            ],
            finalAnswer:
              '$h_1(s) = x_f - x$ is **inadmissible** for A* (overestimates jump count by up to $4\\times$, sacrificing optimality). Redefining $h_2(s) = \\lceil (x_f - x)/4 \\rceil$ (and $+\\infty$ for $x > x_f$) restores admissibility and consistency. A* (Tree-Search) with $h_2$ finds the guaranteed optimal path **1 → 4 → 8 → 9 → 11 → 14 → 18 → 21** (**cost 7**, depth 7) with **18 generated**, **16 explored**, and **15 expanded** nodes (compared to 24 generated in BFS).',
          },
          {
            id: 'ps2021-s1-ex2-q8',
            label: '8',
            prompt: 'Is the redefined heuristic function $h_2$ admissible and/or consistent? Justify your answer.',
            steps: [
              {
                title: 'Proof of Consistency (and Hence Admissibility) of h₂',
                methodUsed: 'Triangle Inequality & Relaxation Proof',
                unitRef: 'unit-3',
                formula: 'h_2(s) = \\left\\lceil \\frac{x_f - x}{4} \\right\\rceil \\le 1 + \\left\\lceil \\frac{x_f - (x + j)}{4} \\right\\rceil = c(s, j, s\') + h_2(s\')',
                explanation:
                  '**Consistency:** Let $s$ be any state at position $x \\le x_f$ and $s\'$ be any successor reached by a legal jump $j \\in \\{1, 2, 3, 4\\}$ of unit cost $c(s, j, s\') = 1$, landing at $x\' = x + j$.\n' +
                  '- Case 1 ($x\' > x_f$): Then $h_2(s\') = +\\infty$, so $h_2(s) \\le 1 + \\infty$ holds trivially.\n' +
                  '- Case 2 ($x\' \\le x_f$): Since $j \\le 4$, we have $x_f - x\' = (x_f - x) - j \\ge (x_f - x) - 4$. Taking ceilings (monotone non-decreasing):\n' +
                  '$$h_2(s\') = \\left\\lceil \\frac{x_f - x\'}{4} \\right\\rceil \\ge \\left\\lceil \\frac{(x_f - x) - 4}{4} \\right\\rceil = \\left\\lceil \\frac{x_f - x}{4} \\right\\rceil - 1 = h_2(s) - 1$$\n' +
                  'Rearranging gives $h_2(s) \\le 1 + h_2(s\') = c(s, j, s\') + h_2(s\')$ for **every** legal transition. Thus $h_2$ is **consistent**.\n\n' +
                  '**Admissibility:** Since $h_2(x_f) = \\lceil 0/4 \\rceil = 0$ and every consistent heuristic with $h(G) = 0$ is admissible (also directly: $h_2$ is the exact optimal solution cost of a relaxed problem without obstacles or alternation), $h_2$ is **admissible**.',
                result: 'h₂(s) = ⌈(x_f − x)/4⌉ is BOTH consistent and admissible.',
              },
            ],
            finalAnswer:
              '**Yes**, $h_2(s) = \\lceil (x_f - x)/4 \\rceil$ (with $+\\infty$ for $x > x_f$) is **both consistent and admissible**: any single jump advances at most $4$ cells, so $h_2$ drops by at most $1 = c(s, j, s\')$ per step ($h_2(s) \\le 1 + h_2(s\')$), and $h_2(G) = 0$ guarantees $h_2(s) \\le h^*(s)$ everywhere.',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // PROBLEM SET II (2020/2021): ADVERSARIAL SEARCH — MISÈRE NIM
  // ===========================================================================
  {
    id: 'ps2021-set2',
    kind: 'exercise',
    title: 'Problem Set II — Adversarial Search: NIM (2020/2021)',
    subtitle: 'Unit 4: Game Tree Formulation, Symmetry Reduction, Minimax & Alpha-Beta Pruning',
    year: '2020/2021',
    sourceFile: 'ProblemSetII-EN-2021.pdf (also in problemSetAll-SSII-EN-2021.pdf)',
    description:
      'Complete adversarial search analysis of Misère NIM starting from the 2-row configuration (3, 2) with MAX to move, applying symmetry reduction to canonical unordered rows and exact UCLM non-strict Alpha-Beta pruning (α ≥ β).',
    problems: [
      {
        id: 'ps2021-s2-ex1',
        number: 'Exercise 1',
        title: 'Misère NIM from Configuration (3, 2): Minimax & Alpha-Beta Pruning',
        topics: [
          'Adversarial Search',
          'Misère NIM',
          'Symmetry Reduction',
          'Minimax Algorithm',
          'Alpha-Beta Pruning (α ≥ β)',
        ],
        unitIds: ['unit-4'],
        statement:
          'In this Misère NIM game, matches are grouped into rows; on each turn a player removes any number of matches (at least $1$) from a single row. The player forced to take (keep) the last match **loses** ($-1$), so the player who leaves the final match on the board **wins** ($+1$). Starting from the shown configuration of **3 matches in one row and 2 matches in another row** — denoted `(3, 2)` — with **MAX** to move, solve parts 1 and 2 using symmetry reduction as recommended in the problem statement.',
        figures: [
          {
            src: '/figures/exercises/ps2021_ps2_ex1_nim.png',
            caption: 'Initial NIM configuration for Exercise 1: two rows containing 3 and 2 matches, i.e., state (3, 2).',
          },
          {
            src: '/figures/exercises/ps2021_ps2_ex1_ttt_symmetry.png',
            caption: 'Reference illustration from Problem Set II showing state-equivalence symmetry reduction (independent of Alpha-Beta pruning).',
          },
        ],
        subQuestions: [
          {
            id: 'ps2021-s2-ex1-q1',
            label: '1',
            prompt:
              'Develop the game tree for the Minimax algorithm from `(3, 2)` with MAX to move. Show the Minimax values for all nodes and clearly indicate the optimal action returned for MAX.',
            steps: [
              {
                title: 'Symmetry Reduction & Terminal Rule',
                methodUsed: 'Canonical State Equivalence',
                unitRef: 'unit-4',
                formula: '\\text{Minimax}(s) = \\begin{cases} \\text{Utility}(s) & \\text{if Terminal}(s) \\\\ \\max_{a} \\text{Minimax}(\\text{Result}(s,a)) & \\text{if Player}(s)=\\text{MAX} \\\\ \\min_{a} \\text{Minimax}(\\text{Result}(s,a)) & \\text{if Player}(s)=\\text{MIN} \\end{cases}',
                explanation:
                  'Because row order does not affect NIM rules, we represent every non-empty state canonically as a descending tuple of positive row sizes — e.g., `(1, 2)` $\\equiv$ `(2, 1)` and `(0, 2)` $\\equiv$ `(2)`. Thus from `(2, 2)`, removing $1$ from row 1 or row 2 produces the same state `(2, 1)`, and removing $2$ from either row produces `(2)` (halving branching at symmetric states!).\n\n' +
                  '**Terminal utility (from MAX\'s perspective):**\n' +
                  '- State `(1)` (1 match remaining): the player to move is **forced** to take the last match and loses! Therefore `Utility((1), MIN\'s turn) = +1` (MAX left the last match and wins) and `Utility((1), MAX\'s turn) = -1` (MIN left the last match and MAX loses).\n' +
                  '- State `()` (0 matches remaining): the player who just took the last match lost! Therefore `Utility((), MAX\'s turn) = +1` (MIN took the last match) and `Utility((), MIN\'s turn) = -1` (MAX took the last match).\n' +
                  '*(Note: Expanding the single forced move `(1) → ()` adds 17 trivial leaf edges without changing a single Minimax value or Alpha-Beta cutoff; stopping at `(1)` directly matches the statement\'s rule "leaving the final match wins +1" and gives a compact 45-node tree.)*',
                result: 'Canonical states eliminate duplicate symmetric subtrees (e.g., (2,2) has 2 distinct moves instead of 4).',
              },
              {
                title: 'Full Symmetry-Reduced Minimax Game Tree (45 Nodes)',
                methodUsed: 'Minimax Algorithm',
                unitRef: 'unit-4',
                explanation:
                  'Ordering actions deterministically from largest row to smallest row, removing $1, 2, \\dots$ matches, we back up Minimax values bottom-up across all 45 nodes:',
                diagram: `MINIMAX GAME TREE — Misère NIM from (3, 2)  [45 nodes total]
(3,2) [MAX] = +1   ◄── OPTIMAL ACTION: remove 1 from row of 3 → (2,2)
├── (-1 from 3) (2,2) [MIN] = +1
│   ├── (-1) (2,1) [MAX] = +1
│   │   ├── (-1 from 2) (1,1) [MIN] = -1
│   │   │   └── (-1) (1) [MAX] = -1  (TERM)
│   │   ├── (-2 from 2) (1) [MIN] = +1  (TERM)
│   │   └── (-1 from 1) (2) [MIN] = -1
│   │       ├── (-1) (1) [MAX] = -1  (TERM)
│   │       └── (-2) ()  [MAX] = +1  (TERM)
│   └── (-2) (2) [MAX] = +1
│       ├── (-1) (1) [MIN] = +1  (TERM)
│       └── (-2) ()  [MIN] = -1  (TERM)
├── (-2 from 3) (2,1) [MIN] = -1
│   ├── (-1 from 2) (1,1) [MAX] = +1
│   │   └── (-1) (1) [MIN] = +1  (TERM)
│   ├── (-2 from 2) (1) [MAX] = -1  (TERM)
│   └── (-1 from 1) (2) [MAX] = +1
│       ├── (-1) (1) [MIN] = +1  (TERM)
│       └── (-2) ()  [MIN] = -1  (TERM)
├── (-3 from 3) (2) [MIN] = -1
│   ├── (-1) (1) [MAX] = -1  (TERM)
│   └── (-2) ()  [MAX] = +1  (TERM)
├── (-1 from 2) (3,1) [MIN] = -1
│   ├── (-1 from 3) (2,1) [MAX] = +1
│   │   ├── (-1 from 2) (1,1) [MIN] = -1 ──► (1) [MAX] = -1
│   │   ├── (-2 from 2) (1)   [MIN] = +1
│   │   └── (-1 from 1) (2)   [MIN] = -1 ──► (1)[MAX]=-1, ()[MAX]=+1
│   ├── (-2 from 3) (1,1) [MAX] = +1 ──► (1) [MIN] = +1
│   ├── (-3 from 3) (1)   [MAX] = -1
│   └── (-1 from 1) (3)   [MAX] = +1
│       ├── (-1) (2) [MIN] = -1 ──► (1)[MAX]=-1, ()[MAX]=+1
│       ├── (-2) (1) [MIN] = +1
│       └── (-3) ()  [MIN] = -1
└── (-2 from 2) (3) [MIN] = -1
    ├── (-1) (2) [MAX] = +1 ──► (1)[MIN]=+1, ()[MIN]=-1
    ├── (-2) (1) [MAX] = -1
    └── (-3) ()  [MAX] = +1`,
                table: {
                  caption: 'Summary of MAX\'s 5 legal opening moves from (3, 2)',
                  headers: ['Opening Move by MAX', 'Resulting State', 'MIN\'s Best Response', 'Minimax Value'],
                  rows: [
                    ['Remove 1 from row of 3', '(2, 2)', 'None saves MIN: (2,1)→(1) or (2)→(1)', '+1 (WIN — OPTIMAL)'],
                    ['Remove 2 from row of 3', '(2, 1)', 'Remove 2 from row of 2 → (1)', '−1 (LOSS)'],
                    ['Remove 3 from row of 3', '(2)', 'Remove 1 → (1)', '−1 (LOSS)'],
                    ['Remove 1 from row of 2', '(3, 1)', 'Remove 3 from row of 3 → (1)', '−1 (LOSS)'],
                    ['Remove 2 from row of 2', '(3)', 'Remove 2 → (1)', '−1 (LOSS)'],
                  ],
                  highlightLastRow: false,
                },
                result:
                  'Root Minimax value = +1. Unique optimal move for MAX: remove 1 match from the row of 3 to leave (2, 2).',
              },
            ],
            finalAnswer:
              'The root Minimax value of `(3, 2)` is **`+1`** (forced win for MAX). The **unique optimal action** returned for MAX is to **remove 1 match from the row of 3**, reaching **`(2, 2)`** (every other opening move allows MIN to immediately leave `(1)` and win with `-1`).',
          },
          {
            id: 'ps2021-s2-ex1-q2',
            label: '2',
            prompt:
              'Repeat the process using Alpha-Beta pruning. Clearly show all branches/subtrees that do not need to be evaluated.',
            steps: [
              {
                title: 'Execute Alpha-Beta Pruning (Exact UCLM Condition α ≥ β)',
                methodUsed: 'Alpha-Beta Pruning (Unit 4, Slide 33)',
                unitRef: 'unit-4',
                formula: '\\text{MAX: } \\alpha \\leftarrow \\max(\\alpha, v);\\; \\text{if } \\alpha \\ge \\beta \\text{ prune} \\qquad \\text{MIN: } \\beta \\leftarrow \\min(\\beta, v);\\; \\text{if } \\alpha \\ge \\beta \\text{ prune}',
                explanation:
                  'Starting with $(\\alpha, \\beta) = (-\\infty, +\\infty)$ at root `(3, 2)`, notice how the **non-strict pruning rule** $\\alpha \\ge \\beta$ (Unit 4, Slide 33) triggers massive pruning across the entire right side of the tree once the first branch `(2, 2)` returns $+1$ and raises the root\'s $\\alpha$ to $+1$!',
                diagram: `ALPHA-BETA PRUNING TRACE  [Visited: 26 / 45 nodes | 19 nodes saved!]
(3,2) [MAX] (-∞, +∞) ──► returns +1 (α=+1)
├── (2,2) [MIN] (-∞, +∞) ──► returns +1 (β=+1)
│   ├── (2,1) [MAX] (-∞, +∞) ──► returns +1 (α=+1)
│   │   ├── (1,1) [MIN] (-∞,+∞) → (1)[MAX]=-1 → returns -1 (MAX α=-1)
│   │   ├── (1)   [MIN] (-1,+∞) → TERM +1 (MAX α=+1)
│   │   └── (2)   [MIN] (+1,+∞)
│   │       ├── (1)[MAX]=-1 → MIN β=-1; α(+1) ≥ β(-1) ⇒ PRUNE [()]
│   │       └── ✂ () [MAX] PRUNED
│   └── (2) [MAX] (-∞, +1)
│       ├── (1)[MIN]=+1 → MAX α=+1; α(+1) ≥ β(+1) ⇒ PRUNE [()]
│       └── ✂ () [MIN] PRUNED
│   [Root (3,2) updates α = max(-∞, +1) = +1]
├── (2,1) [MIN] (+1, +∞)
│   ├── (1,1) [MAX] (+1,+∞) → (1)[MIN]=+1 → returns +1
│   │   MIN updates β=+1; α(+1) ≥ β(+1) ⇒ PRUNE [(1), (2)]
│   ├── ✂ (1) [MAX] PRUNED
│   └── ✂ (2) [MAX] (3-node subtree) PRUNED
├── (2) [MIN] (+1, +∞)
│   ├── (1)[MAX]=-1 → MIN β=-1; α(+1) ≥ β(-1) ⇒ PRUNE [()]
│   └── ✂ () [MAX] PRUNED
├── (3,1) [MIN] (+1, +∞)
│   ├── (2,1) [MAX] (+1,+∞)
│   │   ├── (1,1)[MIN] → (1)[MAX]=-1 → returns -1
│   │   ├── (1)[MIN] → +1
│   │   └── (2)[MIN] (+1,+∞) → (1)[MAX]=-1 → β=-1; α≥β ⇒ PRUNE [()]
│   │   returns +1 → MIN (3,1) sets β=+1; α(+1) ≥ β(+1) ⇒ PRUNE [(1,1),(1),(3)]
│   ├── ✂ (1,1) [MAX] (2-node subtree) PRUNED
│   ├── ✂ (1)   [MAX] PRUNED
│   └── ✂ (3)   [MAX] (7-node subtree!) PRUNED
└── (3) [MIN] (+1, +∞)
    ├── (2)[MAX] (+1,+∞) → (1)[MIN]=+1, ()[MIN]=-1 → returns +1
    │   MIN (3) sets β=+1; α(+1) ≥ β(+1) ⇒ PRUNE [(1), ()]
    ├── ✂ (1) [MAX] PRUNED
    └── ✂ ()  [MAX] PRUNED`,
                table: {
                  caption: 'All 7 Alpha-Beta cutoff events (11 pruned child branches, 19 nodes eliminated)',
                  headers: ['#', 'Node Where Cutoff Occurs', 'Role', 'Bounds at Cutoff', 'Pruned Sibling Branches'],
                  rows: [
                    ['1', '(2) under (2,2)→(2,1)', 'MIN', 'α = +1 ≥ β = −1', '()'],
                    ['2', '(2) under (2,2)', 'MAX', 'α = +1 ≥ β = +1', '()'],
                    ['3', '(2,1) under root', 'MIN', 'α = +1 ≥ β = +1', '(1), (2) [4 nodes]'],
                    ['4', '(2) under root', 'MIN', 'α = +1 ≥ β = −1', '()'],
                    ['5', '(2) under (3,1)→(2,1)', 'MIN', 'α = +1 ≥ β = −1', '()'],
                    ['6', '(3,1) under root', 'MIN', 'α = +1 ≥ β = +1', '(1,1), (1), (3) [10 nodes]'],
                    ['7', '(3) under root', 'MIN', 'α = +1 ≥ β = +1', '(1), () [2 nodes]'],
                  ],
                },
                result:
                  'Alpha-Beta returns the exact same decision (+1, move (3,2) → (2,2)) while visiting only 26 of 45 nodes (42.2% reduction!).',
              },
            ],
            finalAnswer:
              'Alpha-Beta pruning returns the exact same optimal move **`(3, 2) → (2, 2)`** (value **`+1`**), reducing visited nodes from **45 to 26** (eliminating **19 nodes** across **7 cutoffs / 11 pruned branches**). Once the first branch `(2, 2)` raises the root\'s $\\alpha$ to $+1$, every remaining child MIN node prunes immediately after its first child yields $\\beta \\le +1$ (by the course\'s non-strict cutoff $\\alpha \\ge \\beta$).',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // PROBLEM SET III (2020/2021): MDPs & REINFORCEMENT LEARNING
  // ===========================================================================
  {
    id: 'ps2021-set3',
    kind: 'exercise',
    title: 'Problem Set III — MDPs & Reinforcement Learning (2020/2021)',
    subtitle: 'Unit 5: Value Iteration, Policy Iteration (Limited Evaluation) & Q-Learning',
    year: '2020/2021',
    sourceFile: 'ProblemSetIII-EN-2021.pdf (also in problemSetAll-SSII-EN-2021.pdf)',
    description:
      'Complete trace of a 3×3 maze MDP with deterministic top row and stochastic middle/bottom rows (γ = 1.0, R(s) = −0.1, R(SF) = +1.0, α = 0.5), solved via 5 iterations of Value Iteration, 5 iterations of Policy Iteration (3 evaluation sweeps), and 5 episodes of deterministic Q-Learning.',
    problems: [
      {
        id: 'ps2021-s3-ex1',
        number: 'Exercise 1',
        title: '3×3 Maze MDP: State Diagram, Value Iteration, Policy Iteration & Q-Learning',
        topics: [
          'Markov Decision Processes (MDPs)',
          'Value Iteration',
          'Policy Iteration',
          'Q-Learning (Model-Free RL)',
          'Expected Utility & Convergence',
        ],
        unitIds: ['unit-5'],
        statement:
          'Consider the $3 \\times 3$ maze in Figure 1 (the central black cell cannot be occupied). White cells (`S0, S1, S2`) are deterministic (probability $1.0$); colored cells (`S3, S4, S5, S7`) have the stochastic transition probabilities shown inside each cell. `S1` (car) is the initial state and `SF` is the terminal goal state. Step reward is $R(s) = -0.1$ for every non-terminal state and terminal reward is $R(S_F) = +1.0$. Using $\\alpha = 0.5$ (for Q-Learning only) and $\\gamma = 1.0$, solve parts (a)–(e).\n\n*Figure erratum note:* Inside cell `S7`, the third line under action $\\uparrow$ is printed as `T(S4, ↑, SF) = 0.1` in the original PDF; this is a typographical error for **`T(S7, ↑, SF) = 0.1`** (since `S7` is adjacent to `S4` and `SF`, and $0.8 + 0.1 + 0.1 = 1.0$).',
        figures: [
          {
            src: '/figures/exercises/ps2021_ps3_ex1_maze.png',
            caption: 'Figure 1: 3×3 Maze environment with deterministic (white) and stochastic (colored) states, initial state S1, and goal SF.',
          },
        ],
        dataTables: [
          {
            caption: 'Complete MDP transition model T(s, a, s\') and rewards (γ = 1.0)',
            headers: ['State', 'Type', 'R(s)', 'Action a', 'Transition Distribution T(s, a, s\')'],
            rows: [
              ['S0', 'Deterministic', '−0.1', '→ / ↓', 'T(S0, →, S1) = 1.0  |  T(S0, ↓, S3) = 1.0'],
              ['S1 (start)', 'Deterministic', '−0.1', '← / →', 'T(S1, ←, S0) = 1.0  |  T(S1, →, S2) = 1.0'],
              ['S2', 'Deterministic', '−0.1', '← / ↓', 'T(S2, ←, S1) = 1.0  |  T(S2, ↓, S4) = 1.0'],
              ['S3', 'Stochastic', '−0.1', '↑ / ↓', '↑: S0(0.8), S3(0.1), S5(0.1)  |  ↓: S5(0.8), S3(0.1), S0(0.1)'],
              ['S4', 'Stochastic', '−0.1', '↑ / ↓', '↑: S2(0.5), S4(0.4), S7(0.1)  |  ↓: S7(0.5), S4(0.4), S2(0.1)'],
              ['S5', 'Stochastic', '−0.1', '↑ / →', '↑: S3(0.9), S5(0.05), SF(0.05)  |  →: SF(0.9), S5(0.05), S3(0.05)'],
              ['S7', 'Stochastic', '−0.1', '↑ / ←', '↑: S4(0.8), S7(0.1), SF(0.1)  |  ←: SF(0.8), S7(0.1), S4(0.1)'],
              ['SF (goal)', 'Terminal', '+1.0', '—', 'Terminal state: U(SF) = R(SF) = 1.0 (fixed)'],
            ],
          },
        ],
        subQuestions: [
          {
            id: 'ps2021-s3-ex1-qa',
            label: '(a)',
            prompt: 'Get and draw the state diagram and the corresponding transitions for the given maze.',
            steps: [
              {
                title: 'Construct the MDP State-Transition Diagram',
                methodUsed: 'MDP Formalization (Unit 5)',
                unitRef: 'unit-5',
                explanation:
                  'The MDP has $7$ non-terminal states $S = \\{S_0, S_1, S_2, S_3, S_4, S_5, S_7\\}$ (with $R(s) = -0.1$), $1$ terminal state $F = \\{S_F\\}$ (with $R(S_F) = +1.0$), and two legal actions per non-terminal state. The diagram below shows the ring topology around the central obstacle with every action and transition probability:',
                diagram: `           → (1.0)              → (1.0)
    ┌───────►────────┐   ┌───────►────────┐
  [ S0 ]           [ S1* ]              [ S2 ]
    └───────◄────────┘   └───────◄────────┘
     │  ▲   ← (1.0)            ← (1.0)   │  ▲
   ↓ │  │ ↑:0.8, ↓:0.1         ↑:0.5, ↓:0.1 │  │ ↓ (1.0)
(1.0)│  │                                   │  │
     ▼  │         [ OBSTACLE ]              │  ▼
  [ S3 ] ↺ (↑:0.1, ↓:0.1)    (↑:0.4, ↓:0.4) ↻ [ S4 ]
     │  ▲                                   │  ▲
↓:0.8│  │ ↑:0.9, →:0.05       ↑:0.8, ←:0.1 │  │ ↓:0.5
↑:0.1│  │                                   │  │ ↑:0.1
     ▼  │                                   │  ▼
  [ S5 ] ↺ (0.05) ───► [[ SF (+1.0) ]] ◄─── ↻ (0.1) [ S7 ]
          →:0.9, ↑:0.05               ←:0.8, ↑:0.1

  Legend: S1* = initial state, [[SF]] = terminal goal (U=1.0),
          ↺/↻ = self-loop transitions; R(s) = -0.1 for all s ∈ S.`,
                result: 'Complete 8-state MDP transition graph with verified probability sums (= 1.0) for all 14 state-action pairs.',
              },
            ],
            finalAnswer:
              'The MDP consists of $7$ non-terminal states $\\{S_0, S_1, S_2, S_3, S_4, S_5, S_7\\}$ arranged in a loop around the obstacle leading to terminal goal $S_F$, with deterministic moves on the top row and stochastic transitions (including self-loops and reverse slips) on the middle and bottom rows as summarized in the transition table and diagram above.',
          },
          {
            id: 'ps2021-s3-ex1-qb',
            label: '(b)',
            prompt: 'Execute 5 complete iterations of Value Iteration and obtain the policy associated with every state from the final values.',
            steps: [
              {
                title: 'Apply Synchronous Bellman Optimality Updates (Iterations 1 to 5)',
                methodUsed: 'Value Iteration (Unit 5, Slide 28)',
                unitRef: 'unit-5',
                formula: 'U_{i+1}(s) = R(s) + \\gamma \\max_{a \\in A(s)} \\sum_{s\'} T(s, a, s\')\\, U_i(s\') = -0.1 + \\max_{a} \\sum_{s\'} T(s, a, s\')\\, U_i(s\')',
                explanation:
                  'Following exact UCLM conventions (Unit 5, Slide 28), initialize $U_0(s) = 0$ for all $s \\in S$ and $U_0(S_F) = R(S_F) = 1.0$ (never updated). Each sweep computes $U_{i+1}$ synchronously from $U_i$:',
                calculation:
                  '**Iteration 1** (only $S_5, S_7$ can reach $S_F$ in 1 step):\n' +
                  '- $U_1(S_0)=U_1(S_1)=U_1(S_2)=U_1(S_3)=U_1(S_4) = -0.1 + 0 = -0.1$\n' +
                  '- $U_1(S_5) = -0.1 + \\max(0.05\\cdot 1,\\; 0.9\\cdot 1) = -0.1 + 0.9 = 0.8$\n' +
                  '- $U_1(S_7) = -0.1 + \\max(0.1\\cdot 1,\\; 0.8\\cdot 1) = -0.1 + 0.8 = 0.7$\n\n' +
                  '**Iteration 2:**\n' +
                  '- $U_2(S_0)=U_2(S_1)=U_2(S_2) = -0.1 + (-0.1) = -0.2$\n' +
                  '- $U_2(S_3) = -0.1 + \\max(\\uparrow:\\,0.8(-0.1)+0.1(-0.1)+0.1(0.8)=-0.01,\\; \\downarrow:\\,0.8(0.8)+0.1(-0.1)+0.1(-0.1)=0.62) = 0.52$\n' +
                  '- $U_2(S_4) = -0.1 + \\max(\\uparrow:\\,0.5(-0.1)+0.4(-0.1)+0.1(0.7)=-0.02,\\; \\downarrow:\\,0.5(0.7)+0.4(-0.1)+0.1(-0.1)=0.30) = 0.20$\n' +
                  '- $U_2(S_5) = -0.1 + (0.9(1) + 0.05(0.8) + 0.05(-0.1)) = 0.835$\n' +
                  '- $U_2(S_7) = -0.1 + (0.8(1) + 0.1(0.7) + 0.1(-0.1)) = 0.76$\n\n' +
                  '**Iteration 3:**\n' +
                  '- $U_3(S_0) = -0.1 + \\max(-0.2, 0.52) = 0.42$; $U_3(S_1) = -0.1 + (-0.2) = -0.3$; $U_3(S_2) = -0.1 + \\max(-0.2, 0.20) = 0.10$\n' +
                  '- $U_3(S_3) = -0.1 + (0.8(0.835) + 0.1(0.52) + 0.1(-0.2)) = 0.60$\n' +
                  '- $U_3(S_4) = -0.1 + (0.5(0.76) + 0.4(0.20) + 0.1(-0.2)) = 0.34$\n' +
                  '- $U_3(S_5) = -0.1 + (0.9(1) + 0.05(0.835) + 0.05(0.52)) = 0.86775$\n' +
                  '- $U_3(S_7) = -0.1 + (0.8(1) + 0.1(0.76) + 0.1(0.20)) = 0.796$\n\n' +
                  '**Iteration 4:**\n' +
                  '- $U_4(S_0) = -0.1 + 0.60 = 0.50$; $U_4(S_1) = -0.1 + \\max(0.42, 0.10) = 0.32$; $U_4(S_2) = -0.1 + 0.34 = 0.24$\n' +
                  '- $U_4(S_3) = -0.1 + (0.8(0.86775) + 0.1(0.60) + 0.1(0.42)) = 0.6962$\n' +
                  '- $U_4(S_4) = -0.1 + (0.5(0.796) + 0.4(0.34) + 0.1(0.10)) = 0.444$\n' +
                  '- $U_4(S_5) = -0.1 + (0.9(1) + 0.05(0.86775) + 0.05(0.60)) = 0.8733875$\n' +
                  '- $U_4(S_7) = -0.1 + (0.8(1) + 0.1(0.796) + 0.1(0.34)) = 0.8136$\n\n' +
                  '**Iteration 5:**\n' +
                  '- $U_5(S_0) = -0.1 + 0.6962 = 0.5962$; $U_5(S_1) = -0.1 + \\max(0.50, 0.24) = 0.40$; $U_5(S_2) = -0.1 + 0.444 = 0.344$\n' +
                  '- $U_5(S_3) = -0.1 + (0.8(0.8733875) + 0.1(0.6962) + 0.1(0.50)) = 0.71833$\n' +
                  '- $U_5(S_4) = -0.1 + (0.5(0.8136) + 0.4(0.444) + 0.1(0.24)) = 0.5084$\n' +
                  '- $U_5(S_5) = -0.1 + (0.9(1) + 0.05(0.8733875) + 0.05(0.6962)) = 0.878479375$\n' +
                  '- $U_5(S_7) = -0.1 + (0.8(1) + 0.1(0.8136) + 0.1(0.444)) = 0.82576$',
                table: {
                  caption: 'Value Iteration utility table (Iterations 0 to 5, SF = 1.0 fixed)',
                  headers: ['Iter', 'U(S0)', 'U(S1)', 'U(S2)', 'U(S3)', 'U(S4)', 'U(S5)', 'U(S7)', 'U(SF)'],
                  rows: [
                    ['0', '0.0000', '0.0000', '0.0000', '0.0000', '0.0000', '0.0000', '0.0000', '1.0'],
                    ['1', '−0.1000', '−0.1000', '−0.1000', '−0.1000', '−0.1000', '0.8000', '0.7000', '1.0'],
                    ['2', '−0.2000', '−0.2000', '−0.2000', '0.5200', '0.2000', '0.8350', '0.7600', '1.0'],
                    ['3', '0.4200', '−0.3000', '0.1000', '0.6000', '0.3400', '0.8678', '0.7960', '1.0'],
                    ['4', '0.5000', '0.3200', '0.2400', '0.6962', '0.4440', '0.8734', '0.8136', '1.0'],
                    ['5', '0.5962', '0.4000', '0.3440', '0.7183', '0.5084', '0.8785', '0.8258', '1.0'],
                  ],
                  highlightLastRow: true,
                },
                result: 'After 5 sweeps, U₅ = (0.5962, 0.4000, 0.3440, 0.71833, 0.5084, 0.878479, 0.82576).',
              },
              {
                title: 'Extract Policy π₅ from U₅',
                methodUsed: 'Greedy Policy Extraction',
                unitRef: 'unit-5',
                formula: '\\pi_5(s) = \\arg\\max_{a \\in A(s)} \\left[ R(s) + \\gamma \\sum_{s\'} T(s, a, s\')\\, U_5(s\') \\right]',
                explanation:
                  'Evaluating both legal actions in every non-terminal state using $U_5$ gives a clear strict winner in every cell (zero ties):',
                table: {
                  caption: 'Policy extraction from U₅ (all action values strictly separated)',
                  headers: ['State', 'Action 1 Value', 'Action 2 Value', 'Extracted Policy π₅(s)'],
                  rows: [
                    ['S0', '→: 0.3000', '↓: 0.6183', '↓'],
                    ['S1', '←: 0.4962', '→: 0.2440', '←'],
                    ['S2', '←: 0.3000', '↓: 0.4084', '↓'],
                    ['S3', '↑: 0.5366', '↓: 0.7342', '↓'],
                    ['S4', '↑: 0.3579', '↓: 0.5506', '↓'],
                    ['S5', '↑: 0.6404', '→: 0.8798', '→'],
                    ['S7', '↑: 0.4893', '←: 0.8334', '←'],
                  ],
                },
                result: 'Extracted policy π₅ = {S0:↓, S1:←, S2:↓, S3:↓, S4:↓, S5:→, S7:←} (already identical to the true optimal policy π*!).',
              },
            ],
            finalAnswer:
              'After 5 Value Iteration sweeps, $U_5 = (S_0: 0.5962,\\; S_1: 0.4000,\\; S_2: 0.3440,\\; S_3: 0.71833,\\; S_4: 0.5084,\\; S_5: 0.878479,\\; S_7: 0.82576)$ and the extracted policy is **`S0:↓, S1:←, S2:↓, S3:↓, S4:↓, S5:→, S7:←`** (directing the car down the safer left corridor from `S1`).',
          },
          {
            id: 'ps2021-s3-ex1-qc',
            label: '(c)',
            prompt:
              'Execute 5 complete iterations of Policy Iteration starting from $\\pi_0 = \\{S_0:\\rightarrow, S_1:\\rightarrow, S_2:\\leftarrow, S_3:\\uparrow, S_4:\\uparrow, S_5:\\uparrow, S_7:\\uparrow\\}$, limiting Policy Evaluation to 3 iterations. Obtain the final policy.',
            steps: [
              {
                title: 'Execute 5 Outer Iterations of Policy Iteration (3-Sweep Policy Evaluation)',
                methodUsed: 'Policy Iteration (Unit 5, Slides 33–36)',
                unitRef: 'unit-5',
                formula: 'U^{(e+1)}(s) = R(s) + \\gamma \\sum_{s\'} T(s, \\pi_k(s), s\')\\, U^{(e)}(s\') \\quad (e = 0, 1, 2)',
                explanation:
                  'Following the exact Lesson 5 Slide 33 `Policy-Evaluation` pseudocode, each call initializes $U^{(0)}(s) = 0$ for $s \\in S$ and $U^{(0)}(S_F) = 1.0$, then performs $3$ synchronous sweeps under $\\pi_k$, followed by greedy policy improvement (keeping the current action on exact ties).\n\n' +
                  '- **Outer Iteration 1 (evaluating $\\pi_0$):** Under $\\pi_0$, only $S_5$ (prob $0.05$) and $S_7$ (prob $0.1$) can reach $S_F$ accidentally, so after 3 sweeps $U(S_0)=U(S_1)=U(S_2)=-0.3$, $U(S_3)=-0.29375$, $U(S_4)=-0.284$, $U(S_5)=-0.232625$, $U(S_7)=-0.16$. Improving greedily flips every state except `S1` (where `←` and `→` tie at $-0.4$, keeping `→`): $\\pi_1 = \\{S_0:\\downarrow, S_1:\\rightarrow, S_2:\\downarrow, S_3:\\downarrow, S_4:\\downarrow, S_5:\\rightarrow, S_7:\\leftarrow\\}$.\n' +
                  '- **Outer Iteration 2 (evaluating $\\pi_1$):** After 3 sweeps, $U(S_0) = 0.42 > U(S_2) = 0.10$, so policy improvement immediately switches `S1` from `→` to **`←`**! Now $\\pi_2 = \\{S_0:\\downarrow, S_1:\\leftarrow, S_2:\\downarrow, S_3:\\downarrow, S_4:\\downarrow, S_5:\\rightarrow, S_7:\\leftarrow\\}$.\n' +
                  '- **Outer Iterations 3, 4, 5 (evaluating $\\pi_2$):** Because `S0, S2, S3, S4, S5, S7` already follow the exact same actions as in $\\pi_1$, 3 sweeps from $U=0$ produce the exact same utilities and confirm **$\\pi_3 = \\pi_4 = \\pi_5 = \\pi_2 = \\pi^*$** (convergence!).\n\n' +
                  '*(Warm-start check: If $U$ is carried over from the previous outer iteration instead of reset to $0$, the policy sequence $\\pi_0 \\to \\pi_1 \\to \\pi_2 = \\pi_3 = \\pi_4 = \\pi_5$ is **100% identical**, and $U$ converges numerically to $(0.6435, 0.5433, 0.5160, 0.7437, 0.6201, 0.8812, 0.8461)$ by Outer Iteration 5!)*',
                table: {
                  caption: 'Policy Iteration trace (5 outer iterations, 3 evaluation sweeps per Lesson 5 Slide 33)',
                  headers: ['Outer k', 'Eval Sweep', 'S0', 'S1', 'S2', 'S3', 'S4', 'S5', 'S7', 'Improved Policy π_k'],
                  rows: [
                    ['1 (π₀)', 'e=1', '−0.1000', '−0.1000', '−0.1000', '−0.1000', '−0.1000', '−0.0500', '0.0000', '—'],
                    ['1 (π₀)', 'e=2', '−0.2000', '−0.2000', '−0.2000', '−0.1950', '−0.1900', '−0.1425', '−0.0800', '—'],
                    ['1 (π₀)', 'e=3', '−0.3000', '−0.3000', '−0.3000', '−0.2938', '−0.2840', '−0.2326', '−0.1600', '↓, →, ↓, ↓, ↓, →, ←'],
                    ['2 (π₁)', 'e=1', '−0.1000', '−0.1000', '−0.1000', '−0.1000', '−0.1000', '0.8000', '0.7000', '—'],
                    ['2 (π₁)', 'e=2', '−0.2000', '−0.2000', '−0.2000', '0.5200', '0.2000', '0.8350', '0.7600', '—'],
                    ['2 (π₁)', 'e=3', '0.4200', '−0.3000', '0.1000', '0.6000', '0.3400', '0.8678', '0.7960', '↓, ←, ↓, ↓, ↓, →, ←'],
                    ['3 (π₂)', 'e=3', '0.4200', '−0.3000', '0.1000', '0.6000', '0.3400', '0.8678', '0.7960', '↓, ←, ↓, ↓, ↓, →, ← (stable)'],
                    ['4 (π₃)', 'e=3', '0.4200', '−0.3000', '0.1000', '0.6000', '0.3400', '0.8678', '0.7960', '↓, ←, ↓, ↓, ↓, →, ← (stable)'],
                    ['5 (π₄)', 'e=3', '0.4200', '−0.3000', '0.1000', '0.6000', '0.3400', '0.8678', '0.7960', '↓, ←, ↓, ↓, ↓, →, ← (stable)'],
                  ],
                  highlightLastRow: true,
                },
                result:
                  'Policy converges at Outer Iteration 2 (confirmed stable at Iterations 3–5): π₅ = {S0:↓, S1:←, S2:↓, S3:↓, S4:↓, S5:→, S7:←}.',
              },
            ],
            finalAnswer:
              'Policy Iteration converges to the optimal policy **`S0:↓, S1:←, S2:↓, S3:↓, S4:↓, S5:→, S7:←`** by Outer Iteration 2 and remains unchanged through Iterations 3, 4, and 5 (matching Value Iteration in part (b)).',
          },
          {
            id: 'ps2021-s3-ex1-qd',
            label: '(d)',
            prompt:
              'Execute 5 complete episodes of deterministic Q-Learning starting from $S_1$, with $\\alpha = 0.5$, $\\gamma = 1.0$, and action tie-breaking order $\\{\\rightarrow, \\downarrow, \\leftarrow, \\uparrow\\}$. Obtain the policy from the final Q-values.',
            steps: [
              {
                title: 'Q-Learning Update Rule & Terminal Target Convention',
                methodUsed: 'Q-Learning (Unit 5, Slides 49–50)',
                unitRef: 'unit-5',
                formula: '\\hat{Q}(s, a) \\leftarrow (1 - \\alpha)\\hat{Q}(s, a) + \\alpha\\, y, \\qquad y = \\begin{cases} r + \\gamma R(s\') = -0.1 + 1.0 = 0.9 & \\text{if } s\' = S_F \\\\ r + \\gamma \\max_{a\'} \\hat{Q}(s\', a\') & \\text{otherwise} \\end{cases}',
                explanation:
                  'Initialize $\\hat{Q}(s, a) = 0$ for all $(s, a)$. At each state $s$, choose the greedy action maximizing $\\hat{Q}(s, a)$, breaking ties in the specified order $\\{\\rightarrow, \\downarrow, \\leftarrow, \\uparrow\\}$. With $\\alpha = 0.5$ and $\\gamma = 1.0$, each update is simply the average $\\frac{1}{2}(\\hat{Q}_{\\text{old}} + y)$, and because the step reward $-0.1$ pushes tried actions below $0$, unvisited actions (at $0$) are naturally explored first!',
                result: 'Terminal transitions into SF always have target y = −0.1 + 1.0 = 0.9.',
              },
              {
                title: 'Trace Episodes 1, 2, and 3',
                methodUsed: 'Q-Learning Step-by-Step Trace',
                unitRef: 'unit-5',
                explanation:
                  'Episode 1 sweeps the right corridor; Episode 2 explores the upper loop and sweeps the left corridor; Episode 3 explores `(S4, ↑)` and propagates the positive terminal value back to `S4`:',
                table: {
                  caption: 'Q-Learning Episodes 1–3 (α = 0.5, γ = 1.0)',
                  headers: ['Ep', 'Step', '(s, a) → s\'', 'r', 'max Q(s\') or R(SF)', 'Target y', 'Q_old → Q_new'],
                  rows: [
                    ['1', '1', '(S1, →) → S2', '−0.1', '0.0000', '−0.1000', '0.0000 → −0.0500'],
                    ['1', '2', '(S2, ↓) → S4', '−0.1', '0.0000', '−0.1000', '0.0000 → −0.0500'],
                    ['1', '3', '(S4, ↓) → S7', '−0.1', '0.0000', '−0.1000', '0.0000 → −0.0500'],
                    ['1', '4', '(S7, ←) → SF', '−0.1', 'R(SF) = 1.0', '0.9000', '0.0000 → 0.4500'],
                    ['2', '1', '(S1, ←) → S0', '−0.1', '0.0000', '−0.1000', '0.0000 → −0.0500'],
                    ['2', '2', '(S0, →) → S1', '−0.1', '−0.0500', '−0.1500', '0.0000 → −0.0750'],
                    ['2', '3', '(S1, →) → S2', '−0.1', '0.0000', '−0.1000', '−0.0500 → −0.0750'],
                    ['2', '4', '(S2, ←) → S1', '−0.1', '−0.0500', '−0.1500', '0.0000 → −0.0750'],
                    ['2', '5', '(S1, ←) → S0', '−0.1', '0.0000', '−0.1000', '−0.0500 → −0.0750'],
                    ['2', '6', '(S0, ↓) → S3', '−0.1', '0.0000', '−0.1000', '0.0000 → −0.0500'],
                    ['2', '7', '(S3, ↓) → S5', '−0.1', '0.0000', '−0.1000', '0.0000 → −0.0500'],
                    ['2', '8', '(S5, →) → SF', '−0.1', 'R(SF) = 1.0', '0.9000', '0.0000 → 0.4500'],
                    ['3', '1', '(S1, →) → S2', '−0.1', '−0.0500', '−0.1500', '−0.0750 → −0.1125'],
                    ['3', '2', '(S2, ↓) → S4', '−0.1', '0.0000', '−0.1000', '−0.0500 → −0.0750'],
                    ['3', '3', '(S4, ↑) → S2', '−0.1', '−0.0750', '−0.1750', '0.0000 → −0.0875'],
                    ['3', '4', '(S2, ↓) → S4', '−0.1', '−0.0500', '−0.1500', '−0.0750 → −0.1125'],
                    ['3', '5', '(S4, ↓) → S7', '−0.1', '0.4500', '0.3500', '−0.0500 → 0.1500'],
                    ['3', '6', '(S7, ←) → SF', '−0.1', 'R(SF) = 1.0', '0.9000', '0.4500 → 0.6750'],
                  ],
                },
                result: 'End of Ep 3: Q(S4,↓)=0.15, Q(S7,←)=0.675, Q(S5,→)=0.45; at S1, ← (−0.075) > → (−0.1125).',
              },
              {
                title: 'Trace Episodes 4 and 5 & Extract Final Policy',
                methodUsed: 'Q-Learning Step-by-Step Trace',
                unitRef: 'unit-5',
                explanation:
                  'Episode 4 explores `(S3, ↑)` and updates the left corridor (`Q(S3,↓) = 0.15`, `Q(S5,→) = 0.675`). Episode 5 takes `→` at `S1` (tie at `−0.14375`, `→` wins), pushing `Q(S1,→)` down to `−0.178125` while propagating positive values up the right corridor (`Q(S2,↓) = −0.03125`, `Q(S4,↓) = 0.3625`, `Q(S7,←) = 0.7875`):',
                table: {
                  caption: 'Q-Learning Episodes 4–5 (α = 0.5, γ = 1.0)',
                  headers: ['Ep', 'Step', '(s, a) → s\'', 'r', 'max Q(s\') or R(SF)', 'Target y', 'Q_old → Q_new'],
                  rows: [
                    ['4', '1', '(S1, ←) → S0', '−0.1', '−0.0500', '−0.1500', '−0.0750 → −0.1125'],
                    ['4', '2', '(S0, ↓) → S3', '−0.1', '0.0000', '−0.1000', '−0.0500 → −0.0750'],
                    ['4', '3', '(S3, ↑) → S0', '−0.1', '−0.0750', '−0.1750', '0.0000 → −0.0875'],
                    ['4', '4', '(S0, →) → S1', '−0.1', '−0.1125', '−0.2125', '−0.0750 → −0.14375'],
                    ['4', '5', '(S1, →) → S2', '−0.1', '−0.0750', '−0.1750', '−0.1125 → −0.14375'],
                    ['4', '6', '(S2, ←) → S1', '−0.1', '−0.1125', '−0.2125', '−0.0750 → −0.14375'],
                    ['4', '7', '(S1, ←) → S0', '−0.1', '−0.0750', '−0.1750', '−0.1125 → −0.14375'],
                    ['4', '8', '(S0, ↓) → S3', '−0.1', '−0.0500', '−0.1500', '−0.0750 → −0.1125'],
                    ['4', '9', '(S3, ↓) → S5', '−0.1', '0.4500', '0.3500', '−0.0500 → 0.1500'],
                    ['4', '10', '(S5, →) → SF', '−0.1', 'R(SF) = 1.0', '0.9000', '0.4500 → 0.6750'],
                    ['5', '1', '(S1, →) → S2', '−0.1', '−0.1125', '−0.2125', '−0.14375 → −0.178125'],
                    ['5', '2', '(S2, ↓) → S4', '−0.1', '0.1500', '0.0500', '−0.1125 → −0.03125'],
                    ['5', '3', '(S4, ↓) → S7', '−0.1', '0.6750', '0.5750', '0.1500 → 0.3625'],
                    ['5', '4', '(S7, ←) → SF', '−0.1', 'R(SF) = 1.0', '0.9000', '0.6750 → 0.7875'],
                  ],
                },
                result: 'Completed 5 episodes (4, 8, 6, 10, and 4 steps respectively).',
              },
              {
                title: 'Final Q-Table & Induced Policy After Episode 5',
                methodUsed: 'Greedy Policy Extraction from Q-Table',
                unitRef: 'unit-5',
                explanation: 'Collecting every state-action value after Episode 5 yields the learned Q-table and policy:',
                table: {
                  caption: 'Final Q-values and policy after 5 episodes',
                  headers: ['State', 'Action 1 (Q-value)', 'Action 2 (Q-value)', 'Policy π(s)'],
                  rows: [
                    ['S0', '→: −0.14375', '↓: −0.11250', '↓'],
                    ['S1', '←: −0.14375', '→: −0.178125', '←'],
                    ['S2', '←: −0.14375', '↓: −0.03125', '↓'],
                    ['S3', '↑: −0.08750', '↓: 0.15000', '↓'],
                    ['S4', '↑: −0.08750', '↓: 0.36250', '↓'],
                    ['S5', '↑: 0.00000', '→: 0.67500', '→'],
                    ['S7', '↑: 0.00000', '←: 0.78750', '←'],
                  ],
                },
                result: 'Policy after 5 episodes: {S0:↓, S1:←, S2:↓, S3:↓, S4:↓, S5:→, S7:←}.',
              },
            ],
            finalAnswer:
              'After 5 deterministic Q-Learning episodes, the induced policy is **`S0:↓, S1:←, S2:↓, S3:↓, S4:↓, S5:→, S7:←`**, with $Q(S_1, \\leftarrow) = -0.14375 > Q(S_1, \\rightarrow) = -0.178125$, $Q(S_5, \\rightarrow) = 0.675$, and $Q(S_7, \\leftarrow) = 0.7875$.',
          },
          {
            id: 'ps2021-s3-ex1-qe',
            label: '(e)',
            prompt:
              'Justify answers to: (1) What is the expected utility of this problem (deterministic and non-deterministic)? (2) Can real utility vary across distinct executions of the obtained policy? (3) If more iterations/episodes were executed, could the policy for $S_1$ change?',
            steps: [
              {
                title: '(1) Exact Expected Utility from S₁ — Deterministic vs. Stochastic',
                methodUsed: 'Exact Bellman Linear System',
                unitRef: 'unit-5',
                formula: 'U^*_{\\text{det}}(S_1) = 4(-0.1) + 1.0 = 0.60, \\qquad U^*_{\\text{stoch}}(S_1) = \\frac{87}{160} = 0.54375',
                explanation:
                  '**Deterministic version:** Both shortest paths from $S_1$ to $S_F$ (`S1 → S0 → S3 → S5 → SF` and `S1 → S2 → S4 → S7 → SF`) take exactly $4$ steps with reward $-0.1$ per step plus terminal reward $+1.0$, so the exact expected utility is:\n' +
                  '$$U^*_{\\text{det}}(S_1) = (-0.1) + (-0.1) + (-0.1) + (-0.1) + 1.0 = 0.60$$\n\n' +
                  '**Stochastic (non-deterministic) version:** Solving the exact linear Bellman equations under the optimal policy $\\pi^* = \\{S_0:\\downarrow, S_1:\\leftarrow, S_2:\\downarrow, S_3:\\downarrow, S_4:\\downarrow, S_5:\\rightarrow, S_7:\\leftarrow\\}$ along the left corridor ($S_1 \\to S_0 \\to S_3 \\to S_5 \\to S_F$):\n' +
                  '- $U^*(S_0) = -0.1 + U^*(S_3)$ and $U^*(S_1) = -0.1 + U^*(S_0)$.\n' +
                  '- $U^*(S_3) = -0.1 + 0.8 U^*(S_5) + 0.1 U^*(S_3) + 0.1 U^*(S_0) \\implies 0.8 U^*(S_3) = -0.11 + 0.8 U^*(S_5) \\implies U^*(S_3) = U^*(S_5) - 0.1375$.\n' +
                  '- $U^*(S_5) = -0.1 + 0.9(1.0) + 0.05 U^*(S_5) + 0.05 U^*(S_3) \\implies 0.9 U^*(S_5) = 0.8 - 0.006875 = 0.793125 \\implies U^*(S_5) = \\frac{141}{160} = 0.88125$.\n' +
                  'Back-substituting gives $U^*(S_3) = 0.74375$, $U^*(S_0) = 0.64375$, and **$U^*_{\\text{stoch}}(S_1) = 0.54375$**! *(By contrast, going right from $S_1$ via $S_2 \\to S_4 \\to S_7$ yields only $-0.1 + U^*(S_2) = -0.1 + 0.5275 = 0.4275 < 0.54375$.)*',
                result: 'Deterministic expected utility = 0.60; Stochastic expected utility = 0.54375 (exact: 87/160).',
              },
              {
                title: '(2) Can Real (Observed) Utility Vary Across Executions?',
                methodUsed: 'Deterministic vs. Stochastic Return Analysis',
                unitRef: 'unit-5',
                explanation:
                  '- **Deterministic version: NO.** Given a deterministic policy $\\pi$ and deterministic transitions ($P = 1.0$), every execution from $S_1$ follows the exact same 4-step trajectory and obtains the exact same real return $0.60$.\n' +
                  '- **Non-deterministic (stochastic) version: YES.** Even under the fixed optimal policy $\\pi^*$, transitions in `S3` and `S5` are random:\n' +
                  '  - If every intended move succeeds (probability $0.8 \\times 0.9 = 0.72$), the car reaches `SF` in 4 steps and obtains real utility **$0.60$** (higher than the expectation $0.54375$!).\n' +
                  '  - If the car slips (e.g., self-looping in `S3` once, or bouncing `S3 → S0 → S3`, or `S5 → S3`), it incurs extra $-0.1$ step penalties and obtains $0.50, 0.40, 0.30, \\dots$ (in principle unboundedly lower in rare long trajectories). Thus real utility varies from run to run, and its long-run average equals $0.54375$.',
                result: 'Deterministic: constant (0.60). Stochastic: varies across runs (≤ 0.60; mean = 0.54375).',
              },
              {
                title: '(3) Could π(S₁) Change With More Iterations or Episodes?',
                methodUsed: 'Convergence & Tie-Breaking Analysis',
                unitRef: 'unit-5',
                explanation:
                  '- **Value Iteration & Policy Iteration (stochastic MDP): NO.** Both algorithms have already converged to the **unique** optimal policy $\\pi^*(S_1) = \\leftarrow$ ($0.54375$ via left vs. $0.4275$ via right — a strict gap of $+0.11625$). Running arbitrarily many more iterations only refines the numerical utilities toward $U^*$ without ever changing $\\pi(S_1)$.\n' +
                  '- **Q-Learning (deterministic MDP): YES — immediately on Episode 6!** At the end of Episode 5, $\\pi(S_1) = \\leftarrow$ only temporarily because $Q(S_1, \\leftarrow) = -0.14375 > Q(S_1, \\rightarrow) = -0.178125$. Watch **Episode 6**: starting from $S_1$, the agent chooses `←` to $S_0$ (where $\\max_a Q(S_0, a) = -0.1125$), giving $y = -0.1 + (-0.1125) = -0.2125$ and updating:\n' +
                  '$$Q(S_1, \\leftarrow) \\leftarrow 0.5(-0.14375) + 0.5(-0.2125) = -0.178125 = Q(S_1, \\rightarrow)$$\n' +
                  'Because of the **exact tie** and the action tie-breaking order $\\{\\rightarrow, \\downarrow, \\leftarrow, \\uparrow\\}$, **`π(S1)` immediately switches from `←` to `→` at the end of Episode 6!** From Episode 7 onward, the agent repeatedly follows the right corridor `S1 → S2 → S4 → S7 → SF`, raising $Q(S_1, \\rightarrow)$ monotonically toward its true optimal value $+0.60$ while $Q(S_1, \\leftarrow)$ remains frozen at $-0.178125$, so $\\pi(S_1)$ stays permanently at **`→`**! *(In the deterministic MDP, both `←` and `→` are equally optimal with value $0.60$.)*',
                result: 'VI & PI: NO (unique optimum ←). Deterministic Q-Learning: YES — π(S1) flips from ← to → on Episode 6 and converges to → (value 0.60).',
              },
            ],
            finalAnswer:
              '(1) Exact expected utility from $S_1$: **`0.60`** (deterministic) vs. **`0.54375`** ($87/160$, stochastic). (2) Real utility is **constant (`0.60`)** in the deterministic version, but **varies across runs** in the stochastic version (e.g., `0.60` with prob `0.72`, or `0.50, 0.40, ...` when slips occur). (3) **No** for VI/PI (already at unique stochastic optimum `←`), but **YES for Q-Learning**: on Episode 6, $Q(S_1, \\leftarrow)$ drops to $-0.178125 = Q(S_1, \\rightarrow)$, flipping $\\pi(S_1)$ to **`→`** by tie-breaking order, where it remains permanently as $Q(S_1, \\rightarrow) \\to 0.60$.',
          },
        ],
      },
    ],
  },

  // ===========================================================================
  // PROBLEM SET IV (2020/2021): METAHEURISTICS & GENETIC ALGORITHMS
  // ===========================================================================
  {
    id: 'ps2021-set4',
    kind: 'exercise',
    title: 'Problem Set IV — Metaheuristics & Genetic Algorithms (2020/2021)',
    subtitle: 'Units 6, 7 & 8: Permutation GA Operators, Selection Scaling & Continuous Surface Covering',
    year: '2020/2021',
    sourceFile: 'ProblemSetIV-EN-2021.pdf (also in problemSetAll-SSII-EN-2021.pdf)',
    description:
      'Exercise 1 analyzes a 6-individual permutation population for a minimization problem (fitness-proportionate selection conversion, PMX & 2PCX crossover, swap/insertion mutation, and local search neighbourhood sizing). Exercise 2 designs a complete metaheuristic for covering an irregular non-convex 2D surface with n triangles.',
    problems: [
      // -----------------------------------------------------------------------
      // PS IV — EXERCISE 1
      // -----------------------------------------------------------------------
      {
        id: 'ps2021-s4-ex1',
        number: 'Exercise 1',
        title: 'Permutation GA Operations & Local Search Neighbourhood (Minimization)',
        topics: [
          'Fitness-Proportionate Selection (Minimization)',
          'Permutation Representation',
          'PMX & 2PCX Crossover',
          'Swap & Insertion Mutation',
          'Local Search Neighbourhood Size',
        ],
        unitIds: ['unit-6', 'unit-7', 'unit-8'],
        statement:
          'In a combinatorial optimization problem whose objective is **minimization**, we are given the evaluated population of 6 individuals below. Answer questions 1–5 with full detail.',
        dataTables: [
          {
            caption: 'Evaluated population for Exercise 1 (minimization)',
            headers: ['Individual', 'Chromosome', 'Objective Value f(x) (minimize)'],
            rows: [
              ['Ind 0', '[15, 13, 14, 12, 9, 10, 11]', '41'],
              ['Ind 1', '[13, 10, 9, 15, 12, 11, 14]', '7 (best)'],
              ['Ind 2', '[15, 10, 14, 9, 12, 13, 11]', '15'],
              ['Ind 3', '[15, 11, 13, 14, 9, 12, 10]', '86 (worst)'],
              ['Ind 4', '[10, 12, 9, 11, 15, 14, 13]', '57'],
              ['Ind 5', '[14, 9, 13, 12, 15, 10, 11]', '37'],
            ],
          },
        ],
        subQuestions: [
          {
            id: 'ps2021-s4-ex1-q1',
            label: '1',
            prompt:
              'Assuming a selection scheme proportional to fitness, compute in detail the selection probability for every individual.',
            steps: [
              {
                title: 'Transform Minimization Objective into Auxiliary Maximization Fitness',
                methodUsed: 'Minimization-to-Maximization Conversion (Unit 8, Slides 32–33)',
                unitRef: 'unit-8',
                formula: 'f\'_{\\text{inv}}(x_i) = \\frac{1}{f(x_i)}, \\qquad f\'_{\\text{sub}}(x_i) = f_{\\max} - f(x_i), \\qquad p_{\\text{sel}}(x_i) = \\frac{f\'(x_i)}{\\sum_{j=0}^{5} f\'(x_j)}',
                explanation:
                  'Standard fitness-proportionate selection $p_i = f(x_i) / \\sum f(x_j)$ **cannot** be applied directly to raw $f(x)$ in a **minimization** problem, because it would assign the highest probability to the worst individual (`Ind 3`, $f=86$). Per Unit 8 Slides 32–33, we convert $f(x)$ into an auxiliary fitness $f\'(x)$ to maximize:\n' +
                  '- **Method 1 — Inverse transformation $f\'(x) = 1 / f(x)$ (primary here):** Valid since all $f(x_i) > 0$; assigns every individual a strictly positive probability and strongly rewards `Ind 1` ($f=7$).\n' +
                  '  $$\\sum_{j=0}^{5} \\frac{1}{f(x_j)} = \\frac{1}{41} + \\frac{1}{7} + \\frac{1}{15} + \\frac{1}{86} + \\frac{1}{57} + \\frac{1}{37} \\approx 0.290113$$\n' +
                  '- **Method 2 — Max-subtraction $f\'(x) = f_{\\max} - f(x) = 86 - f(x)$ (shown for comparison):** Gives $\\sum (86 - f(x_j)) = 45 + 79 + 71 + 0 + 29 + 49 = 273$, assigning $0\\%$ selection probability to the worst individual (`Ind 3`).',
                table: {
                  caption: 'Fitness-proportionate selection probabilities under both UCLM minimization conversions',
                  headers: ['Ind', 'f(x)', '1/f(x)', 'p_sel (Inverse)', '86 − f(x)', 'p_sel (Max-Sub)'],
                  rows: [
                    ['Ind 0', '41', '0.024390', '0.0841 (8.41%)', '45', '0.1648 (16.48%)'],
                    ['Ind 1', '7', '0.142857', '0.4924 (49.24%)', '79', '0.2894 (28.94%)'],
                    ['Ind 2', '15', '0.066667', '0.2298 (22.98%)', '71', '0.2601 (26.01%)'],
                    ['Ind 3', '86', '0.011628', '0.0401 (4.01%)', '0', '0.0000 (0.00%)'],
                    ['Ind 4', '57', '0.017544', '0.0605 (6.05%)', '29', '0.1062 (10.62%)'],
                    ['Ind 5', '37', '0.027027', '0.0932 (9.32%)', '49', '0.1795 (17.95%)'],
                    ['Total', '243', '0.290113', '1.0000 (100%)', '273', '1.0000 (100%)'],
                  ],
                  highlightLastRow: true,
                },
                result:
                  'Using f\'(x) = 1/f(x): p = (0.0841, 0.4924, 0.2298, 0.0401, 0.0605, 0.0932). Using f\'(x) = 86 − f(x): p = (0.1648, 0.2894, 0.2601, 0.0000, 0.1062, 0.1795).',
              },
            ],
            finalAnswer:
              'Converting minimization via $f\'(x) = 1/f(x)$ (sum $= 0.290113$), the selection probabilities are: **Ind 0: `0.0841`**, **Ind 1: `0.4924`**, **Ind 2: `0.2298`**, **Ind 3: `0.0401`**, **Ind 4: `0.0605`**, **Ind 5: `0.0932`**. (Alternatively, via $f\'(x) = f_{\\max} - f(x) = 86 - f(x)$ with sum $273$: **`0.1648, 0.2894, 0.2601, 0.0000, 0.1062, 0.1795`**.)',
          },
          {
            id: 'ps2021-s4-ex1-q2',
            label: '2',
            prompt: 'Considering the given individuals, which representation is being used? Justify your answer.',
            steps: [
              {
                title: 'Identify the Representation',
                methodUsed: 'Encoding Analysis (Unit 6)',
                unitRef: 'unit-6',
                formula: '|C| = 7! = 5{,}040',
                explanation:
                  'Every individual has length $N = 7$ and contains **each integer from the set $\\{9, 10, 11, 12, 13, 14, 15\\}$ exactly once** (no duplicates, no missing values). Therefore, this is a **permutation representation** of $7$ elements (such as TSP tours, job scheduling orders, or assignment problems), with configuration space size $7! = 5{,}040$.',
                result: 'Permutation encoding of length N = 7 over {9, 10, 11, 12, 13, 14, 15}.',
              },
            ],
            finalAnswer:
              'A **permutation representation** of length $7$ over the set $\\{9, 10, 11, 12, 13, 14, 15\\}$, because every individual contains all $7$ distinct values with no repetitions and no omissions.',
          },
          {
            id: 'ps2021-s4-ex1-q3',
            label: '3',
            prompt:
              'Indicate which crossover operator you would use for this representation and apply it to pairs `(0, 1)` and `(2, 3)` (making non-trivial arbitrary cut-point choices).',
            steps: [
              {
                title: 'Select Closed Permutation Crossover: PMX (and 2PCX)',
                methodUsed: 'PMX — Partially Mapped Crossover (Unit 8, Slides 40–43)',
                unitRef: 'unit-8',
                explanation:
                  'Standard one-point/two-point crossover is **not closed** for permutations (it produces repeated and missing genes). The two course permutation crossovers are **PMX** (preserves absolute positions) and **2PCX** (preserves relative order). We apply **PMX** using the non-trivial 1-based inclusive segment **`[2, 4]`** (and also list the **2PCX** results for completeness!).',
                calculation:
                  '**Pair (Ind 0, Ind 1)** with segment `[2..4]` (1-based):\n' +
                  '- $P_0 = [15,\\; \\mathbf{13, 14, 12},\\; 9, 10, 11]$, $P_1 = [13,\\; \\mathbf{10, 9, 15},\\; 12, 11, 14]$\n' +
                  '- Segment mappings: $13 \\leftrightarrow 10$, $14 \\leftrightarrow 9$, $12 \\leftrightarrow 15$.\n' +
                  '- **`Child 1` (copy `[13, 14, 12]` from $P_0$ into pos 2–4):**\n' +
                  '  - $P_1[2] = 10$ (not in segment): map $v=13 \\to P_1[1]=13$ (free) $\\implies C_1[1] = 10$.\n' +
                  '  - $P_1[3] = 9$ (not in segment): map $v=14 \\to P_1[7]=14$ (free) $\\implies C_1[7] = 9$.\n' +
                  '  - $P_1[4] = 15$ (not in segment): map $v=12 \\to P_1[5]=12$ (free) $\\implies C_1[5] = 15$.\n' +
                  '  - Copy remaining free pos 6 from $P_1[6]=11$ $\\implies$ **`C1 = [10, 13, 14, 12, 15, 11, 9]`**.\n' +
                  '- **`Child 2` (copy `[10, 9, 15]` from $P_1$ into pos 2–4):**\n' +
                  '  - $P_0[2]=13$: $v=10 \\to P_0[6]=10$ (free) $\\implies C_2[6]=13$.\n' +
                  '  - $P_0[3]=14$: $v=9 \\to P_0[5]=9$ (free) $\\implies C_2[5]=14$.\n' +
                  '  - $P_0[4]=12$: $v=15 \\to P_0[1]=15$ (free) $\\implies C_2[1]=12$.\n' +
                  '  - Copy remaining pos 7 from $P_0[7]=11$ $\\implies$ **`C2 = [12, 10, 9, 15, 14, 13, 11]`**.\n\n' +
                  '**Pair (Ind 2, Ind 3)** with segment `[2..4]` (1-based):\n' +
                  '- $P_2 = [15,\\; \\mathbf{10, 14, 9},\\; 12, 13, 11]$, $P_3 = [15,\\; \\mathbf{11, 13, 14},\\; 9, 12, 10]$\n' +
                  '- Segment mappings: $10 \\leftrightarrow 11$, $14 \\leftrightarrow 13$, $9 \\leftrightarrow 14$ (chain $9 \\leftrightarrow 14 \\leftrightarrow 13$!).\n' +
                  '- **`Child 1` (copy `[10, 14, 9]` from $P_2$ into pos 2–4):**\n' +
                  '  - $P_3[2]=11$ (not in segment): $v=10 \\to P_3[7]=10$ (free) $\\implies C_1[7]=11$.\n' +
                  '  - $P_3[3]=13$ (not in segment): $v=14 \\to P_3[4]=14$ (occupied!) $\\to$ follow chain $v=P_2[4]=9 \\to P_3[5]=9$ (free) $\\implies C_1[5]=13$.\n' +
                  '  - $P_3[4]=14$ is already in segment.\n' +
                  '  - Copy remaining free pos 1, 6 from $P_3$ ($15, 12$) $\\implies$ **`C1 = [15, 10, 14, 9, 13, 12, 11]`**.\n' +
                  '- **`Child 2` (copy `[11, 13, 14]` from $P_3$ into pos 2–4):**\n' +
                  '  - $P_2[2]=10$: $v=11 \\to P_2[7]=11$ (free) $\\implies C_2[7]=10$.\n' +
                  '  - $P_2[3]=14$ is already in segment.\n' +
                  '  - $P_2[4]=9$: $v=14 \\to P_2[3]=14$ (occupied!) $\\to$ follow chain $v=P_3[3]=13 \\to P_2[6]=13$ (free) $\\implies C_2[6]=9$.\n' +
                  '  - Copy remaining free pos 1, 5 from $P_2$ ($15, 12$) $\\implies$ **`C2 = [15, 11, 13, 14, 12, 9, 10]`**.',
                table: {
                  caption: 'Verified non-trivial permutation offspring using segment [2, 4] (1-based)',
                  headers: ['Parent Pair', 'Operator', 'Child 1', 'Child 2'],
                  rows: [
                    ['(Ind 0, Ind 1)', 'PMX [2..4]', '[10, 13, 14, 12, 15, 11, 9]', '[12, 10, 9, 15, 14, 13, 11]'],
                    ['(Ind 2, Ind 3)', 'PMX [2..4]', '[15, 10, 14, 9, 13, 12, 11]', '[15, 11, 13, 14, 12, 9, 10]'],
                    ['(Ind 0, Ind 1)', '2PCX [2..4] (alt.)', '[15, 13, 12, 14, 9, 10, 11]', '[13, 15, 9, 10, 12, 11, 14]'],
                    ['(Ind 2, Ind 3)', '2PCX [2..4] (alt.)', '[15, 14, 9, 10, 12, 13, 11]', '[15, 14, 13, 11, 9, 12, 10]'],
                  ],
                },
                result: 'All offspring are verified valid, non-trivial permutations of {9..15} distinct from both parents.',
              },
            ],
            finalAnswer:
              'Use **PMX** (Partially Mapped Crossover) — or **2PCX** — to guarantee valid permutation offspring. With 1-based segment `[2..4]`, PMX yields: for **(0, 1)** $\\to$ **`[10, 13, 14, 12, 15, 11, 9]`** and **`[12, 10, 9, 15, 14, 13, 11]`**; for **(2, 3)** $\\to$ **`[15, 10, 14, 9, 13, 12, 11]`** and **`[15, 11, 13, 14, 12, 9, 10]`**.',
          },
          {
            id: 'ps2021-s4-ex1-q4',
            label: '4',
            prompt: 'Describe a suitable mutation operator for this representation and apply it to individuals 4 and 5.',
            steps: [
              {
                title: 'Apply Swap Mutation (and Note Insertion Mutation)',
                methodUsed: 'Permutation Mutation (Unit 8, Slide 44)',
                unitRef: 'unit-8',
                explanation:
                  'Changing a single gene independently would create a duplicate and break the permutation constraint. The standard closed permutation mutation operators (Unit 8, Slide 44) are **Swap mutation** (choose two distinct positions $i < j$ at random and exchange their values; applied per individual with probability $p_m$) and **Insertion mutation** (remove one element and re-insert it at another position). Applying **Swap mutation**:',
                table: {
                  caption: 'Mutation applied to Ind 4 and Ind 5 (1-based positions)',
                  headers: ['Individual', 'Original', 'Swap Choice', 'Mutated (Swap)', 'Alt: Insertion Mutation'],
                  rows: [
                    ['Ind 4', '[10, 12, 9, 11, 15, 14, 13]', 'Swap pos 2 & 6 (12 ↔ 14)', '[10, 14, 9, 11, 15, 12, 13]', 'Move pos 5→2: [10, 15, 12, 9, 11, 14, 13]'],
                    ['Ind 5', '[14, 9, 13, 12, 15, 10, 11]', 'Swap pos 1 & 5 (14 ↔ 15)', '[15, 9, 13, 12, 14, 10, 11]', 'Move pos 6→3: [14, 9, 10, 13, 12, 15, 11]'],
                  ],
                },
                result: 'Both mutated chromosomes remain valid permutations of {9..15}.',
              },
            ],
            finalAnswer:
              'Use **Swap mutation** (interchange two distinct positions, preserving permutation validity). Swapping positions `(2, 6)` in **Ind 4** gives **`[10, 14, 9, 11, 15, 12, 13]`**; swapping positions `(1, 5)` in **Ind 5** gives **`[15, 9, 13, 12, 14, 10, 11]`**.',
          },
          {
            id: 'ps2021-s4-ex1-q5',
            label: '5',
            prompt:
              'For local search, describe a suitable neighbourhood generation mechanism for this representation. How many neighbours are generated at every iteration? Justify.',
            steps: [
              {
                title: 'Swap Neighbourhood Mechanism & Exact Cardinality',
                methodUsed: 'Local Search Neighbourhood (Unit 7, Slide 10)',
                unitRef: 'unit-7',
                formula: '|N_{\\text{swap}}(x)| = \\binom{N}{2} = \\frac{N(N - 1)}{2} = \\frac{7 \\times 6}{2} = 21',
                explanation:
                  'A closed, symmetric, and connected neighbourhood operator for permutations is **2-position Swap**: generate every configuration obtainable by interchanging one pair of distinct positions $(i, j)$ with $1 \\le i < j \\le 7$.\n\n' +
                  'Since there are $N = 7$ positions and swapping $(i, j)$ produces the same neighbour as swapping $(j, i)$ (and $i \\neq j$), the exact number of neighbours generated at every iteration is the number of unordered pairs $\\binom{7}{2} = \\frac{7 \\times 6}{2} = 21$. *(For comparison, if an insertion neighbourhood were used instead, each of the 7 elements could move to $6$ other slots, minus $6$ adjacent moves that duplicate a 2-swap, giving $(7-1)^2 = 36$ distinct neighbours.)*',
                result: 'Swap neighbourhood generates exactly C(7, 2) = 21 neighbours per iteration.',
              },
            ],
            finalAnswer:
              'Use the **Swap neighbourhood** (interchanging any two distinct positions $i < j$), which preserves valid permutations and generates exactly **$\\binom{7}{2} = \\frac{7 \\times 6}{2} = 21$ neighbours** per iteration.',
          },
        ],
      },

      // -----------------------------------------------------------------------
      // PS IV — EXERCISE 2
      // -----------------------------------------------------------------------
      {
        id: 'ps2021-s4-ex2',
        number: 'Exercise 2',
        title: 'Approximating an Irregular 2D Surface with n Triangles (Metaheuristic Design)',
        topics: [
          'Continuous/Real Representation',
          'Fitness Function Design',
          'Initial Population & Feasibility',
          'Hill Climbing vs. Genetic Algorithms',
          'Real-Valued & Structural GA Operators',
          'Operator Closure & Non-Convex Constraints',
        ],
        unitIds: ['unit-6', 'unit-7', 'unit-8'],
        statement:
          'A company needs to approximate an unknown irregular 2D surface using $n$ triangles, knowing only $n$ and the circumscribing bounding rectangle $[(x_1, y_1), (x_2, y_2)]$, plus three black-box oracle functions: `Valid(triangle=(v1,v2,v3))` $\\in \\{0,1\\}$, `CoveredArea(triangles)`, and `Overlapping(triangle1, triangle2)`. Any triangle not completely contained inside the irregular shape is discarded. The goal is to **maximize** covered area with **minimum** pairwise overlap, weighted by $m/n$ where $m$ is the number of valid triangles. Answer questions 1–6.',
        figures: [
          {
            src: '/figures/exercises/ps2021_ps4_ex2_surface.png',
            caption: 'Figure 1: (Left) Irregular non-convex surface inside circumscribing rectangle [(x1,y1),(x2,y2)]. (Right) Example 4-triangle candidate (purple is invalid/discarded; blue and green overlap).',
          },
        ],
        subQuestions: [
          {
            id: 'ps2021-s4-ex2-q1',
            label: '1',
            prompt: 'Clearly and formally describe how you would represent an individual (candidate solution) for this problem.',
            steps: [
              {
                title: 'Formal Real-Valued Structured Representation',
                methodUsed: 'Optimization Formulation (Unit 6, Slide 20)',
                unitRef: 'unit-6',
                formula: 'c = \\bigl(T_1, T_2, \\dots, T_n\\bigr), \\quad T_i = \\bigl((x_{i,1}, y_{i,1}),\\; (x_{i,2}, y_{i,2}),\\; (x_{i,3}, y_{i,3})\\bigr)',
                explanation:
                  'Each triangle $T_i$ ($i = 1, \\dots, n$) is uniquely specified by its $3$ planar vertices $v_{i,1}, v_{i,2}, v_{i,3} \\in \\mathbb{R}^2$, giving $6$ real coordinates per triangle and **$6n$ real variables in total**:\n' +
                  '$$c = \\bigl(x_{1,1}, y_{1,1}, x_{1,2}, y_{1,2}, x_{1,3}, y_{1,3},\\; \\dots,\\; x_{n,1}, y_{n,1}, x_{n,2}, y_{n,2}, x_{n,3}, y_{n,3}\\bigr) \\in \\bigl([x_1, x_2] \\times [y_1, y_2]\\bigr)^{3n}$$\n' +
                  '**Domain constraints:** Every vertex satisfies $x_{i,k} \\in [x_1, x_2]$ and $y_{i,k} \\in [y_1, y_2]$ (a bounded continuous/numerical search space $C$ of dimension $6n$, infinite cardinality). Grouping the $6n$ genes into $n$ logical blocks of $6$ coordinates preserves triangle semantics during crossover and mutation.',
                result: 'Real-valued vector of 6n bounded coordinates structured as n triangles T₁, ..., Tₙ.',
              },
            ],
            finalAnswer:
              'An individual is a real-valued vector of **$6n$ bounded coordinates** structured as $n$ triangles $c = (T_1, \\dots, T_n)$, where each $T_i = ((x_{i,1}, y_{i,1}), (x_{i,2}, y_{i,2}), (x_{i,3}, y_{i,3}))$ with $x_{i,k} \\in [x_1, x_2]$ and $y_{i,k} \\in [y_1, y_2]$.',
          },
          {
            id: 'ps2021-s4-ex2-q2',
            label: '2',
            prompt: 'Provide an evaluation (fitness) function incorporating all requirements.',
            steps: [
              {
                title: 'Construct the Weighted Maximization Fitness Function',
                methodUsed: 'Fitness Design with Validity Filtering (Units 6 & 8)',
                unitRef: 'unit-8',
                formula: 'f(c) = \\frac{m}{n} \\left( \\text{CoveredArea}(V) - \\sum_{\\substack{1 \\le i < j \\le m}} \\text{Overlapping}(T\'_i, T\'_j) \\right)',
                explanation:
                  'First filter out all invalid triangles using the oracle `Valid`:\n' +
                  '$$V = \\bigl\\{ T_i \\in c \\;:\\; \\text{Valid}(T_i) = 1 \\bigr\\} = \\{T\'_1, \\dots, T\'_m\\}, \\qquad m = |V| = \\sum_{i=1}^{n} \\text{Valid}(T_i) \\in \\{0, 1, \\dots, n\\}$$\n' +
                  '- **If $m = 0$:** No valid triangles exist, so $f(c) = 0$.\n' +
                  '- **If $m \\ge 1$:** Compute total area covered (without double counting) via `CoveredArea(V)`, subtract the sum of all $\\binom{m}{2}$ pairwise overlaps $\\sum_{1 \\le i < j \\le m} \\text{Overlapping}(T\'_i, T\'_j)$ (only among valid triangles, since invalid triangles are discarded!), and multiply by the validity utilization weight $\\frac{m}{n}$.\n\n' +
                  '**Criterion:** **Maximize $f(c)$**. *(Practical remark: Since heavy overlap among $m \\ge 3$ triangles can make the expression negative, Tournament or Rank selection should be preferred over raw Roulette-Wheel selection; alternatively one can clamp with $\\max(0, \\cdot)$ or introduce a tunable overlap penalty weight $\\lambda > 0$.)*',
                result: 'Maximize f(c) = (m/n) · [CoveredArea(V) − Σ_{i<j} Overlapping(T\'_i, T\'_j)], with f(c) = 0 when m = 0.',
              },
            ],
            finalAnswer:
              'Let $V = \\{T_i \\in c : \\text{Valid}(T_i) = 1\\}$ and $m = |V|$. Maximize $f(c) = \\frac{m}{n}\\bigl(\\text{CoveredArea}(V) - \\sum_{T_i, T_j \\in V,\\, i < j} \\text{Overlapping}(T_i, T_j)\\bigr)$ (with $f(c) = 0$ if $m = 0$).',
          },
          {
            id: 'ps2021-s4-ex2-q3',
            label: '3',
            prompt: 'Indicate a procedure to generate the initial population. Does it suffer from any drawback? Explain.',
            steps: [
              {
                title: 'Random Uniform Initialization & Its Feasibility Drawback',
                methodUsed: 'Population Initialization (Unit 8, Slide 24)',
                unitRef: 'unit-8',
                explanation:
                  '**Procedure (Uniform random sampling):** For each of the $N$ individuals in $P_0$, and for each triangle $T_i$ ($i = 1, \\dots, n$), sample $3$ vertices uniformly at random inside the bounding rectangle: $x_{i,k} \\sim U(x_1, x_2)$ and $y_{i,k} \\sim U(y_1, y_2)$.\n\n' +
                  '**Main drawback (Severe infeasibility / flat plateau):** Because the irregular shape is unknown, **non-convex**, and may have thin corridors or holes (as in Figure 1), three uniformly scattered points across the whole bounding rectangle have a **very high probability of forming a triangle that crosses outside the shape** (`Valid = 0`)! Consequently, most or all initial individuals may have $m = 0$ and $f(c) = 0$, creating a **completely flat fitness plateau** with zero gradient to guide selection.\n\n' +
                  '**Alternative & its own trade-off:** Using **rejection sampling** (re-sampling each triangle until `Valid(T_i) = 1`, or sampling small local triangles around a valid seed point) guarantees $m = n$ initially, **but** can be computationally expensive (many `Valid` oracle calls) and biases the initial population toward tiny triangles or narrow sub-regions (risking loss of diversity).',
                result: 'Uniform sampling in the rectangle risks m = 0 (flat zero-fitness plateau); rejection sampling costs extra oracle calls and can bias toward tiny triangles.',
              },
            ],
            finalAnswer:
              'Generate $N$ individuals by sampling each of the $3n$ vertices uniformly inside $[x_1, x_2] \\times [y_1, y_2]$. **Drawback:** On a non-convex or narrow irregular shape, large random triangles almost always cross outside the boundary (`Valid = 0`), yielding $m = 0$ ($f = 0$ flat plateau with no selection gradient). Using rejection sampling until `Valid = 1` fixes initial feasibility at the cost of extra oracle evaluations and a bias toward small triangles.',
          },
          {
            id: 'ps2021-s4-ex2-q4',
            label: '4',
            prompt: 'Would Hill Climbing or a Genetic Algorithm be more appropriate here? Justify your answer.',
            steps: [
              {
                title: 'Compare Hill Climbing vs. Genetic Algorithm for Surface Covering',
                methodUsed: 'Metaheuristic Selection (Units 6–8)',
                unitRef: 'unit-8',
                explanation:
                  'A **Genetic Algorithm (GA)** is clearly more appropriate than basic Hill Climbing (HC) for four complementary reasons:\n' +
                  '1. **Continuous, high-dimensional space ($6n$ real variables):** Basic HC enumerates the entire neighbourhood $N(x)$ at every step, which is **infinite** in continuous space and requires artificial discretization or sampling (Unit 7, Slides 57–59).\n' +
                  '2. **Non-convex, discontinuous, multimodal fitness landscape:** The hard `Valid(T_i) ∈ {0,1}` constraint creates sharp cliffs and dead zones ($m = 0$ plateaus) as well as many local optima (e.g., triangles trapped inside one arm of the irregular shape unable to cross a concavity without temporarily becoming invalid). Basic HC cannot escape plateaus or local optima.\n' +
                  '3. **Natural building-block recombination:** Different individuals in a GA population discover good valid triangles in *different* regions of the irregular shape; **crossover** can recombine valid triangles from two parents into a single strictly superior covering — something single-trajectory HC cannot do.\n' +
                  '4. **Black-box objective:** Because the shape geometry is hidden behind the three oracle functions, no analytical gradient exists, favoring population-based exploration. *(Note: A **memetic hybrid** — GA + occasional local fine-tuning of vertices — would be even stronger in practice!)*',
                result: 'Genetic Algorithm is far more appropriate due to continuous 6n space, non-convex cliffs/local optima, and triangle building-block recombination.',
              },
            ],
            finalAnswer:
              'A **Genetic Algorithm** is far more appropriate than Hill Climbing: the search space is continuous ($6n$ real coordinates, infinite neighbourhood), the `Valid` constraint on a non-convex shape creates severe plateaus and local optima that trap HC, and a GA can recombine valid triangles discovered in different regions of the shape via crossover.',
          },
          {
            id: 'ps2021-s4-ex2-q5',
            label: '5',
            prompt:
              'Give the necessary operators to implement your chosen method (GA) and illustrate them with a concrete example having $n = 2$ triangles.',
            steps: [
              {
                title: 'Define Complete GA Operators for n Triangles',
                methodUsed: 'Real-Valued & Block-Structured GA (Unit 8)',
                unitRef: 'unit-8',
                explanation:
                  '- **Selection:** **Tournament selection ($k = 2$ or $3$)** — scale-invariant and handles zero or negative fitness values cleanly without shifting.\n' +
                  '- **Crossover (two complementary options):**\n' +
                  '  1. *Triangle-level (block) crossover:* Cut only **between** complete triangles (every 6 genes) to exchange whole triangles between parents — directly preserves validity of inherited triangles!\n' +
                  '  2. *Simple Arithmetical Crossover (Unit 8, Slide 37):* With parameter $\\alpha \\in (0,1), \\alpha \\neq 0.5$ and cut point $k$, blend coordinates $c_j^1 = \\alpha p_j^1 + (1-\\alpha) p_j^2$ and $c_j^2 = \\alpha p_j^2 + (1-\\alpha) p_j^1$ for $j \\le k$, keeping $j > k$ unchanged.\n' +
                  '- **Mutation:** **Clamped Gaussian perturbation** on one or more vertex coordinates: $x\' = \\text{clip}(x + \\mathcal{N}(0, \\sigma^2), x_1, x_2)$ (fine-tunes vertices to expand coverage and reduce overlap), occasionally paired with a **uniform reset** of an invalid triangle.\n' +
                  '- **Replacement:** **Elitism** (or Truncation) so the best valid covering found is never lost.',
                result: 'Tournament selection + Triangle-swap / Arithmetical crossover + Clamped Gaussian mutation + Elitism.',
              },
              {
                title: 'Worked Example with n = 2 Triangles (Bounding Box [0, 10] × [0, 8])',
                methodUsed: 'Concrete Operator Walkthrough',
                unitRef: 'unit-8',
                explanation:
                  'We illustrate all three variation operators concretely on two parent solutions of $n = 2$ triangles inside the bounding rectangle $[0, 10] \\times [0, 8]$:',
                calculation:
                  'Let the bounding rectangle be $[0, 10] \\times [0, 8]$ and consider two parents ($n = 2$ triangles = $12$ real genes each):\n' +
                  '- **$P_1$:** $T_1^1 = ((1, 2), (4, 2), (2, 5))$, $\\; T_2^1 = ((6, 1), (9, 2), (7, 5))$\n' +
                  '- **$P_2$:** $T_1^2 = ((2, 1), (5, 3), (3, 6))$, $\\; T_2^2 = ((5, 2), (8, 4), (6, 6))$\n\n' +
                  '**1. Triangle-Level One-Point Crossover (cut between $T_1$ and $T_2$):**\n' +
                  '- $C_1 = (T_1^1, T_2^2) = [((1, 2), (4, 2), (2, 5)),\\; ((5, 2), (8, 4), (6, 6))]$\n' +
                  '- $C_2 = (T_1^2, T_2^1) = [((2, 1), (5, 3), (3, 6)),\\; ((6, 1), (9, 2), (7, 5))]$\n\n' +
                  '**2. Simple Arithmetical Crossover ($k = 6$ i.e. triangle $T_1$, $\\alpha = 0.3$):**\n' +
                  '- $C_1\\text{\'s } T_1$: $0.3(1,2)+0.7(2,1)=(1.7, 1.3)$; $0.3(4,2)+0.7(5,3)=(4.7, 2.7)$; $0.3(2,5)+0.7(3,6)=(2.7, 5.7)$; $T_2$ unchanged $= T_2^1$.\n' +
                  '- $C_2\\text{\'s } T_1$: $0.3(2,1)+0.7(1,2)=(1.3, 1.7)$; $0.3(5,3)+0.7(4,2)=(4.3, 2.3)$; $0.3(3,6)+0.7(2,5)=(2.3, 5.3)$; $T_2$ unchanged $= T_2^2$.\n\n' +
                  '**3. Clamped Gaussian Mutation on $C_1$ (perturb vertex $v_{2,2} = (8, 4)$ by $\\Delta = (+0.5, -0.3)$):**\n' +
                  '- $v_{2,2}\' = (\\text{clip}(8.5, 0, 10),\\; \\text{clip}(3.7, 0, 8)) = (8.5, 3.7) \\implies T_2\' = ((5, 2), (8.5, 3.7), (6, 6))$.',
                result: 'Both crossovers and clamped Gaussian mutation keep all coordinates inside [0, 10] × [0, 8].',
              },
            ],
            finalAnswer:
              'Use **Tournament selection**, **Triangle-level crossover** (and/or **Simple Arithmetical Crossover**), **Clamped Gaussian vertex mutation**, and **Elitism**. As illustrated on the $n=2$ example above, triangle-level crossover produces $C_1 = (T_1^1, T_2^2)$ and $C_2 = (T_1^2, T_2^1)$, arithmetical crossover ($\\alpha = 0.3, k = 6$) blends $T_1$ to $((1.7,1.3),(4.7,2.7),(2.7,5.7))$, and Gaussian mutation nudges $(8,4) \\to (8.5,3.7)$.',
          },
          {
            id: 'ps2021-s4-ex2-q6',
            label: '6',
            prompt:
              'Do you find any source of problems in your operators (for instance, are they closed)? Explain and propose methods to avoid or alleviate these problems.',
            steps: [
              {
                title: 'Closure Analysis (Bounding Box vs. Non-Convex Irregular Shape) & Remedies',
                methodUsed: 'Operator Closure & Constraint Handling (Units 6 & 8)',
                unitRef: 'unit-8',
                explanation:
                  'We must distinguish closure with respect to the **bounding rectangle** vs. closure with respect to **validity inside the irregular shape (`Valid = 1`)**:\n\n' +
                  '1. **Bounding-box closure:** Triangle-swap and arithmetical crossover ($\\alpha \\in [0, 1]$) are **closed** wrt $[x_1, x_2] \\times [y_1, y_2]$ (convex combination of interior points stays inside the rectangle). Raw Gaussian mutation is **not closed** because a perturbation can exit $[x_1, x_2] \\times [y_1, y_2]$ — fixed trivially by **clamping/reflection** to box bounds.\n' +
                  '2. **Shape-validity closure (CRITICAL PROBLEM):** Because the irregular shape is **non-convex** (concave, as in Figure 1):\n' +
                  '   - **Arithmetical crossover** between two *valid* triangles sitting in different arms of the shape can interpolate their vertices straight into the exterior cavity (`Valid = 0`)!\n' +
                  '   - **Arbitrary cut-point crossover** (cutting inside a triangle\'s 6 coordinates) mixes vertices from unrelated triangles, creating huge invalid or degenerate (collinear, zero-area) triangles.\n' +
                  '   - **Gaussian mutation** of a vertex near the shape\'s boundary can easily push an edge outside the irregular contour (`Valid = 0`).\n' +
                  '   - **Triangle-swap crossover** IS closed for `Valid(T_i) = 1` individually (every inherited valid triangle stays valid!), **though** combining two valid triangles from different parents may introduce new **overlapping** area.\n\n' +
                  '**Methods to avoid / alleviate these issues:**\n' +
                  '- **Restrict crossover cut points to triangle boundaries** (block-aligned crossover): guarantees 100% preservation of valid triangles.\n' +
                  '- **Clamping + Repair/Rejection on mutation:** Clamp to $[x_1, x_2] \\times [y_1, y_2]$; if a mutated triangle becomes invalid (`Valid = 0`), either shrink it toward its centroid / last valid position, reduce step size $\\sigma$ adaptively, or re-attempt mutation up to $k$ tries before discarding.\n' +
                  '- **Discard/Penalize invalid triangles smoothly:** The fitness factor $m/n$ already penalizes invalid triangles, and adding a small repair/local-shrink step prevents wasting evaluations on $m = 0$ individuals.',
                result:
                  'Operators are closed wrt the bounding box (with clamping), but arithmetical/vertex-level crossover and mutation are NOT closed wrt the non-convex shape; mitigated via triangle-aligned crossover, clamping, and repair/shrinking.',
              },
            ],
            finalAnswer:
              'While triangle-swap and arithmetical crossover are closed wrt the bounding rectangle (and Gaussian mutation is closed once clamped), **vertex-level crossover, arithmetical crossover, and mutation are NOT closed wrt the irregular non-convex shape** — they can turn valid triangles invalid (`Valid = 0`) or degenerate. Remedies: (1) use **triangle-aligned crossover** so valid triangles are never split, (2) **clamp** mutated coordinates to $[x_1, x_2] \\times [y_1, y_2]$, and (3) apply **repair/shrinking** (or bounded re-sampling) whenever a mutated triangle fails `Valid`.',
          },
        ],
      },
    ],
  },
];

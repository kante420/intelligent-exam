import { ProblemCollection } from '../../types';

export const EX_TO_SUBMIT_2122: ProblemCollection = {
  id: 'ex-to-submit-2122',
  kind: 'exercise',
  title: 'Problems to Submit (2021/2022)',
  subtitle: 'Complete 13-Problem Portfolio Across Search, Games, RL, Metaheuristics, RBS & ML',
  year: '2021/2022',
  sourceFile: 'ProblemsToSubmit2122-SSII-EN.pdf',
  description:
    'Full 13-problem coursework portfolio from Intelligent Systems (2021/2022, UCLM), covering uninformed and heuristic search, alpha-beta pruning, multiplayer minimax, MDPs and Q-learning, local search and genetic algorithms, forward/backward-chaining rule-based systems (legacy L9 syllabus), and decision tree learning with Laplace post-pruning.',
  problems: [
    // =========================================================================
    // PROBLEM 1
    // =========================================================================
    {
      id: 'pts2122-p1',
      number: 'Problem 1',
      title: 'Directed Graph Search (BFS, UCS, DFS, IDS, A*) & Heuristic Analysis',
      topics: [
        'BFS',
        'Uniform-Cost Search',
        'DFS',
        'Iterative Deepening',
        'A* Search',
        'Admissibility',
        'Consistency',
      ],
      unitIds: ['unit-2', 'unit-3'],
      crossRef:
        'Also appeared in the January 2021 Exam (Q.1); this portfolio version adds part (d) Iterative Deepening DFS (IDS) in Tree Search.',
      statement:
        'Consider the directed graph shown below, where each node represents a state (initial state $S$, goal state $G$), edges are labelled with their step costs, and the blue value next to each node is its heuristic estimate $h(n)$:\n\n' +
        '- **Directed edges**: $S \\to A\\ (1)$, $S \\to G\\ (12)$, $A \\to B\\ (3)$, $A \\to C\\ (1)$, $B \\to D\\ (3)$, $C \\to D\\ (1)$, $C \\to G\\ (2)$, $D \\to G\\ (3)$.\n' +
        '- **Heuristic values**: $h(S)=4$, $h(A)=2$, $h(B)=6$, $h(C)=1$, $h(D)=3$, $h(G)=0$.\n\n' +
        '**Conventions**: Successors are generated in **alphabetical order**. Ties in the open list are broken by selecting the **oldest node** (smallest generation number). Goal testing and repeated-state checks (in Graph Search) take place upon **extraction** from `open`.',
      figures: [
        {
          src: '/figures/exercises/pts2122_p1_graph.png',
          caption: 'Directed weighted graph with heuristic values h(n) for Problem 1.',
        },
      ],
      subQuestions: [
        {
          id: 'pts2122-p1a',
          label: '(a) Breadth-First Search in Graph Search',
          prompt:
            'Apply Breadth-First Search (BFS) in Graph Search. Show the annotated search tree, solution, depth, cost, and generated/explored/expanded node counts.',
          steps: [
            {
              title: 'FIFO Queue Execution Trace (Graph Search)',
              methodUsed: 'BFS (Graph Search)',
              unitRef: 'unit-2',
              formula: 'f(n) = \\text{depth}(n), \\quad \\text{open} = \\text{FIFO queue}',
              explanation:
                'BFS expands the shallowest open node first. Because goal testing occurs upon **extraction** (course convention), `G3` is not accepted when generated from `S1`; `A2` is extracted and expanded before `G3` is extracted.',
              table: {
                caption: 'BFS (Graph Search) Step-by-Step Trace',
                headers: ['Step', 'Extracted', 'Action / Status', 'Generated Successors', 'Explored Set', 'Open Queue (Front → Back)'],
                rows: [
                  ['0', '—', 'Initialize root', 'S1 (g=0, d=0)', '∅', '[S1]'],
                  ['1', 'S1', 'Expand S1', 'A2 (g=1, d=1), G3 (g=12, d=1)', '{S}', '[A2, G3]'],
                  ['2', 'A2', 'Expand A2', 'B4 (g=4, d=2), C5 (g=2, d=2)', '{S, A}', '[G3, B4, C5]'],
                  ['3', 'G3', 'GOAL TEST = TRUE', '—', '{S, A}', '[B4, C5]'],
                ],
              },
              diagram:
                '        (S1) [g=0, d=0]\n' +
                '       /                \\\n' +
                '  (A2) [g=1, d=1]     [G3] [g=12, d=1]  <-- GOAL!\n' +
                '   /        \\\n' +
                ' B4 [g=4]  C5 [g=2]\n\n' +
                'Legend: (Node) = expanded, [Node] = goal extracted, plain = open',
              result: 'Solution: $S \\to G$, Depth $= 1$, Cost $= 12$ (suboptimal because edge costs are unequal).',
            },
          ],
          finalAnswer:
            '**Solution**: $S \\to G$ | **Depth**: $1$ | **Cost**: $12$ | **Generated**: $5$ (`S1..C5`) | **Explored**: $3$ (`S1, A2, G3`) | **Expanded**: $2$ (`S1, A2`).',
        },
        {
          id: 'pts2122-p1b',
          label: '(b) Uniform-Cost Search in Graph Search',
          prompt:
            'Apply Uniform-Cost Search (UCS) in Graph Search. Report solution, depth, cost, and node counts.',
          steps: [
            {
              title: 'Priority Queue Ordered by Path Cost g(n)',
              methodUsed: 'UCS (Graph Search)',
              unitRef: 'unit-2',
              formula: 'f(n) = g(n), \\quad \\text{ties broken by oldest generation index}',
              explanation:
                'UCS extracts the node with minimum accumulated cost $g(n)$. Watch the critical tie at Step 5: `B4 (g=4)` and `G7 (g=4)` have the same cost $4$, so **oldest-node tie-breaking** extracts `B4` before `G7`!',
              table: {
                caption: 'UCS (Graph Search) Step-by-Step Trace',
                headers: ['Step', 'Extracted', 'g(n)', 'Action', 'Generated', 'Explored Set', 'Open PQ (sorted by g, id)'],
                rows: [
                  ['1', 'S1', '0', 'Expand', 'A2(1), G3(12)', '{S}', '[A2(1), G3(12)]'],
                  ['2', 'A2', '1', 'Expand', 'B4(4), C5(2)', '{S, A}', '[C5(2), B4(4), G3(12)]'],
                  ['3', 'C5', '2', 'Expand', 'D6(3), G7(4)', '{S, A, C}', '[D6(3), B4(4), G7(4), G3(12)]'],
                  ['4', 'D6', '3', 'Expand', 'G8(6)', '{S, A, C, D}', '[B4(4), G7(4), G8(6), G3(12)]'],
                  ['5', 'B4', '4', 'Expand (tie: 4 < 7)', 'D9(7)', '{S, A, C, D, B}', '[G7(4), G8(6), D9(7), G3(12)]'],
                  ['6', 'G7', '4', 'GOAL!', '—', '{S, A, C, D, B}', '[G8(6), D9(7), G3(12)]'],
                ],
              },
              diagram:
                '           (S1, g=0)\n' +
                '          /          \\\n' +
                '     (A2, g=1)       G3(g=12)\n' +
                '     /       \\\n' +
                '(B4, g=4)   (C5, g=2)\n' +
                '   |         /      \\\n' +
                ' D9(g=7) (D6, g=3)  [G7, g=4] <-- GOAL!\n' +
                '            |\n' +
                '         G8(g=6)',
              result: 'Optimal solution found: $S \\to A \\to C \\to G$ with cost $4$.',
            },
          ],
          finalAnswer:
            '**Solution**: $S \\to A \\to C \\to G$ | **Depth**: $3$ | **Cost**: $4$ | **Generated**: $9$ (`S1..D9`) | **Explored**: $6$ (`S1, A2, C5, D6, B4, G7`) | **Expanded**: $5$ (`S1, A2, C5, D6, B4`).',
        },
        {
          id: 'pts2122-p1c',
          label: '(c) Depth-First Search in Tree Search',
          prompt:
            'Apply Depth-First Search (DFS) in Tree Search. Report solution, depth, cost, and node counts.',
          steps: [
            {
              title: 'LIFO Stack Trace (Alphabetical Left-to-Right Expansion)',
              methodUsed: 'DFS (Tree Search)',
              unitRef: 'unit-2',
              formula: 'f(n) = -\\text{depth}(n), \\quad \\text{successors prepended in alphabetical order}',
              explanation:
                'Following the UCLM course convention, successors generated in alphabetical order are prepended to the front of `open` preserving alphabetical order (so the alphabetically first child is always extracted next, matching recursive left-to-right DFS).',
              table: {
                caption: 'DFS (Tree Search) Step-by-Step Trace',
                headers: ['Step', 'Extracted', 'g(n), d', 'Generated', 'Open Stack (Top → Bottom)'],
                rows: [
                  ['1', 'S1', 'g=0, d=0', 'A2(1), G3(12)', '[A2, G3]'],
                  ['2', 'A2', 'g=1, d=1', 'B4(4), C5(2)', '[B4, C5, G3]'],
                  ['3', 'B4', 'g=4, d=2', 'D6(7)', '[D6, C5, G3]'],
                  ['4', 'D6', 'g=7, d=3', 'G7(10)', '[G7, C5, G3]'],
                  ['5', 'G7', 'g=10, d=4', 'GOAL!', '[C5, G3]'],
                ],
              },
              diagram:
                '      (S1, g=0)\n' +
                '      /       \\\n' +
                '  (A2, g=1)   G3(g=12)\n' +
                '   /      \\\n' +
                '(B4, g=4) C5(g=2)\n' +
                '   |\n' +
                '(D6, g=7)\n' +
                '   |\n' +
                '[G7, g=10] <-- GOAL!',
              result: 'DFS finds $S \\to A \\to B \\to D \\to G$ (cost $10$, depth $4$; non-optimal).',
            },
          ],
          finalAnswer:
            '**Solution**: $S \\to A \\to B \\to D \\to G$ | **Depth**: $4$ | **Cost**: $10$ | **Generated**: $7$ (`S1..G7`) | **Explored**: $5$ (`S1, A2, B4, D6, G7`) | **Expanded**: $4$ (`S1, A2, B4, D6`).',
        },
        {
          id: 'pts2122-p1d',
          label: '(d) Iterative Deepening DFS (IDS) in Tree Search',
          prompt:
            'Apply Iterative Deepening Depth-First Search (IDS) in Tree Search. Show each depth-limited iteration and cumulative node counts.',
          steps: [
            {
              title: 'Iteration l = 0 (DLS with limit 0)',
              methodUsed: 'Depth-Limited Search (l = 0)',
              unitRef: 'unit-2',
              explanation:
                'Generate `S1` (depth 0). Extract `S1`: not goal, and $\\text{depth}(S1) = 0 = l$, so it is **not expanded** and returns `cutoff`.',
              diagram: 'l = 0:  S1 (g=0, d=0)  -- [cutoff at limit 0]\n  Gen = 1, Explored = 1 (S1), Expanded = 0',
              result: 'Result: `cutoff`. Counts for $l=0$: Generated $= 1$, Explored $= 1$, Expanded $= 0$.',
            },
            {
              title: 'Iteration l = 1 (DLS with limit 1)',
              methodUsed: 'Depth-Limited Search (l = 1)',
              unitRef: 'unit-2',
              explanation:
                'Restart from root `S1`. Expand `S1` (depth $0 < 1$) generating `A2 (g=1, d=1)` and `G3 (g=12, d=1)`. Extract `A2`: not goal, depth $1 = l \\implies$ cutoff (not expanded). Extract `G3`: **GOAL!**',
              diagram:
                'l = 1:        (S1, g=0, d=0)\n' +
                '              /            \\\n' +
                '     A2 (g=1, d=1)     [G3, g=12, d=1] <-- GOAL!\n' +
                '     [depth limit 1]\n' +
                '  Gen = 3, Explored = 3 (S1, A2, G3), Expanded = 1 (S1)',
              result:
                'Cumulative totals across $l=0$ and $l=1$: Generated $= 1+3=4$, Explored $= 1+3=4$, Expanded $= 0+1=1$.',
            },
          ],
          finalAnswer:
            '**Solution**: $S \\to G$ | **Depth**: $1$ | **Cost**: $12$ | **Cumulative Totals**: Generated $= 4$ ($1+3$), Explored $= 4$ ($1+3$), Expanded $= 1$ ($0+1$).',
        },
        {
          id: 'pts2122-p1e',
          label: '(e) A* in Tree Search',
          prompt:
            'Apply A* in Tree Search using the given heuristic $h(n)$. Show $g(n)$, $h(n)$, $f(n)=g(n)+h(n)$, search tree, and node counts.',
          steps: [
            {
              title: 'Priority Queue Ordered by f(n) = g(n) + h(n)',
              methodUsed: 'A* (Tree Search)',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n)',
              explanation:
                'Notice that at Step 1, $f(S1) = 0 + 4 = 4$, while its child `A2` has $f(A2) = 1 + 2 = 3 < 4$ ($f$ decreases along $S \\to A$, anticipating the inconsistency in part (f)!). Because Tree-Search A* only requires admissibility for optimality, it still finds the optimal path.',
              table: {
                caption: 'A* (Tree Search) Step-by-Step Trace',
                headers: ['Step', 'Extracted', 'g + h = f', 'Generated Successors (g + h = f)', 'Open PQ (sorted by f, id)'],
                rows: [
                  ['1', 'S1', '0 + 4 = 4', 'A2 (1+2=3), G3 (12+0=12)', '[A2(3), G3(12)]'],
                  ['2', 'A2', '1 + 2 = 3', 'B4 (4+6=10), C5 (2+1=3)', '[C5(3), B4(10), G3(12)]'],
                  ['3', 'C5', '2 + 1 = 3', 'D6 (3+3=6), G7 (4+0=4)', '[G7(4), D6(6), B4(10), G3(12)]'],
                  ['4', 'G7', '4 + 0 = 4', 'GOAL!', '[D6(6), B4(10), G3(12)]'],
                ],
              },
              diagram:
                '         (S1: g=0, h=4, f=4)\n' +
                '         /                  \\\n' +
                '   (A2: 1+2=3)           G3 (12+0=12)\n' +
                '    /        \\\n' +
                'B4(4+6=10)  (C5: 2+1=3)\n' +
                '             /        \\\n' +
                '        D6(3+3=6)   [G7: 4+0=4] <-- GOAL!',
              result: 'Optimal path $S \\to A \\to C \\to G$ (cost $4$) found with only $3$ expansions.',
            },
          ],
          finalAnswer:
            '**Solution**: $S \\to A \\to C \\to G$ | **Depth**: $3$ | **Cost**: $4$ | **Generated**: $7$ (`S1..G7`) | **Explored**: $4$ (`S1, A2, C5, G7`) | **Expanded**: $3$ (`S1, A2, C5`).',
        },
        {
          id: 'pts2122-p1f',
          label: '(f) Admissibility, Consistency & Improved Heuristic',
          prompt:
            '(i) Is the given heuristic admissible? (ii) Is it consistent? (iii) Provide a valid admissible and consistent heuristic.',
          steps: [
            {
              title: '(i) Admissibility Check: h(n) ≤ h*(n)',
              methodUsed: 'Admissibility Definition',
              unitRef: 'unit-3',
              formula: '\\forall n,\\quad h(n) \\le h^*(n)',
              explanation:
                'Compute the exact optimal remaining cost $h^*(n)$ from every state to $G$ by working backwards from $G$:',
              table: {
                caption: 'Admissibility Verification',
                headers: ['State n', 'Optimal Path to G', 'True Cost h*(n)', 'Given h(n)', 'h(n) ≤ h*(n)?'],
                rows: [
                  ['G', 'G', '0', '0', 'Yes (0 ≤ 0)'],
                  ['D', 'D → G', '3', '3', 'Yes (3 ≤ 3)'],
                  ['C', 'C → G', '2', '1', 'Yes (1 ≤ 2)'],
                  ['B', 'B → D → G', '3 + 3 = 6', '6', 'Yes (6 ≤ 6)'],
                  ['A', 'A → C → G', '1 + 2 = 3', '2', 'Yes (2 ≤ 3)'],
                  ['S', 'S → A → C → G', '1 + 1 + 2 = 4', '4', 'Yes (4 ≤ 4)'],
                ],
              },
              result: '**YES**, the heuristic is **admissible** because $h(n) \\le h^*(n)$ holds for every state.',
            },
            {
              title: '(ii) Consistency (Monotonicity) Check: h(u) ≤ c(u, v) + h(v)',
              methodUsed: 'Triangle Inequality',
              unitRef: 'unit-3',
              formula: '\\forall (u, v) \\in E,\\quad h(u) \\le c(u, v) + h(v)',
              explanation: 'Check the triangle inequality on every directed edge:',
              table: {
                caption: 'Consistency Verification Across All 8 Edges',
                headers: ['Edge (u → v)', 'c(u, v)', 'h(u)', 'c(u, v) + h(v)', 'Consistent?'],
                rows: [
                  ['S → A', '1', '4', '1 + 2 = 3', 'NO (4 > 3) ✗'],
                  ['S → G', '12', '4', '12 + 0 = 12', 'Yes (4 ≤ 12)'],
                  ['A → B', '3', '2', '3 + 6 = 9', 'Yes (2 ≤ 9)'],
                  ['A → C', '1', '2', '1 + 1 = 2', 'Yes (2 ≤ 2)'],
                  ['B → D', '3', '6', '3 + 3 = 6', 'Yes (6 ≤ 6)'],
                  ['C → D', '1', '1', '1 + 3 = 4', 'Yes (1 ≤ 4)'],
                  ['C → G', '2', '1', '2 + 0 = 2', 'Yes (1 ≤ 2)'],
                  ['D → G', '3', '3', '3 + 0 = 3', 'Yes (3 ≤ 3)'],
                ],
              },
              result: '**NO**, $h$ is **not consistent** because edge $S \\to A$ violates $h(S) \\le c(S, A) + h(A)$ ($4 > 1 + 2 = 3$).',
            },
            {
              title: '(iii) Constructing an Admissible & Consistent Heuristic h\'(n)',
              methodUsed: 'Repairing the Violating Edge',
              unitRef: 'unit-3',
              explanation:
                'Since the answer to (ii) is **no**, we must provide a heuristic $h\'$ that is both admissible and consistent. Two clean options:\n' +
                '- **Option 1 (minimal fix — reduce $h(S)$ from $4$ to $3$)**: $h\'(S)=3, h\'(A)=2, h\'(B)=6, h\'(C)=1, h\'(D)=3, h\'(G)=0$. Now $h\'(S) = 3 \\le c(S, A) + h\'(A) = 1 + 2 = 3$, and all other edges already hold!\n' +
                '- **Option 2 (perfect / maximally informed heuristic $h^*$)**: $h\'(S)=4, h\'(A)=3, h\'(B)=6, h\'(C)=2, h\'(D)=3, h\'(G)=0$. Every edge satisfies $h^*(u) \\le c(u, v) + h^*(v)$ by Bellman optimality, and $h^*(n) \\le h^*(n)$ trivially.',
              result:
                'For example, $h\'(S)=3, h\'(A)=2, h\'(B)=6, h\'(C)=1, h\'(D)=3, h\'(G)=0$ (or exact $h^*$ with $h\'(S)=4, h\'(A)=3, h\'(B)=6, h\'(C)=2, h\'(D)=3, h\'(G)=0$) is both **admissible** and **consistent**.',
            },
          ],
          finalAnswer:
            '**(i) Admissible?** Yes ($h(n) \\le h^*(n)$ for all $n$). **(ii) Consistent?** No ($S \\to A$ fails: $4 > 1 + 2 = 3$). **(iii) Admissible & Consistent Heuristic**: $h\'(S)=3, h\'(A)=2, h\'(B)=6, h\'(C)=1, h\'(D)=3, h\'(G)=0$ (or $h^*$ itself: $4, 3, 6, 2, 3, 0$).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 2
    // =========================================================================
    {
      id: 'pts2122-p2',
      number: 'Problem 2',
      title: 'Labyrinth Navigation: Formalization, Uninformed & Informed Search',
      topics: [
        'Problem Formulation',
        'DFS Tree vs Graph',
        'BFS',
        'Manhattan Heuristic',
        'Greedy Best-First',
        'A* Search',
      ],
      unitIds: ['unit-2', 'unit-3'],
      crossRef:
        'Also appeared in the June 2021 Exam (Q.1); this portfolio version adds part (d) BFS in Graph Search and part (f) Greedy Best-First Search in Graph Search.',
      statement:
        'A robot agent must exit the $4 \\times 3$ labyrinth shown below (columns $a, b, c, d$; rows $1, 2, 3$, with exit cell $(b, 0)$ immediately above $(b, 1)$). The robot starts at $(c, 3)$ and can move **right ($\\to$)**, **down ($\\downarrow$)**, **left ($\\leftarrow$)**, and **up ($\\uparrow$)** with uniform cost $1$ per step; moves blocked by a wall are not eligible.\n\n' +
        '**Conventions**: Test applicable moves strictly in the order $(\\to, \\downarrow, \\leftarrow, \\uparrow)$. Break ties in `open` by choosing the **oldest node** (smallest generation index).',
      figures: [
        {
          src: '/figures/exercises/pts2122_p2_labyrinth.png',
          caption: 'Labyrinth map (left) with initial robot location (c, 3), exit at (b, 0), and movement examples (right).',
        },
      ],
      subQuestions: [
        {
          id: 'pts2122-p2a',
          label: '(a) State-Space Search Formalization',
          prompt:
            'Formalize the labyrinth problem: states, initial state, actions, successor function, goal test, and path cost.',
          steps: [
            {
              title: 'Six Formal Components of the Search Problem',
              methodUsed: 'State-Space Formalization',
              unitRef: 'unit-2',
              explanation:
                '1. **State Space $S$**: Coordinates $(col, row)$ identifying the robot\'s cell, with $col \\in \\{a, b, c, d\\}$ and $row \\in \\{1, 2, 3\\}$, plus the exit state $(b, 0)$ (13 reachable states).\n' +
                '2. **Initial State**: $s_0 = (c, 3)$.\n' +
                '3. **Actions**: $A = \\{\\to, \\downarrow, \\leftarrow, \\uparrow\\}$, applicable only when no wall blocks the corresponding border of the current cell.\n' +
                '4. **Successor Function** $\\text{Result}((col, row), a)$: Shifts $col$ by $+1$ ($\\to$) or $-1$ ($\\leftarrow$), or shifts $row$ by $+1$ ($\\downarrow$) or $-1$ ($\\uparrow$), generated in the fixed order $(\\to, \\downarrow, \\leftarrow, \\uparrow)$.\n' +
                '5. **Goal Test**: $\\text{TestGoal}(s) \\iff s = (b, 0)$ (the robot has exited the labyrinth through the opening above $(b, 1)$).\n' +
                '6. **Path Cost**: Additive uniform step cost $c(s, a, s\') = 1$ for every move; total cost $g(n) = \\text{depth}(n)$.',
              table: {
                caption: 'Complete Legal Successor Table (in exact order →, ↓, ←, ↑)',
                headers: ['State', 'Legal Successors', 'State', 'Legal Successors', 'State', 'Legal Successors'],
                rows: [
                  ['a1', '→ b1', 'b2', '→ c2, ↑ b1', 'a3', '→ b3, ↑ a2'],
                  ['b1', '↓ b2, ← a1, ↑ b0', 'c2', '→ d2, ← b2', 'b3', '→ c3, ← a3'],
                  ['c1', '→ d1', 'd2', '↓ d3, ← c2, ↑ d1', 'c3', '→ d3, ← b3'],
                  ['d1', '↓ d2, ← c1', 'a2', '↓ a3', 'd3', '← c3, ↑ d2'],
                ],
              },
              result: '13-state undirected grid graph rooted at $(c, 3)$ with unique goal $(b, 0)$.',
            },
          ],
          finalAnswer:
            'States $(col, row) \\in (\\{a..d\\}\\times\\{1..3\\})\\cup\\{(b,0)\\}$, Initial $(c,3)$, Actions $\\{\\to,\\downarrow,\\leftarrow,\\uparrow\\}$ when unobstructed, Goal $(b,0)$, Path cost $= 1$ per step.',
        },
        {
          id: 'pts2122-p2b',
          label: '(b) Depth-First Search in Tree Search',
          prompt: 'Apply DFS in Tree Search and explain the outcome.',
          steps: [
            {
              title: 'Infinite Cycle in Tree-Search DFS',
              methodUsed: 'DFS (Tree Search)',
              unitRef: 'unit-2',
              explanation:
                'Because Tree Search maintains **no explored set**, and the move order $(\\to, \\downarrow, \\leftarrow, \\uparrow)$ puts $\\to$ first at `(c,3)` and $\\leftarrow$ first at `(d,3)`, DFS oscillates forever between `(c,3)` and `(d,3)`!',
              diagram:
                '  (c3#1)\n' +
                '   /    \\\n' +
                '(d3#2)  b3#3\n' +
                '  /  \\\n' +
                '(c3#4) d2#5\n' +
                '  /  \\\n' +
                '(d3#6) b3#7\n' +
                '  /  \\\n' +
                '(c3#8) d2#9  --> repeats (c3 -> d3 -> c3 -> ...) infinitely!',
              result: '**No solution found** — Tree-Search DFS is **incomplete** on cyclic state spaces.',
            },
          ],
          finalAnswer:
            '**Result**: Infinite loop `(c,3) → (d,3) → (c,3) → (d,3) → ...` (never terminates; Generated, Explored, Expanded $\\to \\infty$). Illustrates why DFS in Tree Search is **not complete** in graphs with cycles.',
        },
        {
          id: 'pts2122-p2c',
          label: '(c) Depth-First Search in Graph Search',
          prompt: 'Apply DFS in Graph Search. Show the search tree, solution, depth, cost, and node counts.',
          steps: [
            {
              title: 'DFS with Explored-Set Duplicate Elimination',
              methodUsed: 'DFS (Graph Search)',
              unitRef: 'unit-2',
              explanation:
                'With Graph Search, repeated states extracted from `open` are marked as closed paths (`==`) and not expanded, breaking the `(c3, d3)` cycle and letting DFS advance along the corridor to `(b,0)`.',
              table: {
                caption: 'DFS (Graph Search) Execution Trace',
                headers: ['Step', 'Extracted', 'Status', 'Generated Successors', 'Open Stack (Top → Bottom)'],
                rows: [
                  ['1', 'c3#1', 'Expand', 'd3#2[→], b3#3[←]', '[d3#2, b3#3]'],
                  ['2', 'd3#2', 'Expand', 'c3#4[←], d2#5[↑]', '[c3#4, d2#5, b3#3]'],
                  ['3', 'c3#4', 'Closed (c3∈exp)', '—', '[d2#5, b3#3]'],
                  ['4', 'd2#5', 'Expand', 'd3#6[↓], c2#7[←], d1#8[↑]', '[d3#6, c2#7, d1#8, b3#3]'],
                  ['5', 'd3#6', 'Closed', '—', '[c2#7, d1#8, b3#3]'],
                  ['6', 'c2#7', 'Expand', 'd2#9[→], b2#10[←]', '[d2#9, b2#10, d1#8, b3#3]'],
                  ['7', 'd2#9', 'Closed', '—', '[b2#10, d1#8, b3#3]'],
                  ['8', 'b2#10', 'Expand', 'c2#11[→], b1#12[↑]', '[c2#11, b1#12, d1#8, b3#3]'],
                  ['9', 'c2#11', 'Closed', '—', '[b1#12, d1#8, b3#3]'],
                  ['10', 'b1#12', 'Expand', 'b2#13[↓], a1#14[←], b0#15[↑]', '[b2#13, a1#14, b0#15, d1#8, b3#3]'],
                  ['11', 'b2#13', 'Closed', '—', '[a1#14, b0#15, d1#8, b3#3]'],
                  ['12', 'a1#14', 'Expand', 'b1#16[→]', '[b1#16, b0#15, d1#8, b3#3]'],
                  ['13', 'b1#16', 'Closed', '—', '[b0#15, d1#8, b3#3]'],
                  ['14', 'b0#15', 'GOAL!', '—', '[d1#8, b3#3]'],
                ],
              },
              diagram:
                '(c3#1)─→(d3#2)─↑(d2#5)─←(c2#7)─←(b2#10)─↑(b1#12)─↑[b0#15] GOAL!\n' +
                '  │       │       ├──↓d3#6== ├──→d2#9==   ├──→c2#11== ├──↓b2#13==\n' +
                '  └←b3#3  └←c3#4== └──↑d1#8  │            │           └──←(a1#14)─→b1#16==',
              result: 'Finds `(c3) → (d3) → (d2) → (c2) → (b2) → (b1) → (b0)` (moves `→ ↑ ← ← ↑ ↑`) of depth/cost $6$.',
            },
          ],
          finalAnswer:
            '**Solution**: `c3 → d3 → d2 → c2 → b2 → b1 → b0` (`→, ↑, ←, ←, ↑, ↑`) | **Depth**: $6$ | **Cost**: $6$ | **Generated**: $16$ | **Explored**: $14$ | **Expanded**: $7$.',
        },
        {
          id: 'pts2122-p2d',
          label: '(d) Breadth-First Search in Graph Search',
          prompt: 'Apply BFS in Graph Search. Report solution, depth, cost, and node counts.',
          steps: [
            {
              title: 'Level-by-Level BFS (Graph Search) Trace',
              methodUsed: 'BFS (Graph Search)',
              unitRef: 'unit-2',
              explanation:
                'BFS explores all states at depth $d$ before depth $d+1$ using a FIFO queue. Because goal testing is at extraction, `a1#22` (also at depth 6, generated right before `b0#23`) is expanded before `b0#23` is extracted!',
              table: {
                caption: 'BFS (Graph Search) Expansion Summary by Depth',
                headers: ['Depth', 'Expanded Nodes (order)', 'Closed Duplicates Extracted', 'Nodes Generated'],
                rows: [
                  ['0', 'c3#1', '—', 'd3#2, b3#3'],
                  ['1', 'd3#2, b3#3', '—', 'c3#4, d2#5; c3#6, a3#7'],
                  ['2', 'd2#5, a3#7', 'c3#4, c3#6', 'd3#8, c2#9, d1#10; b3#11, a2#12'],
                  ['3', 'c2#9, d1#10, a2#12', 'd3#8, b3#11', 'd2#13, b2#14; d2#15, c1#16; a3#17'],
                  ['4', 'b2#14, c1#16', 'd2#13, d2#15, a3#17', 'c2#18, b1#19; d1#20'],
                  ['5', 'b1#19', 'c2#18, d1#20', 'b2#21, a1#22, b0#23'],
                  ['6', 'a1#22 (then GOAL b0#23!)', 'b2#21', 'b1#24 (from a1#22)'],
                ],
              },
              result:
                'Explored all 12 maze cells plus 10 duplicate extractions + goal `b0#23`: Generated $= 24$, Explored $= 23$, Expanded $= 12$.',
            },
          ],
          finalAnswer:
            '**Solution**: `c3 → d3 → d2 → c2 → b2 → b1 → b0` (`→, ↑, ←, ←, ↑, ↑`) | **Depth**: $6$ | **Cost**: $6$ (optimal) | **Generated**: $24$ | **Explored**: $23$ | **Expanded**: $12$.',
        },
        {
          id: 'pts2122-p2e',
          label: '(e) Admissible & Consistent Heuristic',
          prompt:
            'Propose a reasonable heuristic for this labyrinth and rigorously justify that it is both admissible and consistent.',
          steps: [
            {
              title: 'Manhattan Distance to the Exit (b, 0)',
              methodUsed: 'Relaxed-Problem Heuristic',
              unitRef: 'unit-3',
              formula: 'h(col, row) = |col - b| + |row - 0|, \\quad (a=1,\\, b=2,\\, c=3,\\, d=4)',
              explanation:
                'Map columns $a, b, c, d$ to integers $1, 2, 3, 4$. The **Manhattan ($L_1$) distance** to $(b, 0)$ is the exact optimal path length in the **relaxed problem** where all internal walls are removed (4-directional unit-cost grid moves).\n\n' +
                '- **Admissibility ($h(n) \\le h^*(n)$)**: Adding walls only restricts legal moves, so the shortest path in the real labyrinth can never be shorter than the shortest wall-free grid path: $h(n) \\le h^*(n)$, and $h(b, 0) = 0$.\n' +
                '- **Consistency ($h(n) \\le c(n, a, n\') + h(n\')$)**: Every legal action changes either $col$ or $row$ by exactly $\\pm 1$ (never both) with step cost $c = 1$. Therefore $|h(n) - h(n\')| = 1$, which implies $h(n) \\le 1 + h(n\')$ for every transition.',
              table: {
                caption: 'Manhattan Distance h(s) to Exit (b, 0)',
                headers: ['Row \\ Col', 'a (1)', 'b (2)', 'c (3)', 'd (4)'],
                rows: [
                  ['0 (exit)', '—', 'h(b0) = 0', '—', '—'],
                  ['1', 'h(a1) = 2', 'h(b1) = 1', 'h(c1) = 2', 'h(d1) = 3'],
                  ['2', 'h(a2) = 3', 'h(b2) = 2', 'h(c2) = 3', 'h(d2) = 4'],
                  ['3', 'h(a3) = 4', 'h(b3) = 3', 'h(c3) = 4', 'h(d3) = 5'],
                ],
              },
              result: 'Manhattan distance $h(col, row) = |col - 2| + row$ is both **admissible** and **consistent**.',
            },
          ],
          finalAnswer:
            '**Heuristic**: Manhattan distance $h(col, row) = |col - b| + |row - 0|$ (with $a=1, b=2, c=3, d=4$). **Admissible** (exact cost of the wall-free relaxed problem, so $h(n) \\le h^*(n)$) and **consistent** (every unit step changes $h$ by $\\pm 1$, so $h(n) \\le 1 + h(n\')$).',
        },
        {
          id: 'pts2122-p2f',
          label: '(f) Greedy Best-First Search (Graph Search) & Suitability Analysis',
          prompt:
            'Apply Greedy Best-First Search in Graph Search using Manhattan distance. Is this labyrinth a good example for Greedy Best-First?',
          steps: [
            {
              title: 'GBFS Trace Ordered by h(n) Alone',
              methodUsed: 'Greedy Best-First (Graph Search)',
              unitRef: 'unit-3',
              formula: 'f(n) = h(n), \\quad \\text{ties broken by oldest node}',
              explanation:
                'Starting at `c3#1 (h=4)`, GBFS compares `d3#2 (h=5)` vs `b3#3 (h=3)` and greedily heads **left** into `b3 → a3 → a2`, falling straight into a dead end because the heuristic ignores walls! Only after exhausting the dead end does it extract `d3#2 (h=5)` and then march straight to the exit.',
              table: {
                caption: 'GBFS (Graph Search) Trace',
                headers: ['Step', 'Extracted', 'h(n)', 'Action', 'Generated (h)'],
                rows: [
                  ['1', 'c3#1', '4', 'Expand', 'd3#2(5), b3#3(3)'],
                  ['2', 'b3#3', '3', 'Expand', 'c3#4(4), a3#5(4)'],
                  ['3', 'c3#4', '4', 'Closed', '—'],
                  ['4', 'a3#5', '4', 'Expand', 'b3#6(3), a2#7(3)'],
                  ['5', 'b3#6', '3', 'Closed', '—'],
                  ['6', 'a2#7', '3', 'Expand', 'a3#8(4)'],
                  ['7', 'a3#8', '4', 'Closed', '—'],
                  ['8', 'd3#2', '5', 'Expand', 'c3#9(4), d2#10(4)'],
                  ['9', 'c3#9', '4', 'Closed', '—'],
                  ['10', 'd2#10', '4', 'Expand', 'd3#11(5), c2#12(3), d1#13(3)'],
                  ['11', 'c2#12', '3', 'Expand (tie 12<13)', 'd2#14(4), b2#15(2)'],
                  ['12', 'b2#15', '2', 'Expand', 'c2#16(3), b1#17(1)'],
                  ['13', 'b1#17', '1', 'Expand', 'b2#18(2), a1#19(2), b0#20(0)'],
                  ['14', 'b0#20', '0', 'GOAL!', '—'],
                ],
              },
              result: 'Generated $= 20$, Explored $= 14$, Expanded $= 9$; solution `c3→d3→d2→c2→b2→b1→b0` (cost $6$).',
            },
            {
              title: 'Is This a Good Problem for Greedy Best-First Search?',
              methodUsed: 'Algorithm Critique',
              unitRef: 'unit-3',
              explanation:
                '**No (as a general strategy for labyrinths)** — although GBFS happens to find the unique path of cost $6$ here with fewer expansions ($9$) than BFS ($12$) or A* ($11$), it is **misled immediately** into the left dead-end `(b3 → a3 → a2)` because Manhattan distance decreases toward the exit across a solid wall. In larger labyrinths with U-shaped obstacles and multiple exits/paths, GBFS can waste massive effort exploring traps near the goal and is **not optimal** (it ignores accumulated cost $g(n)$).',
              result: 'No: wall-induced local minima (dead ends) mislead GBFS, and GBFS offers no optimality guarantee.',
            },
          ],
          finalAnswer:
            '**Solution**: `c3 → d3 → d2 → c2 → b2 → b1 → b0` | **Depth**: $6$ | **Cost**: $6$ | **Generated**: $20$ | **Explored**: $14$ | **Expanded**: $9$. **Suitability**: **No** — labyrinths with walls create dead-end traps that lure GBFS away from the true route, and GBFS does not guarantee optimal paths.',
        },
        {
          id: 'pts2122-p2g',
          label: '(g) A* in Graph Search',
          prompt:
            'Apply A* in Graph Search using Manhattan distance. Show the trace, solution, depth, cost, and node counts.',
          steps: [
            {
              title: 'A* (Graph Search) Trace Ordered by f(n) = g(n) + h(n)',
              methodUsed: 'A* (Graph Search)',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n), \\quad \\text{ties broken by oldest node}',
              explanation:
                'Because Manhattan distance is **consistent**, Graph-Search A* is guaranteed optimal without node reopening. Notice that every node along the optimal path (and several detour nodes) has $f(n) = 6 = C^*$, so tie-breaking by oldest node determines the exact extraction order.',
              table: {
                caption: 'A* (Graph Search) Step-by-Step Trace',
                headers: ['Step', 'Extracted', 'g + h = f', 'Action', 'Generated (g+h=f)'],
                rows: [
                  ['1', 'c3#1', '0+4=4', 'Expand', 'd3#2(1+5=6), b3#3(1+3=4)'],
                  ['2', 'b3#3', '1+3=4', 'Expand', 'c3#4(2+4=6), a3#5(2+4=6)'],
                  ['3', 'd3#2', '1+5=6', 'Expand (tie: #2 oldest)', 'c3#6(2+4=6), d2#7(2+4=6)'],
                  ['4', 'c3#4', '2+4=6', 'Closed', '—'],
                  ['5', 'a3#5', '2+4=6', 'Expand', 'b3#8(3+3=6), a2#9(3+3=6)'],
                  ['6', 'c3#6', '2+4=6', 'Closed', '—'],
                  ['7', 'd2#7', '2+4=6', 'Expand', 'd3#10(3+5=8), c2#11(3+3=6), d1#12(3+3=6)'],
                  ['8', 'b3#8', '3+3=6', 'Closed', '—'],
                  ['9', 'a2#9', '3+3=6', 'Expand', 'a3#13(4+4=8)'],
                  ['10', 'c2#11', '3+3=6', 'Expand', 'd2#14(4+4=8), b2#15(4+2=6)'],
                  ['11', 'd1#12', '3+3=6', 'Expand', 'd2#16(4+4=8), c1#17(4+2=6)'],
                  ['12', 'b2#15', '4+2=6', 'Expand', 'c2#18(5+3=8), b1#19(5+1=6)'],
                  ['13', 'c1#17', '4+2=6', 'Expand', 'd1#20(5+3=8)'],
                  ['14', 'b1#19', '5+1=6', 'Expand', 'b2#21(6+2=8), a1#22(6+2=8), b0#23(6+0=6)'],
                  ['15', 'b0#23', '6+0=6', 'GOAL!', '—'],
                ],
              },
              result:
                'All nodes with $f = 8 > C^* = 6$ (including `a1#22`) are **pruned**! Generated $= 23$, Explored $= 15$, Expanded $= 11$.',
            },
          ],
          finalAnswer:
            '**Solution**: `c3 → d3 → d2 → c2 → b2 → b1 → b0` (`→, ↑, ←, ←, ↑, ↑`) | **Depth**: $6$ | **Cost**: $6$ (optimal) | **Generated**: $23$ | **Explored**: $15$ | **Expanded**: $11$.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 3
    // =========================================================================
    {
      id: 'pts2122-p3',
      number: 'Problem 3',
      title: 'Alpha-Beta Pruning & Optimal Move Reordering (Game Tree A–V)',
      topics: ['Minimax', 'Alpha-Beta Pruning', 'Move Ordering', 'Optimal Reordering'],
      unitIds: ['unit-4'],
      crossRef: 'Also appeared identically in the January 2021 Exam (Q.2).',
      statement:
        'Consider the two-player zero-sum game tree shown in Figure 1 (squares = MAX, circles = MIN, total $23$ nodes: $9$ internal nodes `A, B, C, D, H, I, J, L, P` and $14$ leaves `E=5, F=3, G=6, R=5, S=1, T=9, M=2, N=3, Ñ=9, O=8, U=1, V=2, Q=9, K=7`).\n\n' +
        '**Course Convention**: Standard left-to-right depth-first Alpha-Beta (`Max-Value` updates $\\alpha \\leftarrow \\max(\\alpha, v)$ and prunes if $\\alpha \\ge \\beta$; `Min-Value` updates $\\beta \\leftarrow \\min(\\beta, v)$ and prunes if $\\alpha \\ge \\beta$).',
      figures: [
        {
          src: '/figures/exercises/pts2122_p3_gametree.png',
          caption: 'Figure 1: Game tree A–V for Alpha-Beta pruning (Problem 3).',
        },
      ],
      subQuestions: [
        {
          id: 'pts2122-p3a',
          label: '(a) Alpha-Beta Pruning on the Original Tree',
          prompt:
            'Apply Minimax with Alpha-Beta pruning to Figure 1, annotate $(\\alpha, \\beta)$ updates and cutoffs, and state how many nodes are saved compared to standard Minimax.',
          steps: [
            {
              title: 'Left Subtree (B) and Middle Subtree (C)',
              methodUsed: 'Alpha-Beta Search',
              unitRef: 'unit-4',
              formula: '\\text{Prune whenever } \\alpha \\ge \\beta \\text{ (non-strict inequality)}',
              explanation:
                '- **Root `A` (MAX)** starts with $(\\alpha, \\beta) = (-\\infty, +\\infty)$.\n' +
                '- **MIN `B`** receives $(-\\infty, +\\infty)$: visits `E=5` ($\\beta=5$), `F=3` ($\\beta=3$) $\\implies$ returns $3$. `A` updates $\\alpha = 3$.\n' +
                '- **MIN `C`** receives $(3, +\\infty)$: visits `G=6` ($\\beta=6$). Descends to **MAX `H`** with $(3, 6)$, then **MIN `L`** with $(3, 6)$:\n' +
                '  - `L` visits `R=5` ($\\beta=5$), then `S=1` ($\\beta=1$). Now $\\alpha = 3 \\ge \\beta = 1 \\implies$ **$\\alpha$-cutoff! Prunes leaf `T`**.\n' +
                '  - `H` gets $1$ from `L` (keeps $\\alpha=3$), visits `M=2` ($v=2$), returns $2$ to `C`.\n' +
                '  - `C` updates $\\beta = \\min(6, 2) = 2$. Now $\\alpha = 3 \\ge \\beta = 2 \\implies$ **$\\alpha$-cutoff! Prunes entire subtree `I` (`I, N, Ñ, O` — 4 nodes)**.\n' +
                '  - `C` returns $2$; `A` keeps $v = 3, \\alpha = 3$.',
              result: 'So far $5$ nodes pruned: `T` (at `L`) and `I, N, Ñ, O` (at `C`).',
            },
            {
              title: 'Right Subtree (D) & Total Saved Nodes',
              methodUsed: 'Alpha-Beta Search',
              unitRef: 'unit-4',
              explanation:
                '- **MIN `D`** receives $(3, +\\infty)$: descends to **MAX `J`** with $(3, +\\infty)$, then **MIN `P`** with $(3, +\\infty)$:\n' +
                '  - `P` visits `U=1` ($\\beta=1$). Now $\\alpha = 3 \\ge \\beta = 1 \\implies$ **$\\alpha$-cutoff! Prunes leaf `V`**.\n' +
                '  - `P` returns $1$ to `J`; `J` keeps $\\alpha = 3$, visits `Q=9` ($v=9, \\alpha=9$), returns $9$ to `D`.\n' +
                '  - `D` updates $\\beta = 9$, visits `K=7` ($v=7, \\beta=7$), returns $7$ to `A`.\n' +
                '- **Root `A`** updates $v = 7, \\alpha = 7$ and selects action **`D`**.',
              diagram:
                '                    A [v=7, α=7]\n' +
                '           /              |              \\\n' +
                '       B(3)             C(2)            D(7)  <-- BEST\n' +
                '       /  \\          /   |   \\          /  \\\n' +
                '     E=5  F=3     G=6  H(2)  X(I)     J(9) K=7\n' +
                '                       /  \\  (N,Ñ,O)  /  \\\n' +
                '                    L(1) M=2        P(1) Q=9\n' +
                '                   / | \\            /  \\\n' +
                '                 R=5 S=1 X(T)     U=1  X(V)\n\n' +
                'Visited: 17 nodes | Pruned: 6 nodes {T, I, N, Ñ, O, V} (5 leaves + 1 internal)',
              result:
                'Regular Minimax visits all $23$ nodes ($14$ leaves). Alpha-Beta visits $17$ nodes ($9$ leaves), saving **$6$ total nodes** ($5$ leaves + $1$ internal node `I`).',
            },
          ],
          finalAnswer:
            '**Minimax Value**: $7$ (action **`D`**). **Nodes Saved**: **$6$ nodes total** (`T, I, N, Ñ, O, V`, i.e., $5$ leaves and $1$ internal node `I`), visiting $17$ of $23$ nodes ($9$ of $14$ leaves).',
        },
        {
          id: 'pts2122-p3b',
          label: '(b) Optimal Action Reordering to Maximize Pruning',
          prompt:
            'Re-order the actions (keeping original node labels) to maximize the number of pruned nodes, apply Alpha-Beta to the reordered tree, and compare with part (a).',
          steps: [
            {
              title: 'Exact Minimax Values & Why Shallow Refutations Beat Pure Value Sorting',
              methodUsed: 'Optimal Move Ordering Analysis',
              unitRef: 'unit-4',
              explanation:
                'First compute exact Minimax values: $A=7, B=3, C=2, D=7, H=2, I=9, J=9, L=1, P=1$.\n' +
                '1. At MAX root `A`, put the best move **`D (7)` FIRST** so $\\alpha$ immediately reaches $7$ before exploring `B` and `C`.\n' +
                '2. Inside MIN `D`, put its best (smallest) move **`K (7)` BEFORE `J (9)`** so $\\beta = 7$ is passed into `J`. Inside MAX `J`, put **`Q (9)` BEFORE `P (1)`**: `Q=9` immediately gives $\\alpha=9 \\ge \\beta=7$, pruning the entire subtree `P` (`P, U, V` — 3 nodes)!\n' +
                '3. **Crucial insight at `C`**: With $\\alpha = 7$ at root `A`, ANY child of MIN `C` with value $\\le 7$ refutes `C` immediately! If we used naive value-sorting (`H(2)` first), Alpha-Beta would have to descend 3 levels into `H → M, L → S` (visiting 4 nodes) to compute $2$. Placing the **shallow leaf `G = 6` FIRST** refutes `C` in **1 single step** ($\\beta=6 \\le \\alpha=7$), pruning BOTH subtrees `H` (`H, L, M, R, S, T` — 6 nodes) and `I` (`I, N, Ñ, O` — 4 nodes) — **10 nodes pruned at `C` alone**!\n' +
                '4. At MIN `B`, either `E=5` or `F=3` first immediately satisfies $\\beta \\le 7$, pruning the other leaf (`1` node).',
              result:
                'Exhaustive check over all child permutations proves **$14$ saved nodes** ($9$ visited out of $23$) is the exact global maximum (vs. $11$ saved by naive value-only sorting).',
            },
            {
              title: 'Alpha-Beta Trace on the Maximally Pruned Tree',
              methodUsed: 'Alpha-Beta Search',
              unitRef: 'unit-4',
              explanation:
                'Reordered children: `A: [D, B, C]`, `D: [K, J]`, `J: [Q, P]`, `B: [E, F]` (or `[F, E]`), `C: [G, H, I]`:\n' +
                '1. `A` $(-\\infty,+\\infty) \\to$ `D`: visits `K=7` ($\\beta=7$), then `J` $(-\\infty, 7) \\to$ `Q=9` ($\\alpha=9 \\ge \\beta=7 \\implies$ **prunes `P, U, V`**). `D` returns $7$; `A` sets $\\alpha=7$.\n' +
                '2. `A` $\\to$ `B` $(7,+\\infty)$: visits `E=5` ($\\beta=5 \\le \\alpha=7 \\implies$ **prunes `F`**). `B` returns $5$.\n' +
                '3. `A` $\\to$ `C` $(7,+\\infty)$: visits `G=6` ($\\beta=6 \\le \\alpha=7 \\implies$ **prunes `H, L, M, R, S, T, I, N, Ñ, O`**). `C` returns $6$.\n' +
                '4. `A` returns $7$ (action `D`).',
              diagram:
                '                      A [v=7, α=7]\n' +
                '           /                |                 \\\n' +
                '        D(7)              B(5)               C(6)\n' +
                '       /    \\             /  \\             /   |    \\\n' +
                '     K=7    J(9)        E=5  X(F)        G=6  X(H)  X(I)\n' +
                '            /  \\                             (L,M,  (N,Ñ,O)\n' +
                '          Q=9  X(P)                           R,S,T)\n' +
                '              (U,V)\n\n' +
                'Visited: 9 nodes {A, D, K, J, Q, B, E, C, G} (only 4 leaves!)\n' +
                'Pruned: 14 nodes {P, U, V, F, H, L, M, R, S, T, I, N, Ñ, O} (10 leaves + 4 internal)',
              result:
                'Comparison: Original tree pruned **$6$ nodes** ($17$ visited); reordered tree prunes **$14$ nodes** ($9$ visited) — **$+8$ additional nodes saved** ($60.9\\%$ of the entire tree pruned!).',
            },
          ],
          finalAnswer:
            '**Optimal Reordering**: `A: [D, B, C]`, `D: [K, J]`, `J: [Q, P]`, `B: [E, F]` (or `[F, E]`), `C: [G, H, I]`. Visits only **$9$ of $23$ nodes** ($4$ leaves) and prunes the provable maximum of **$14$ nodes** ($10$ leaves + $4$ internal) — saving **$8$ more nodes** than the original tree ($6$ pruned).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 4
    // =========================================================================
    {
      id: 'pts2122-p4',
      number: 'Problem 4',
      title: 'Alpha-Beta Pruning (Fig. 2) & Three-Player Vector Minimax (Fig. 3)',
      topics: ['Alpha-Beta Pruning', 'Multiplayer Minimax', 'Utility Vectors'],
      unitIds: ['unit-4'],
      crossRef: 'Also appeared identically in the June 2021 Exam (Q.2).',
      statement:
        'This problem studies two game trees (shown rotated right-side up below):\n' +
        '1. **Figure 2**: A two-player MAX/MIN game tree of $32$ total nodes ($13$ internal, $19$ leaves).\n' +
        '2. **Figure 3**: A **three-player** game tree (turns cycle Player 1 $\\to$ Player 2 $\\to$ Player 3 $\\to$ Player 1 $\\to$ Player 2). At any terminal node located at Player $i$\'s depth level with label $s$, Player $i$ receives $s$ points and the other two players each receive $s/2$ points.',
      figures: [
        {
          src: '/figures/exercises/pts2122_p4a_gametree.png',
          caption: 'Figure 2: Two-player MAX/MIN game tree for Alpha-Beta pruning (rotated upright).',
        },
        {
          src: '/figures/exercises/pts2122_p4b_3player.png',
          caption: 'Figure 3: Three-player game tree for Multiplayer Minimax (rotated upright).',
        },
      ],
      subQuestions: [
        {
          id: 'pts2122-p4a',
          label: '(a) Alpha-Beta Pruning on Figure 2',
          prompt:
            'Apply Minimax with Alpha-Beta pruning to Figure 2, detail all $(\\alpha, \\beta)$ values and prunings, and count the nodes saved vs. regular Minimax.',
          steps: [
            {
              title: 'Node Labelling & Left Subtree A (No Pruning)',
              methodUsed: 'Alpha-Beta Search',
              unitRef: 'unit-4',
              explanation:
                'Label root `R` (MAX) with children `A, B, C` (MIN). Subtree `A` has children `A1 (MAX) -> [4, 13]`, `A2 (MAX) -> [A2a(MIN)->[5, 10], 11]`, and leaf `A3 = 16`:\n' +
                '- `A1`: evaluates `4` ($\\alpha=4$), `13` ($\\alpha=13$) $\\implies$ returns $13$ to `A` ($\\beta=13$).\n' +
                '- `A2` receives $(-\\infty, 13)$: descends to `A2a` $(-\\infty, 13)$, evaluates `5` ($\\beta=5$), `10` ($v=5$), returns $5$ to `A2` ($\\alpha=5$). `A2` evaluates `11` ($\\alpha=11 < 13$), returns $11$ to `A` ($\\beta=11$).\n' +
                '- `A` evaluates `A3=16` ($v=11$), returns $11$ to root `R`.\n' +
                '- **Root `R` sets $\\alpha = 11$**.',
              result: 'Subtree `A` returns $11$; root `R` now enforces $\\alpha = 11$ across subtrees `B` and `C`.',
            },
            {
              title: 'Middle Subtree B & Right Subtree C (5 Cutoffs!)',
              methodUsed: 'Alpha-Beta Pruning',
              unitRef: 'unit-4',
              explanation:
                '- **MIN `B`** receives $(11, +\\infty)$ and enters **MAX `B1`** $(11, +\\infty)$:\n' +
                '  1. `B1a` (MIN, $(11,+\\infty)$) visits `1` $\\implies \\beta=1 \\le \\alpha=11$: **PRUNES leaf `8`**! Returns $1$ to `B1`.\n' +
                '  2. `B1` visits leaf `9` ($v=9$, keeps $\\alpha=11$).\n' +
                '  3. `B1b` (MIN, $(11,+\\infty)$) visits `6` $\\implies \\beta=6 \\le \\alpha=11$: **PRUNES leaf `12`**! Returns $6$ to `B1`.\n' +
                '  4. `B1` returns $v=9$ to `B` $\\implies \\beta=9 \\le \\alpha=11$: **PRUNES leaf `B2 = 12`**! `B` returns $9$ to `R`.\n' +
                '- **MIN `C`** receives $(11, +\\infty)$ and enters **MAX `C1`** $(11, +\\infty)$:\n' +
                '  1. `C1` visits `10` ($v=10$) and `8` ($v=10$).\n' +
                '  2. `C1a` (MIN, $(11,+\\infty)$) visits `2` $\\implies \\beta=2 \\le \\alpha=11$: **PRUNES leaves `5` and `7`**! Returns $2$ to `C1`.\n' +
                '  3. `C1` returns $v=10$ to `C` $\\implies \\beta=10 \\le \\alpha=11$: **PRUNES subtree `C2` (`C2` + leaves `7, 4` — 3 nodes)**! `C` returns $10$ to `R`.\n' +
                '- **Root `R`** returns $11$ (leftmost action **`A`**).',
              diagram:
                '                       R [MAX: v=11, α=11]\n' +
                '           /                     |                    \\\n' +
                '      A [MIN: 11]           B [MIN: 9]            C [MIN: 10]\n' +
                '     /     |     \\           /       \\             /        \\\n' +
                '  A1(13) A2(11) A3=16     B1(9)     X(12)       C1(10)     X(C2)\n' +
                '   / \\    /  \\           /  |  \\               /  |  \\     X(7) X(4)\n' +
                '  4  13 A2a  11       B1a  9  B1b            10  8  C1a\n' +
                '        / \\           / \\     / \\                   / | \\\n' +
                '       5  10         1 X(8)  6 X(12)               2 X(5) X(7)\n\n' +
                'Visited: 24/32 nodes | Pruned: 8 nodes (7 leaves + 1 internal C2)',
              result: 'Total saved vs. regular Minimax ($32$ nodes): **$8$ nodes saved** ($7$ leaves + $1$ internal node `C2`).',
            },
          ],
          finalAnswer:
            '**Root Value**: $11$ (leftmost move **`A`**). **Nodes Saved**: **$8$ total nodes** (`8` under `B1a`, `12` under `B1b`, `12` under `B`, `5` and `7` under `C1a`, and `C2` with its leaves `7, 4` — i.e., $7$ leaves + $1$ internal node), visiting $24$ of $32$ nodes.',
        },
        {
          id: 'pts2122-p4b',
          label: '(b) Three-Player Vector Minimax on Figure 3',
          prompt:
            'Apply three-player Minimax to Figure 3, show every backed-up payoff vector $\\langle u_1, u_2, u_3 \\rangle$, and identify Player 1\'s chosen action.',
          steps: [
            {
              title: 'Convert All 12 Leaves into 3-Player Payoff Vectors',
              methodUsed: 'Multiplayer Payoff Construction',
              unitRef: 'unit-4',
              formula:
                '\\text{At depth } d \\text{ (Player } p = (d \\bmod 3)+1\\text{) with score } s: \\quad u_p = s,\\; u_{q \\ne p} = s/2',
              explanation:
                'Depths map to players: Depth $0 \\to P_1$, Depth $1 \\to P_2$, Depth $2 \\to P_3$, Depth $3 \\to P_1$, Depth $4 \\to P_2$. Every leaf becomes a vector $\\langle u_1, u_2, u_3 \\rangle$:',
              table: {
                caption: 'Leaf Utility Vectors in Figure 3 (Left to Right)',
                headers: ['Leaf (Parent)', 'Depth (Player)', 'Label s', 'Vector ⟨u₁, u₂, u₃⟩'],
                rows: [
                  ['L1 (A1)', '3 (P1)', '4', '⟨4, 2, 2⟩'],
                  ['L2 (A1)', '3 (P1)', '13', '⟨13, 6.5, 6.5⟩'],
                  ['L3 (A2a)', '4 (P2)', '5', '⟨2.5, 5, 2.5⟩'],
                  ['L4 (A2a)', '4 (P2)', '10', '⟨5, 10, 5⟩'],
                  ['L5 (A2)', '3 (P1)', '11', '⟨11, 5.5, 5.5⟩'],
                  ['A3 (A)', '2 (P3)', '16', '⟨8, 8, 16⟩'],
                  ['L6 (B1a)', '4 (P2)', '1', '⟨0.5, 1, 0.5⟩'],
                  ['L7 (B1a)', '4 (P2)', '8', '⟨4, 8, 4⟩'],
                  ['L8 (B1)', '3 (P1)', '9', '⟨9, 4.5, 4.5⟩'],
                  ['L9 (B1b)', '4 (P2)', '6', '⟨3, 6, 3⟩'],
                  ['L10 (B1b)', '4 (P2)', '12', '⟨6, 12, 6⟩'],
                  ['B2 (B)', '2 (P3)', '12', '⟨6, 6, 12⟩'],
                ],
              },
              result: 'All 12 leaf vectors established.',
            },
            {
              title: 'Bottom-Up Vector Backpropagation (Each Player Maximizes Own Component)',
              methodUsed: 'Multiplayer Minimax',
              unitRef: 'unit-4',
              explanation:
                'At each internal node, the moving player selects the child maximizing **their own coordinate** and backs up that child\'s **entire vector**:',
              table: {
                caption: 'Bottom-Up Decision Trace (Figure 3)',
                headers: ['Node', 'Depth (Turn)', 'Candidate Child Vectors', 'Maximized Coord', 'Chosen Vector'],
                rows: [
                  ['A1', '2 (P3)', 'L1 ⟨4, 2, 2⟩ vs L2 ⟨13, 6.5, 6.5⟩', 'u₃: 6.5 > 2', '⟨13, 6.5, 6.5⟩'],
                  ['A2a', '3 (P1)', 'L3 ⟨2.5, 5, 2.5⟩ vs L4 ⟨5, 10, 5⟩', 'u₁: 5 > 2.5', '⟨5, 10, 5⟩'],
                  ['A2', '2 (P3)', 'A2a ⟨5, 10, 5⟩ vs L5 ⟨11, 5.5, 5.5⟩', 'u₃: 5.5 > 5', '⟨11, 5.5, 5.5⟩'],
                  ['A', '1 (P2)', 'A1 ⟨13, 6.5, 6.5⟩, A2 ⟨11, 5.5, 5.5⟩, A3 ⟨8, 8, 16⟩', 'u₂: 8 > 6.5 > 5.5', '⟨8, 8, 16⟩ (via A3)'],
                  ['B1a', '3 (P1)', 'L6 ⟨0.5, 1, 0.5⟩ vs L7 ⟨4, 8, 4⟩', 'u₁: 4 > 0.5', '⟨4, 8, 4⟩'],
                  ['B1b', '3 (P1)', 'L9 ⟨3, 6, 3⟩ vs L10 ⟨6, 12, 6⟩', 'u₁: 6 > 3', '⟨6, 12, 6⟩'],
                  ['B1', '2 (P3)', 'B1a ⟨4, 8, 4⟩, L8 ⟨9, 4.5, 4.5⟩, B1b ⟨6, 12, 6⟩', 'u₃: 6 > 4.5 > 4', '⟨6, 12, 6⟩ (via B1b)'],
                  ['B', '1 (P2)', 'B1 ⟨6, 12, 6⟩ vs B2 ⟨6, 6, 12⟩', 'u₂: 12 > 6', '⟨6, 12, 6⟩ (via B1)'],
                  ['Root R', '0 (P1)', 'Left A ⟨8, 8, 16⟩ vs Right B ⟨6, 12, 6⟩', 'u₁: 8 > 6', '⟨8, 8, 16⟩ (Left A)'],
                ],
                highlightLastRow: true,
              },
              result: 'Player 1 chooses the **left branch (`A`)**, yielding $\\langle 8, 8, 16 \\rangle$ (Player 1 gets $8 > 6$).',
            },
          ],
          finalAnswer:
            '**Player 1 chooses the left action (`A`)**, giving backed-up utility vector $\\langle 8, 8, 16 \\rangle$ (since $u_1 = 8$ on the left branch beats $u_1 = 6$ on the right branch $\\langle 6, 12, 6 \\rangle$).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 5
    // =========================================================================
    {
      id: 'pts2122-p5',
      number: 'Problem 5',
      title: 'Company Advertising MDP: Value Iteration, Policy Iteration & Q-Learning',
      topics: ['MDP Formulation', 'Value Iteration', 'Policy Iteration', 'Q-Learning', 'Stochastic Transitions'],
      unitIds: ['unit-5'],
      statement:
        'A company is described by four non-terminal states combining **Solvent (S) / Insolvent (I)** and **Known (K) / Unknown (U)**: $S = \\{SK, SU, IK, IU\\}$. In each campaign it chooses whether to invest in **Advertising ($A$)** or **Not ($N$)**.\n\n' +
        '- From $SK$: $N \\to 0.5\\,SK,\\; 0.5\\,SU$; $A \\to 1.0\\,IK$.\n' +
        '- From $SU$: $N \\to 0.5\\,SU,\\; 0.5\\,IU$; $A \\to 0.5\\,IK,\\; 0.5\\,IU$.\n' +
        '- From $IK$: $N \\to 0.4\\,SK,\\; 0.6\\,IU$; $A \\to 1.0\\,IK$.\n' +
        '- From $IU$: $N \\to 1.0\\,IU$; $A \\to 0.5\\,IK,\\; 0.5\\,IU$.\n\n' +
        '**Rewards & Discount**: Discount factor $\\gamma = 0.9$. In parts (a)–(c), $R(SK) = R(SU) = 10$ and $R(IK) = R(IU) = 0$. In part (d) Q-Learning, **Insolvent states have reward $-1$** ($R(IK) = R(IU) = -1$).\n' +
        '**Tie-breaking & Sampling**: Ties select action $A$ before $N$. Stochastic outcomes follow the cumulative order $(SK, SU, IK, IU)$.',
      subQuestions: [
        {
          id: 'pts2122-p5a',
          label: '(a) Markov Decision Process Model',
          prompt: 'Build the complete Markov model (transition table and rewards).',
          steps: [
            {
              title: 'Formal MDP Specification ⟨S, A, T, R, γ⟩',
              methodUsed: 'MDP Modeling',
              unitRef: 'unit-5',
              explanation:
                'There are no terminal states ($F = \\emptyset$), four states $S = \\{SK, SU, IK, IU\\}$, two actions $A = \\{A, N\\}$, discount $\\gamma = 0.9$, and state rewards $R(SK)=R(SU)=10$, $R(IK)=R(IU)=0$ (or $-1$ for $IK, IU$ in part d).',
              table: {
                caption: 'Transition Probabilities T(s, a, s\') Ordered by (SK, SU, IK, IU)',
                headers: ['State s', 'R(s)', 'Action a', 'P(SK | s,a)', 'P(SU | s,a)', 'P(IK | s,a)', 'P(IU | s,a)'],
                rows: [
                  ['SK', '10', 'A', '0', '0', '1.0', '0'],
                  ['SK', '10', 'N', '0.5', '0.5', '0', '0'],
                  ['SU', '10', 'A', '0', '0', '0.5', '0.5'],
                  ['SU', '10', 'N', '0', '0.5', '0', '0.5'],
                  ['IK', '0 (-1 in d)', 'A', '0', '0', '1.0', '0'],
                  ['IK', '0 (-1 in d)', 'N', '0.4', '0', '0', '0.6'],
                  ['IU', '0 (-1 in d)', 'A', '0', '0', '0.5', '0.5'],
                  ['IU', '0 (-1 in d)', 'N', '0', '0', '0', '1.0'],
                ],
              },
              result: 'Every row sums to $1.0$; cumulative sampling intervals follow $(SK, SU, IK, IU)$.',
            },
          ],
          finalAnswer:
            '4-state, 2-action infinite-horizon MDP with $\\gamma=0.9$, $R(SK)=R(SU)=10$, $R(IK)=R(IU)=0$, and transition matrix $T(s,a,s\')$ given above.',
        },
        {
          id: 'pts2122-p5b',
          label: '(b) Value Iteration (5 Iterations, γ = 0.9)',
          prompt: 'Apply 5 synchronous iterations of Value Iteration starting from $U_0(s) = 0$ and extract the policy.',
          steps: [
            {
              title: 'Synchronous Bellman Optimality Updates (Iterations 1–5)',
              methodUsed: 'Value Iteration',
              unitRef: 'unit-5',
              formula: 'U_{i+1}(s) = R(s) + \\gamma \\max_{a \\in \\{A, N\\}} \\sum_{s\'} T(s, a, s\')\\, U_i(s\')',
              explanation:
                'Initialize $U_0(SK) = U_0(SU) = U_0(IK) = U_0(IU) = 0$. At each iteration $i$, compute both action values $Q_i(s, A)$ and $Q_i(s, N)$ synchronously from $U_{i-1}$:',
              calculation:
                '- **Iter 1**: All $\\sum T U_0 = 0 \\implies U_1 = (10, 10, 0, 0)$ (ties $\\to A$).\n' +
                '- **Iter 2**:\n' +
                '  - $SK$: $A: 10+0.9(0)=10$; $N: 10+0.9(0.5\\cdot 10+0.5\\cdot 10)=19 \\implies U_2(SK)=19$ ($N$).\n' +
                '  - $SU$: $A: 10+0.9(0)=10$; $N: 10+0.9(0.5\\cdot 10+0.5\\cdot 0)=14.5 \\implies U_2(SU)=14.5$ ($N$).\n' +
                '  - $IK$: $A: 0+0.9(0)=0$; $N: 0+0.9(0.4\\cdot 10+0.6\\cdot 0)=3.6 \\implies U_2(IK)=3.6$ ($N$).\n' +
                '  - $IU$: $A: 0+0.9(0)=0$; $N: 0+0.9(0)=0 \\implies U_2(IU)=0$ (tie $\\to A$).\n' +
                '- **Iter 3**:\n' +
                '  - $SK$: $A: 10+0.9(3.6)=13.24$; $N: 10+0.9(0.5\\cdot 19+0.5\\cdot 14.5)=25.075 \\implies N$.\n' +
                '  - $SU$: $A: 10+0.9(0.5\\cdot 3.6)=11.62$; $N: 10+0.9(0.5\\cdot 14.5)=16.525 \\implies N$.\n' +
                '  - $IK$: $A: 0.9(3.6)=3.24$; $N: 0.9(0.4\\cdot 19)=6.84 \\implies N$.\n' +
                '  - $IU$: $A: 0.9(0.5\\cdot 3.6)=1.62$; $N: 0 \\implies A$.\n' +
                '- **Iter 4**: $U_4(SK)=28.7200\\ (N)$, $U_4(SU)=18.1653\\ (N)$, $U_4(IK)=9.9018\\ (N)$, $U_4(IU)=3.8070\\ (A)$.\n' +
                '- **Iter 5**: $U_5(SK)=31.0984\\ (N)$, $U_5(SU)=19.8875\\ (N)$, $U_5(IK)=12.3950\\ (N)$, $U_5(IU)=6.1690\\ (A)$.',
              table: {
                caption: 'Value Iteration Summary Across Iterations 0–5 (and Exact Converged U*)',
                headers: ['Iter', 'U(SK) [π]', 'U(SU) [π]', 'U(IK) [π]', 'U(IU) [π]'],
                rows: [
                  ['0', '0.0000', '0.0000', '0.0000', '0.0000'],
                  ['1', '10.0000 [A]', '10.0000 [A]', '0.0000 [A]', '0.0000 [A]'],
                  ['2', '19.0000 [N]', '14.5000 [N]', '3.6000 [N]', '0.0000 [A]'],
                  ['3', '25.0750 [N]', '16.5250 [N]', '6.8400 [N]', '1.6200 [A]'],
                  ['4', '28.7200 [N]', '18.1653 [N]', '9.9018 [N]', '3.8070 [A]'],
                  ['5', '31.0984 [N]', '19.8875 [N]', '12.3950 [N]', '6.1690 [A]'],
                  ['∞ (exact)', '51.1134 [N]', '40.2497 [N]', '32.9657 [N]', '26.9719 [A]'],
                ],
                highlightLastRow: true,
              },
              result:
                'Although utilities have not yet converged numerically at iteration 5, the extracted policy $\\pi = (N, N, N, A)$ has already stabilized from iteration 2 onward and matches the true optimal policy $\\pi^*$!',
            },
          ],
          finalAnswer:
            '**After 5 Iterations**: $U_5 = (31.0984,\\; 19.8875,\\; 12.3950,\\; 6.1690)$. **Extracted Policy**: $\\pi(SK)=N$, $\\pi(SU)=N$, $\\pi(IK)=N$, $\\pi(IU)=A$ (which is already the exact optimal policy $\\pi^*$, even though $U_5 \\neq U^*$).',
        },
        {
          id: 'pts2122-p5c',
          label: '(c) Policy Iteration (Initial π₀ = all A, max 3 Evaluation Iterations)',
          prompt:
            'Apply Policy Iteration starting from $\\pi_0 = (A, A, A, A)$, using at most 3 iterations per policy evaluation step with $\\gamma = 0.9$.',
          steps: [
            {
              title: 'Outer Iteration 1: Evaluate π₀ = (A, A, A, A) and Improve',
              methodUsed: 'Policy Iteration — Step 1',
              unitRef: 'unit-5',
              formula: 'U_{k+1}^{\\pi}(s) = R(s) + \\gamma \\sum_{s\'} T(s, \\pi(s), s\')\\, U_k^{\\pi}(s\')',
              explanation:
                'Under $\\pi_0 = (A, A, A, A)$, every state transitions only into Insolvent states (`IK` or `IU`), whose reward is $0$. Starting from $U_0 = (0,0,0,0)$:\n' +
                '- **Eval iter 1**: $U = (10, 10, 0, 0)$.\n' +
                '- **Eval iter 2**: $U(SK)=10+0.9(0)=10$, $U(SU)=10+0.9(0)=10$, $U(IK)=0$, $U(IU)=0$ (already converged!).\n' +
                '- **Eval iter 3**: $U = (10, 10, 0, 0)$.\n\n' +
                '**Policy Improvement on $U^{\\pi_0} = (10, 10, 0, 0)$**:\n' +
                '- $SK$: $A \\to 10.00$, $N \\to 10 + 0.9(0.5\\cdot 10 + 0.5\\cdot 10) = 19.00 \\implies \\mathbf{N}$.\n' +
                '- $SU$: $A \\to 10.00$, $N \\to 10 + 0.9(0.5\\cdot 10 + 0.5\\cdot 0) = 14.50 \\implies \\mathbf{N}$.\n' +
                '- $IK$: $A \\to 0.00$, $N \\to 0 + 0.9(0.4\\cdot 10 + 0.6\\cdot 0) = 3.60 \\implies \\mathbf{N}$.\n' +
                '- $IU$: $A \\to 0.00$, $N \\to 0.00 \\implies$ tie $\\implies \\mathbf{A}$.',
              result: 'Updated policy: $\\pi_1 = (N, N, N, A) \\neq \\pi_0 \\implies$ continue.',
            },
            {
              title: 'Outer Iteration 2: Evaluate π₁ = (N, N, N, A) and Improve',
              methodUsed: 'Policy Iteration — Step 2',
              unitRef: 'unit-5',
              explanation:
                'Reset $U_0 = (0,0,0,0)$ (per course Policy-Evaluation pseudocode) and run 3 iterations under $\\pi_1 = (N, N, N, A)$:\n' +
                '- **Eval iter 1**: $U_1 = (10.0000,\\; 10.0000,\\; 0.0000,\\; 0.0000)$.\n' +
                '- **Eval iter 2**: $U_2 = (19.0000,\\; 14.5000,\\; 3.6000,\\; 0.0000)$.\n' +
                '- **Eval iter 3**: $U_3 = (25.0750,\\; 16.5250,\\; 6.8400,\\; 1.6200)$.\n\n' +
                '**Policy Improvement on $U_3$**:\n' +
                '- $SK$: $A \\to 10 + 0.9(6.84) = 16.1560$ vs $N \\to 10 + 0.9(0.5\\cdot 25.075 + 0.5\\cdot 16.525) = 28.7200 \\implies \\mathbf{N}$.\n' +
                '- $SU$: $A \\to 10 + 0.9(0.5\\cdot 6.84 + 0.5\\cdot 1.62) = 13.8070$ vs $N \\to 10 + 0.9(0.5\\cdot 16.525 + 0.5\\cdot 1.62) = 18.1653 \\implies \\mathbf{N}$.\n' +
                '- $IK$: $A \\to 0.9(6.84) = 6.1560$ vs $N \\to 0.9(0.4\\cdot 25.075 + 0.6\\cdot 1.62) = 9.9018 \\implies \\mathbf{N}$.\n' +
                '- $IU$: $A \\to 0.9(0.5\\cdot 6.84 + 0.5\\cdot 1.62) = 3.8070$ vs $N \\to 0.9(1.62) = 1.4580 \\implies \\mathbf{A}$.',
              result: '$\\pi_2 = (N, N, N, A) = \\pi_1 \\implies$ **Policy Iteration CONVERGES** in 2 outer iterations!',
            },
          ],
          finalAnswer:
            '**Converged Policy (in 2 Policy Iteration steps)**: $\\pi^*(SK)=N$, $\\pi^*(SU)=N$, $\\pi^*(IK)=N$, $\\pi^*(IU)=A$ (Advertise *only* when Insolvent & Unknown; otherwise do not advertise).',
        },
        {
          id: 'pts2122-p5d',
          label: '(d) Q-Learning (4 Episodes × 3 Campaigns, R(Insolvent) = −1)',
          prompt:
            'Starting from all-zero $\\hat{Q}(s,a)=0$, run 4 episodes of 3 campaigns each (starting in $SK, SU, IK, IU$ respectively) with $\\alpha=0.5, \\gamma=0.9$, $R(IK)=R(IU)=-1$, $R(SK)=R(SU)=10$, and the given random sequence.',
          steps: [
            {
              title: 'Q-Learning Convention & Sampling Rules',
              methodUsed: 'Q-Learning (Off-Policy TD Control)',
              unitRef: 'unit-5',
              formula: '\\hat{Q}(s, a) \\leftarrow (1 - \\alpha)\\hat{Q}(s, a) + \\alpha\\!\\left[R(s\') + \\gamma \\max_{a\'} \\hat{Q}(s\', a\')\\right]',
              explanation:
                'Following the UCLM state-reward Q-learning convention (where arriving in state $s\'$ grants reward $R(s\')$: $+10$ for Solvent, $-1$ for Insolvent — which is precisely why Insolvent reward is changed from $0$ to $-1$ so initial zero ties are broken away from bankrupting actions!). Action selection is greedy with tie-break $A$ before $N$. Random numbers are consumed **only** on stochastic transitions in order $(SK, SU, IK, IU)$:\n' +
                '- `SU, A`: $u < 0.5 \\to IK$, $u \\ge 0.5 \\to IU$.\n' +
                '- `IK, N`: $u < 0.4 \\to SK$, $u \\ge 0.4 \\to IU$.\n' +
                '- `IU, A`: $u < 0.5 \\to IK$, $u \\ge 0.5 \\to IU$.',
              result: 'Only 7 random numbers from the list (`0.52, 0.4, 0.46, 0.60, 0.27, 0.17, 0.39`) are needed across all 12 campaigns.',
            },
            {
              title: 'Complete 4-Episode (12-Campaign) Step-by-Step Trace',
              methodUsed: 'Q-Learning Updates',
              unitRef: 'unit-5',
              explanation: 'Every campaign updates $\\hat{Q}(s,a)$ immediately using the latest Q-table:',
              table: {
                caption: 'Q-Learning Execution Trace (α = 0.5, γ = 0.9)',
                headers: ['Ep.Camp', 's', 'Chosen a (reason)', 'Rand u', 's\'', 'r = R(s\')', 'max Q(s\')', 'New Q(s, a)'],
                rows: [
                  ['1.1', 'SK', 'A (0=0 tie→A)', 'det', 'IK', '−1', '0.0000', '0.5(0)+0.5(−1+0) = −0.5000'],
                  ['1.2', 'IK', 'A (0=0 tie→A)', 'det', 'IK', '−1', '0.0000', '0.5(0)+0.5(−1+0) = −0.5000'],
                  ['1.3', 'IK', 'N (0 > −0.5)', '0.52 ≥ 0.4', 'IU', '−1', '0.0000', '0.5(0)+0.5(−1+0) = −0.5000'],
                  ['2.1', 'SU', 'A (0=0 tie→A)', '0.40 < 0.5', 'IK', '−1', '−0.5000', '0.5(0)+0.5(−1+0.9(−0.5)) = −0.7250'],
                  ['2.2', 'IK', 'A (−0.5=−0.5→A)', 'det', 'IK', '−1', '−0.5000', '0.5(−0.5)+0.5(−1−0.45) = −0.9750'],
                  ['2.3', 'IK', 'N (−0.5 > −0.975)', '0.46 ≥ 0.4', 'IU', '−1', '0.0000', '0.5(−0.5)+0.5(−1+0) = −0.7500'],
                  ['3.1', 'IK', 'N (−0.75 > −0.975)', '0.60 ≥ 0.4', 'IU', '−1', '0.0000', '0.5(−0.75)+0.5(−1+0) = −0.8750'],
                  ['3.2', 'IU', 'A (0=0 tie→A)', '0.27 < 0.5', 'IK', '−1', '−0.8750', '0.5(0)+0.5(−1+0.9(−0.875)) = −0.8938'],
                  ['3.3', 'IK', 'N (−0.875 > −0.975)', '0.17 < 0.4', 'SK', '+10', '0.0000', '0.5(−0.875)+0.5(10+0) = +4.5625'],
                  ['4.1', 'IU', 'N (0 > −0.8938)', 'det', 'IU', '−1', '0.0000', '0.5(0)+0.5(−1+0) = −0.5000'],
                  ['4.2', 'IU', 'N (−0.5 > −0.8938)', 'det', 'IU', '−1', '−0.5000', '0.5(−0.5)+0.5(−1−0.45) = −0.9750'],
                  ['4.3', 'IU', 'A (−0.8938 > −0.975)', '0.39 < 0.5', 'IK', '−1', '+4.5625', '0.5(−0.8938)+0.5(−1+0.9·4.5625) = +1.1063'],
                ],
              },
              result:
                'Final Q-table: `SK: (−0.5, 0.0)`, `SU: (−0.725, 0.0)`, `IK: (−0.975, +4.5625)`, `IU: (+1.1063, −0.975)`.',
            },
            {
              title: 'Resulting Policy Extraction',
              methodUsed: 'Greedy Policy Extraction',
              unitRef: 'unit-5',
              table: {
                caption: 'Final Q-Table and Extracted Policy',
                headers: ['State s', 'Q̂(s, A)', 'Q̂(s, N)', 'π(s) = argmax Q̂(s, a)'],
                rows: [
                  ['SK', '−0.5000', '0.0000', 'N'],
                  ['SU', '−0.7250', '0.0000', 'N'],
                  ['IK', '−0.9750', '+4.5625', 'N'],
                  ['IU', '+1.1063', '−0.9750', 'A'],
                ],
              },
              explanation:
                'Choosing $\\arg\\max_a \\hat{Q}(s, a)$ in every state yields $\\pi = (N, N, N, A)$, which matches the **true optimal policy** $\\pi^*$ found by Value Iteration and Policy Iteration! (Note: exact Q-values have not converged yet because only 4 short episodes ran, e.g., $(SK, N)$ and $(SU, N)$ were never even executed, yet their initial $0$ beats the penalized $A$ values.)',
              result: 'Extracted policy $\\pi(SK)=N, \\pi(SU)=N, \\pi(IK)=N, \\pi(IU)=A$ coincides with $\\pi^*$.',
            },
          ],
          finalAnswer:
            '**Final Q-Table**: `SK: (A=−0.5, N=0)`, `SU: (A=−0.725, N=0)`, `IK: (A=−0.975, N=4.5625)`, `IU: (A=1.1063, N=−0.975)`. **Resulting Policy**: $\\pi(SK)=N$, $\\pi(SU)=N$, $\\pi(IK)=N$, $\\pi(IU)=A$ (matches $\\pi^*$).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 6
    // =========================================================================
    {
      id: 'pts2122-p6',
      number: 'Problem 6',
      title: 'fRog & Fly Deterministic MDP Modeling & Q-Learning',
      topics: ['Markov Property', 'State Augmentation', 'Q-Learning', 'Terminal Rewards'],
      unitIds: ['unit-5'],
      crossRef: 'Also appeared identically in the January 2021 Exam (Q.3).',
      statement:
        'A frog (`R`) starts at cell $1$ of a 10-cell linear track (`1..10`), where cells `{3, 6, 7, 10}` are death cells (`X`) and cell `9` holds the fly (`f`, goal). The frog jumps forward by $a \\in \\{1, 2, 3, 4\\}$ cells, staying within `1..10`, with a **parity alternation rule**:\n\n' +
        '- From the initial state, any jump $\\{1, 2, 3, 4\\}$ is legal.\n' +
        '- After an **odd** jump ($1$ or $3$), the next jump must be **even** ($2$ or $4$), and vice versa.\n' +
        '- **Rewards**: $-1$ per executed action/step; $+5$ upon catching the fly (`f`), $-5$ upon dying (`X`).\n' +
        '- **Tie-breaking**: Action order $\\{4, 3, 2, 1\\}$. Environment is deterministic.',
      figures: [
        {
          src: '/figures/exercises/pts2122_p6_frog.png',
          caption: 'Figure 4: Environment instance for the fRog & fly problem.',
        },
      ],
      subQuestions: [
        {
          id: 'pts2122-p6a',
          label: '(a) MDP Formulation & State-Transition Graph',
          prompt:
            'Formally define the state space (preserving the Markov property!), initial state, terminal states, actions, rewards, and draw the transition graph for Figure 4.',
          steps: [
            {
              title: 'Why Position Alone Violates the Markov Property (State Augmentation)',
              methodUsed: 'Markov State Design',
              unitRef: 'unit-5',
              explanation:
                'Because applicable actions depend on the **parity of the previous jump**, storing only the cell number $p \\in \\{1..10\\}$ would violate the **Markov property**! We must augment each non-terminal state with the previous-jump parity $m \\in \\{\\text{init}, \\text{odd}, \\text{even}\\}$:\n\n' +
                '- **Non-terminal reachable states $S$**: $(1,\\text{init})$, $(2,\\text{odd})$, $(4,\\text{odd})$, $(4,\\text{even})$, $(5,\\text{odd})$, $(5,\\text{even})$, $(8,\\text{odd})$, $(8,\\text{even})$ ($8$ states).\n' +
                '- **Initial state**: $s_0 = (1, \\text{init})$.\n' +
                '- **Terminal states $F$**: Goal $9(f)$ with $R(f) = +5$, and death states $3(X), 6(X), 7(X), 10(X)$ each with $R(X) = -5$.\n' +
                '- **Actions $A(p, m)$**: From `init`: $\\{4,3,2,1\\}$; from `odd`: $\\{4,2\\}$; from `even`: $\\{3,1\\}$, restricted to $p + a \\le 10$.\n' +
                '- **Transition $T$**: Deterministic: $(p, m) \\xrightarrow{a} (p+a, \\text{parity}(a))$ (or terminal if $p+a \\in \\{3,6,7,9,10\\}$).\n' +
                '- **Rewards**: $R(s, a) = -1$ for every step; $R(f) = +5$, $R(X) = -5$. Discount $\\gamma = 1.0$.',
              diagram:
                '                      (1, init)\n' +
                '       /a=4         /a=3       \\a=2        \\a=1\n' +
                '   (5, even)     (4, odd)      3(X)      (2, odd)\n' +
                '    /a=3  \\a=1   /a=4  \\a=2               /a=4  \\a=2\n' +
                '(8, odd)  6(X) (8,even) 6(X)            6(X)  (4, even)\n' +
                '   |a=2          |a=1                          /a=3  \\a=1\n' +
                '  10(X)         9(f) [+5]                    7(X)  (5, odd)\n' +
                '                                                    /a=4  \\a=2\n' +
                '                                                 9(f)[+5] 7(X)',
              result:
                'There are two winning paths to `9(f)`: `1 ─3→ 4 ─4→ 8 ─1→ 9(f)` (3 jumps, net return $+5-3 = +2$) and `1 ─1→ 2 ─2→ 4 ─1→ 5 ─4→ 9(f)` (4 jumps, net return $+5-4 = +1$).',
            },
          ],
          finalAnswer:
            'State $s = (\\text{cell}, \\text{lastParity})$ with 8 reachable non-terminal states, initial state $(1,\\text{init})$, terminal states $9(f)$ ($+5$) and $\\{3,6,7,10\\}(X)$ ($-5$), step reward $-1$, and deterministic transitions shown in the graph above.',
        },
        {
          id: 'pts2122-p6b',
          label: '(b) Q-Learning Execution (5 Episodes, α = 0.5, γ = 1.0)',
          prompt:
            'Run 5 episodes of Q-Learning starting from $\\hat{Q}(s,a) = 0$ with $\\alpha = 0.5, \\gamma = 1.0$, tie-break order $\\{4, 3, 2, 1\\}$. Show every update, the final Q-table, and the resulting policy.',
          steps: [
            {
              title: 'UCLM Terminal-Target Q-Learning Rule',
              methodUsed: 'Q-Learning',
              unitRef: 'unit-5',
              formula:
                '\\hat{Q}(s,a) \\leftarrow 0.5\\,\\hat{Q}(s,a) + 0.5\\,y, \\quad y = \\begin{cases} r + \\gamma R(s\') = -1 \\pm 5, & s\' \\in F \\\\ -1 + \\gamma \\max_{a\'} \\hat{Q}(s\', a\'), & s\' \\notin F \\end{cases}',
              explanation:
                'Under the UCLM Lesson 5 convention, every step incurs $r = -1$ and entering a terminal state adds $\\gamma R(s\')$, giving terminal targets $y = -1 + 5 = +4$ for `9(f)` and $y = -1 - 5 = -6$ for `X`. (Note: if the final jump did not incur $-1$, terminal targets would be $+5/-5$, producing the exact same 5 episodes, trajectories, and resulting policy with terminal Q-values $+2.5/-2.5$ instead of $+2.0/-3.0$.)',
              result: 'Action ties at equal Q-values always break by $\\{4, 3, 2, 1\\}$.',
            },
            {
              title: 'Step-by-Step Trace of All 5 Episodes',
              methodUsed: 'Q-Learning Updates',
              unitRef: 'unit-5',
              explanation: 'Execute 5 greedy episodes starting at $(1, \\text{init})$:',
              table: {
                caption: 'Q-Learning Trace Across 5 Episodes (α = 0.5, γ = 1.0)',
                headers: ['Ep', 'Step', 'State s', 'Action a', 'Next s\'', 'Target y', 'Update Q̂(s, a)'],
                rows: [
                  ['1', '1', '(1,init)', '4 (tie)', '(5,even)', '−1 + 0 = −1', '0.5(0)+0.5(−1) = −0.50'],
                  ['1', '2', '(5,even)', '3 (tie)', '(8,odd)', '−1 + 0 = −1', '0.5(0)+0.5(−1) = −0.50'],
                  ['1', '3', '(8,odd)', '2 (only)', '10(X)', '−1 + (−5) = −6', '0.5(0)+0.5(−6) = −3.00 (END)'],
                  ['2', '1', '(1,init)', '3 (tie 3,2,1)', '(4,odd)', '−1 + 0 = −1', '0.5(0)+0.5(−1) = −0.50'],
                  ['2', '2', '(4,odd)', '4 (tie 4,2)', '(8,even)', '−1 + 0 = −1', '0.5(0)+0.5(−1) = −0.50'],
                  ['2', '3', '(8,even)', '1 (only)', '9(f)', '−1 + 5 = +4', '0.5(0)+0.5(+4) = +2.00 (END)'],
                  ['3', '1', '(1,init)', '2 (tie 2,1)', '3(X)', '−1 + (−5) = −6', '0.5(0)+0.5(−6) = −3.00 (END)'],
                  ['4', '1', '(1,init)', '1 (0 > −0.5)', '(2,odd)', '−1 + 0 = −1', '0.5(0)+0.5(−1) = −0.50'],
                  ['4', '2', '(2,odd)', '4 (tie 4,2)', '6(X)', '−1 + (−5) = −6', '0.5(0)+0.5(−6) = −3.00 (END)'],
                  ['5', '1', '(1,init)', '4 (tie 4,3,1 at −0.5)', '(5,even)', '−1 + max(−0.5, 0) = −1', '0.5(−0.5)+0.5(−1) = −0.75'],
                  ['5', '2', '(5,even)', '1 (0 > −0.5)', '6(X)', '−1 + (−5) = −6', '0.5(0)+0.5(−6) = −3.00 (END)'],
                ],
              },
              result:
                'Watch Episode 5 carefully: at `(1, init)`, actions `{4, 3, 1}` are all tied at `-0.5`, so `{4, 3, 2, 1}` picks `4`! At `(5, even)`, untried action `1` (`0.0 > -0.5`) is picked and dies at `6(X)`.',
            },
            {
              title: 'Final Q-Table & Extracted Policy',
              methodUsed: 'Policy Extraction',
              unitRef: 'unit-5',
              table: {
                caption: 'Final Q-Table After 5 Episodes',
                headers: ['State s', 'a = 4', 'a = 3', 'a = 2', 'a = 1', 'Policy π(s)'],
                rows: [
                  ['(1, init)', '−0.75', '−0.50', '−3.00', '−0.50', '3 (tie 3,1 → 3)'],
                  ['(2, odd)', '−3.00', '—', '0.00', '—', '2'],
                  ['(4, odd)', '−0.50', '—', '0.00', '—', '2'],
                  ['(4, even)', '—', '0.00', '—', '0.00', '3 (tie → 3)'],
                  ['(5, odd)', '0.00', '—', '0.00', '—', '4 (tie → 4)'],
                  ['(5, even)', '—', '−0.50', '—', '−3.00', '3'],
                  ['(8, odd)', '—', '—', '−3.00', '—', '2'],
                  ['(8, even)', '—', '—', '—', '+2.00', '1'],
                ],
              },
              explanation:
                'After only 5 episodes, the positive $+2.00$ value at `((8, even), 1)` has not yet propagated back to `(4, odd)` or `(1, init)`. Consequently, following $\\pi$ from `(1, init)` takes `3 → (4, odd)`, then `2 → 6(X)` (suboptimal; more episodes are needed for full backup to `(1, init)`).',
              result:
                'Policy: $\\pi(1,\\text{init})=3$, $\\pi(2,\\text{odd})=2$, $\\pi(4,\\text{odd})=2$, $\\pi(4,\\text{even})=3$, $\\pi(5,\\text{odd})=4$, $\\pi(5,\\text{even})=3$, $\\pi(8,\\text{odd})=2$, $\\pi(8,\\text{even})=1$.',
            },
          ],
          finalAnswer:
            '**Policy after 5 episodes**: `(1,init)→3`, `(2,odd)→2`, `(4,odd)→2`, `(4,even)→3`, `(5,odd)→4`, `(5,even)→3`, `(8,odd)→2`, `(8,even)→1` (with final Q-values as tabulated above; not yet optimal because $+2.00$ at `(8,even)` has not backed up to `(1,init)` yet).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 7
    // =========================================================================
    {
      id: 'pts2122-p7',
      number: 'Problem 7',
      title: 'Deterministic 4-State Q-Learning (8 Steps) & Exploration Dilemma',
      topics: ['Q-Learning', 'Greedy Exploitation Trap', 'Exploration vs Exploitation', 'Discount Factor γ=1'],
      unitIds: ['unit-5'],
      crossRef:
        'Also appeared in the June 2021 Exam (Q.3); note that June 2021 asked for 5 steps, whereas this portfolio version asks for 8 steps!',
      statement:
        'Consider the deterministic 4-state transition graph (`A, B, C, D`, actions `a, b`, **no terminal states**) and initial Q-table shown below, with $\\alpha = 0.5$ and $\\gamma = 1$:\n\n' +
        '- **Transitions & local rewards**: $A \\xrightarrow{a,10} B$, $A \\xrightarrow{b,20} C$; $B \\xrightarrow{a,20} C$, $B \\xrightarrow{b,50} D$; $C \\xrightarrow{a,60} B$, $C \\xrightarrow{b,30} D$; $D \\xrightarrow{a,70} A$, $D \\xrightarrow{b,50} B$.\n' +
        '- **Initial Q-table**: $A:(1, 0)$, $B:(5, 2)$, $C:(1, 3)$, $D:(5, 2)$.\n\n' +
        'Perform the first **8 steps** of a greedy episode starting in state `A`, extract the resulting policy, determine whether it is optimal, and analyze whether running more steps in this infinite episode would improve it.',
      figures: [
        {
          src: '/figures/exercises/pts2122_p7_qlearning.png',
          caption: 'Transition graph with local rewards (left) and initial Q-table (right) for Problem 7.',
        },
      ],
      subQuestions: [
        {
          id: 'pts2122-p7a',
          label: '(a) First 8 Steps of Q-Learning Starting from State A',
          prompt:
            'Execute 8 greedy Q-learning steps ($\\alpha = 0.5, \\gamma = 1.0$) starting in state `A`, keeping the Q-table updated at every step.',
          steps: [
            {
              title: 'Step-by-Step TD Updates (Steps 1–8)',
              methodUsed: 'Q-Learning (Greedy)',
              unitRef: 'unit-5',
              formula: '\\hat{Q}(s, a) \\leftarrow 0.5\\,\\hat{Q}(s, a) + 0.5\\!\\left[r + 1.0 \\cdot \\max_{a\'} \\hat{Q}(s\', a\')\\right]',
              explanation:
                'At each step, pick $a = \\arg\\max_{a\'} \\hat{Q}(s, a\')$, observe $(r, s\')$, and update $\\hat{Q}(s, a)$ immediately:',
              table: {
                caption: 'Complete 8-Step Q-Learning Trace',
                headers: ['Step', 's', 'Greedy a', 'r', 's\'', 'max Q(s\')', 'Computation → New Q̂(s, a)'],
                rows: [
                  ['1', 'A', 'a (1 > 0)', '10', 'B', 'max(5, 2) = 5', '0.5(1) + 0.5(10 + 5) = 8.00'],
                  ['2', 'B', 'a (5 > 2)', '20', 'C', 'max(1, 3) = 3', '0.5(5) + 0.5(20 + 3) = 14.00'],
                  ['3', 'C', 'b (3 > 1)', '30', 'D', 'max(5, 2) = 5', '0.5(3) + 0.5(30 + 5) = 19.00'],
                  ['4', 'D', 'a (5 > 2)', '70', 'A', 'max(8, 0) = 8', '0.5(5) + 0.5(70 + 8) = 41.50'],
                  ['5', 'A', 'a (8 > 0)', '10', 'B', 'max(14, 2) = 14', '0.5(8) + 0.5(10 + 14) = 16.00'],
                  ['6', 'B', 'a (14 > 2)', '20', 'C', 'max(1, 19) = 19', '0.5(14) + 0.5(20 + 19) = 26.50'],
                  ['7', 'C', 'b (19 > 1)', '30', 'D', 'max(41.5, 2) = 41.5', '0.5(19) + 0.5(30 + 41.5) = 45.25'],
                  ['8', 'D', 'a (41.5 > 2)', '70', 'A', 'max(16, 0) = 16', '0.5(41.5) + 0.5(70 + 16) = 63.75'],
                ],
              },
              result: 'The agent cycles twice around `A → B → C → D → A`, updating ONLY `(A,a), (B,a), (C,b), (D,a)`.',
            },
            {
              title: 'Final Q-Table & Extracted Policy After 8 Steps',
              methodUsed: 'Policy Extraction',
              unitRef: 'unit-5',
              table: {
                caption: 'Q-Table After Step 8',
                headers: ['State', 'Q̂(s, a)', 'Q̂(s, b)', 'Policy π(s)'],
                rows: [
                  ['A', '16.00', '0.00', 'a'],
                  ['B', '26.50', '2.00', 'a'],
                  ['C', '1.00', '45.25', 'b'],
                  ['D', '63.75', '2.00', 'a'],
                ],
              },
              explanation:
                'The resulting policy is $\\pi(A)=a,\\; \\pi(B)=a,\\; \\pi(C)=b,\\; \\pi(D)=a$, inducing the 4-step cycle `A → B → C → D → A`.',
              result: 'Policy: $\\pi(A)=a,\\; \\pi(B)=a,\\; \\pi(C)=b,\\; \\pi(D)=a$.',
            },
          ],
          finalAnswer:
            '**Final Q-Table**: $A:(16.00, 0)$, $B:(26.50, 2)$, $C:(1, 45.25)$, $D:(63.75, 2)$. **Obtained Policy**: $\\pi(A)=a, \\pi(B)=a, \\pi(C)=b, \\pi(D)=a$.',
        },
        {
          id: 'pts2122-p7b',
          label: '(b) Optimality Analysis & Need for Exploration',
          prompt:
            'Is this policy optimal? Would running more steps in this infinite episode improve it, or are additional decisions needed?',
          steps: [
            {
              title: 'Comparing Average Reward per Step Across Graph Cycles',
              methodUsed: 'Cycle Return Analysis',
              unitRef: 'unit-5',
              explanation:
                'Compare the average reward per step of the obtained policy against other cycles in the graph:\n' +
                '- **Obtained policy** `A ─10→ B ─20→ C ─30→ D ─70→ A`: $(10 + 20 + 30 + 70)/4 = \\mathbf{32.5}$ per step.\n' +
                '- Cycle `B ─20→ C ─60→ B`: $(20 + 60)/2 = 40.0$ per step.\n' +
                '- Cycle `B ─50→ D ─50→ B` (using $(B,b)$ and $(D,b)$): $(50 + 50)/2 = \\mathbf{50.0}$ per step!\n' +
                '- Cycle `A ─20→ C ─60→ B ─50→ D ─70→ A`: $(20 + 60 + 50 + 70)/4 = \\mathbf{50.0}$ per step!\n\n' +
                'Therefore, the obtained policy ($32.5$/step) is **clearly NOT optimal**.',
              result: 'Policy is **suboptimal** ($32.5$/step vs. $50.0$/step achievable on `B ↔ D` or `A → C → B → D → A`).',
            },
            {
              title: 'Why More Pure-Greedy Steps Will Never Improve It (+ Required Decisions)',
              methodUsed: 'Exploration vs. Exploitation & Discounting',
              unitRef: 'unit-5',
              explanation:
                '1. **Will more steps improve it?** **NO!** Under pure greedy selection, every reward in the graph is positive, so $\\hat{Q}(A,a), \\hat{Q}(B,a), \\hat{Q}(C,b), \\hat{Q}(D,a)$ keep growing monotonically forever toward $+\\infty$, while the unvisited actions `(A,b), (B,b), (C,a), (D,b)` stay frozen at `0, 2, 1, 2`. The agent is permanently trapped in the suboptimal cycle `A → B → C → D → A`.\n' +
                '2. **Additional decisions required**:\n' +
                '   - **Add an exploration strategy**: Use **$\\varepsilon$-greedy** (with decaying $\\varepsilon > 0$) or an **exploration function** $f(u, n)$ so every $(s, a)$ pair is visited sufficiently often.\n' +
                '   - **Use a discount factor $\\gamma < 1$** (e.g., $\\gamma = 0.9$): Because there are **no terminal states** and all rewards are strictly positive, $\\gamma = 1$ causes all Q-values to diverge to $+\\infty$ without converging! Setting $\\gamma < 1$ guarantees finite, convergent Q-values bounded by $R_{\\max}/(1-\\gamma)$.',
              result: 'Two essential changes: (1) introduce **exploration** ($\\varepsilon$-greedy or exploration function) and (2) set **$\\gamma < 1$** so values converge on this infinite-horizon MDP.',
            },
          ],
          finalAnswer:
            '**Optimal?** **No** — its cycle averages $32.5$/step whereas `B ↔ D` (and `A→C→B→D→A`) achieves **$50.0$/step**. **More steps enough?** **No** — pure greedy keeps inflating the same 4 actions forever and never tries `(A,b), (B,b), (C,a), (D,b)`. **Required decisions**: (1) introduce **exploration** (e.g., $\\varepsilon$-greedy or exploration function) and (2) use **$\\gamma < 1$** so Q-values converge rather than diverging to $+\\infty$ in an MDP without terminal states.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 8
    // =========================================================================
    {
      id: 'pts2122-p8',
      number: 'Problem 8',
      title: '4-Queens Combinatorial Optimization: Hill-Climbing & Genetic Algorithm',
      topics: [
        '4-Queens',
        'Hill-Climbing',
        'Swap Neighbourhood',
        'Fitness-Proportionate Selection',
        'Rank Selection',
        'Permutation Crossover',
        'Truncation Replacement',
      ],
      unitIds: ['unit-6', 'unit-7', 'unit-8'],
      statement:
        'Consider the **4-Queens** problem using permutation representation $I[i] = j$ (row $i \\in \\{0,1,2,3\\}$ has its queen in column $j$). The objective function $f(I)$ to **minimize** is the total sum of bidirectional diagonal attacks received across all 4 queens, **accounting for occlusions** (one queen blocks another along the same diagonal). For $s_0 = (0, 1, 2, 3)$, $f(0,1,2,3) = 1 + 2 + 2 + 1 = 6$.',
      figures: [
        {
          src: '/figures/exercises/pts2122_p8_4queens.png',
          caption: 'Initial 4-Queens configuration s₀ = (0,1,2,3) and its 6 bidirectional attacks with occlusion.',
        },
      ],
      subQuestions: [
        {
          id: 'pts2122-p8a',
          label: '(a) Hill-Climbing (Max 4 Iterations, Systematic Swap Operator)',
          prompt:
            'Starting from $s_0 = (0, 1, 2, 3)$, execute at most 4 iterations of steepest-descent Hill-Climbing using the systematic interchange (swap) operator.',
          steps: [
            {
              title: 'Iteration 1: Expanding s₀ = (0, 1, 2, 3) (f = 6)',
              methodUsed: 'Steepest-Descent Hill Climbing',
              unitRef: 'unit-7',
              explanation:
                'Generate all $\\binom{4}{2} = 6$ swap neighbours systematically in lexicographic index-pair order `(0,1), (0,2), (0,3), (1,2), (1,3), (2,3)` and count bidirectional diagonal attacks with occlusions:',
              table: {
                caption: 'Iteration 1 Neighbourhood of s₀ = (0, 1, 2, 3) (f = 6)',
                headers: ['#', 'Swap (i, j)', 'Neighbour', 'Attacking Adjacent Diagonal Pairs', 'f (bidirectional)'],
                rows: [
                  ['x1', 'swap(0, 1)', '(1, 0, 2, 3)', '(0,1)-(1,0); (2,2)-(3,3)', '2 × 2 = 4'],
                  ['x2', 'swap(0, 2)', '(2, 1, 0, 3)', '(0,2)-(1,1)-(2,0) [2 pairs]; (1,1)-(3,3) [1 pair]', '3 × 2 = 6'],
                  ['x3', 'swap(0, 3)', '(3, 1, 2, 0)', '(1,1)-(2,2); (0,3)-(3,0) [unblocked]', '2 × 2 = 4'],
                  ['x4', 'swap(1, 2)', '(0, 2, 1, 3)', '(0,0)-(3,3) [unblocked]; (1,2)-(2,1)', '2 × 2 = 4'],
                  ['x5', 'swap(1, 3)', '(0, 3, 2, 1)', '(1,3)-(2,2)-(3,1) [2 pairs]; (0,0)-(2,2) [1 pair]', '3 × 2 = 6'],
                  ['x6', 'swap(2, 3)', '(0, 1, 3, 2)', '(0,0)-(1,1); (2,3)-(3,2)', '2 × 2 = 4'],
                ],
              },
              result:
                'Best score is $f = 4$ (tied among `x1, x3, x4, x6`). Following standard `score < currentScore` strict update, move to the first best neighbour **$s_1 = (1, 0, 2, 3)$ ($f = 4$)**.',
            },
            {
              title: 'Iteration 2 & Iteration 3: Reaching the Global Optimum f = 0!',
              methodUsed: 'Steepest-Descent Hill Climbing',
              unitRef: 'unit-7',
              explanation:
                '- **Iteration 2** from $s_1 = (1, 0, 2, 3)$ ($f = 4$):\n' +
                '  - `swap(0,1) → (0,1,2,3)` ($f=6$), `swap(0,2) → (2,0,1,3)` ($f=2$), `swap(0,3) → (3,0,2,1)` ($f=2$), `swap(1,2) → (1,2,0,3)` ($f=2$), `swap(1,3) → (1,3,2,0)` ($f=2$), `swap(2,3) → (1,0,3,2)` ($f=8$).\n' +
                '  - Move to first best neighbour **$s_2 = (2, 0, 1, 3)$ ($f = 2$)**.\n' +
                '- **Iteration 3** from $s_2 = (2, 0, 1, 3)$ ($f = 2$):\n' +
                '  - `swap(0,1) → (0,2,1,3)` ($f=4$), `swap(0,2) → (1,0,2,3)` ($f=4$), `swap(0,3) → (3,0,1,2)` ($f=6$), `swap(1,2) → (2,1,0,3)` ($f=6$), `swap(1,3) → (2,3,1,0)` ($f=4$), **`swap(2,3) → (2,0,3,1)` ($f=0$)**!\n' +
                '  - Move to **$s_3 = (2, 0, 3, 1)$ ($f = 0$)** — **Global Optimum reached in 3 iterations!** (Iteration 4 is unnecessary because $f = 0$ cannot be improved.)',
              result: 'Global optimum $s^* = (2, 0, 3, 1)$ ($f = 0$, zero attacks) found in **3 iterations**!',
            },
          ],
          finalAnswer:
            'Hill-Climbing finds the **global optimum $(2, 0, 3, 1)$ with $f = 0$** in **3 iterations**: $(0,1,2,3)[6] \\to (1,0,2,3)[4] \\to (2,0,1,3)[2] \\to (2,0,3,1)[0]$.',
        },
        {
          id: 'pts2122-p8b',
          label: '(b) GA Selection Probabilities: Fitness-Proportionate vs. Rank-Based',
          prompt:
            'Using the 6 neighbours from Iteration 1 as a GA population, compute selection probabilities under (1) fitness-proportionate and (2) rank-based selection, and compare both.',
          steps: [
            {
              title: 'Minimization-to-Maximization Conversion for Fitness-Proportionate Selection',
              methodUsed: 'Fitness-Proportionate Selection (Unit 8)',
              unitRef: 'unit-8',
              formula:
                'f\'(x) = \\frac{1}{f(x)} \\quad (\\text{or } f_{\\max} - f(x)), \\qquad p_{\\text{sel}}(x_i) = \\frac{f\'(x_i)}{\\sum_{j=1}^6 f\'(x_j)}',
              explanation:
                'Because 4-Queens is a **minimization** problem, we **cannot** use raw $f(x)$ directly (that would give higher probability to worse solutions with $f=6$!). Following Unit 8, we transform $f(x)$ to a maximization fitness $f\'(x)$:\n' +
                '- **Inverse transform $f\'(x) = 1/f(x)$** (valid since all $f > 0$): $4$ individuals have $1/4 = 0.25$ and $2$ have $1/6 \\approx 0.1667$; sum $= 4(0.25) + 2(1/6) = 4/3 \\approx 1.3333$. Thus $p(f=4) = \\frac{1/4}{4/3} = \\mathbf{3/16 = 18.75\\%}$ and $p(f=6) = \\frac{1/6}{4/3} = \\mathbf{2/16 = 12.50\\%}$.\n' +
                '- *(Note: with $f\'(x) = f_{\\max} - f(x) = 6 - f(x)$, the four $f=4$ individuals get $f\'=2 \\implies 25\\%$ each, while the two $f=6$ individuals get $f\'=0 \\implies 0\\%$ — losing all diversity from $x_2, x_5$!)*',
              result: 'With $f\' = 1/f$: $p = 18.75\\%$ for $f=4$ (`x1,x3,x4,x6`) and $12.50\\%$ for $f=6$ (`x2,x5`).',
            },
            {
              title: 'Rank-Based Selection & Comparison',
              methodUsed: 'Rank-Based Selection (Unit 8)',
              unitRef: 'unit-8',
              formula:
                'p_{\\text{rank}}(x_i) = \\frac{N - \\text{pos}(x_i) + 1}{\\sum_{j=1}^{N} j} = \\frac{2(N - \\text{pos}(x_i) + 1)}{N^2 + N}, \\qquad \\sum_{j=1}^6 j = 21',
              explanation:
                'Sort the 6 individuals in **ascending** order of $f$ (best = $\\text{pos}\\ 1$, worst = $\\text{pos}\\ 6$). Breaking ties by generation order assigns positions `x1:1, x3:2, x4:3, x6:4, x2:5, x5:6`. (If tied ranks are averaged instead, the four $f=4$ share avg pos $2.5 \\implies p = 4.5/21 = 21.43\\%$ each and the two $f=6$ share avg pos $5.5 \\implies p = 1.5/21 = 7.14\\%$ each.)',
              table: {
                caption: 'Selection Probabilities Comparison (N = 6)',
                headers: ['Ind', 'Config', 'f(x)', 'Prop. (1/f)', 'Prop. (f_max−f)', 'Rank (order ties)', 'Rank (avg ties)'],
                rows: [
                  ['x1', '(1, 0, 2, 3)', '4', '3/16 = 18.75%', '25.00%', '6/21 = 28.57%', '21.43%'],
                  ['x2', '(2, 1, 0, 3)', '6', '2/16 = 12.50%', '0.00%', '2/21 = 9.52%', '7.14%'],
                  ['x3', '(3, 1, 2, 0)', '4', '3/16 = 18.75%', '25.00%', '5/21 = 23.81%', '21.43%'],
                  ['x4', '(0, 2, 1, 3)', '4', '3/16 = 18.75%', '25.00%', '4/21 = 19.05%', '21.43%'],
                  ['x5', '(0, 3, 2, 1)', '6', '2/16 = 12.50%', '0.00%', '1/21 = 4.76%', '7.14%'],
                  ['x6', '(0, 1, 3, 2)', '4', '3/16 = 18.75%', '25.00%', '3/21 = 14.29%', '21.43%'],
                ],
              },
              result:
                '**Comparison**: Rank-based works **directly on minimization** without scale-sensitive conversions and never assigns $0\\%$ to the worst individuals (unlike $f_{\\max}-f$). However, breaking ties arbitrarily by order gives unequal probabilities ($28.57\\%$ vs $14.29\\%$) to individuals with the exact same fitness $f=4$, whereas $1/f$ (or averaged ranks) treats equally fit individuals identically.',
            },
          ],
          finalAnswer:
            '**Fitness-Proportionate ($1/f$)**: `x1, x3, x4, x6` $= 18.75\\%$; `x2, x5` $= 12.50\\%$ (or $25\\%/0\\%$ under $f_{\\max}-f$). **Rank-Based**: `x1: 6/21 (28.57%)`, `x3: 5/21 (23.81%)`, `x4: 4/21 (19.05%)`, `x6: 3/21 (14.29%)`, `x2: 2/21 (9.52%)`, `x5: 1/21 (4.76%)` (with averaged ties: $21.43\\%$ for $f=4$, $7.14\\%$ for $f=6$). Rank-based avoids minimization-scaling issues and preserves diversity, though arbitrary tie ordering introduces bias among equal-fitness solutions.',
        },
        {
          id: 'pts2122-p8c',
          label: '(c) Permutation Crossover on Pairs (Central 2 Positions)',
          prompt:
            'Pair `(x1, x2)`, `(x3, x4)`, `(x5, x6)` and apply permutation crossover using the two central positions (between cut points 1 and 4, i.e., 0-indexed positions 1 and 2).',
          steps: [
            {
              title: 'Two-Point Center Crossover (2PCX) Step-by-Step',
              methodUsed: '2PCX Permutation Crossover (Unit 8)',
              unitRef: 'unit-8',
              explanation:
                'In **2PCX** (Unit 8, cut points after position 1 and before position 4, so the two central slots are indices `1, 2`), each child copies the **outer positions** `(0 and 3)` from its primary parent and fills the **two central positions** with the remaining two values in the order they appear in the other parent:\n\n' +
                '- **Pair 1**: `x1 = (1 | 0, 2 | 3)` $\\times$ `x2 = (2 | 1, 0 | 3)`:\n' +
                '  - `c1`: outer `(1, _, _, 3)`, missing `{0, 2}` appear in `x2` as `2, 0` $\\implies$ **`c1 = (1, 2, 0, 3)`** ($f = 2$! Improved!).\n' +
                '  - `c2`: outer `(2, _, _, 3)`, missing `{0, 1}` appear in `x1` as `1, 0` $\\implies$ **`c2 = (2, 1, 0, 3)`** ($f = 6$).\n' +
                '- **Pair 2**: `x3 = (3 | 1, 2 | 0)` $\\times$ `x4 = (0 | 2, 1 | 3)`:\n' +
                '  - `c3`: outer `(3, _, _, 0)`, missing `{1, 2}` appear in `x4` as `2, 1` $\\implies$ **`c3 = (3, 2, 1, 0)`** ($f = 6$).\n' +
                '  - `c4`: outer `(0, _, _, 3)`, missing `{1, 2}` appear in `x3` as `1, 2` $\\implies$ **`c4 = (0, 1, 2, 3)`** ($f = 6$).\n' +
                '- **Pair 3**: `x5 = (0 | 3, 2 | 1)` $\\times$ `x6 = (0 | 1, 3 | 2)`:\n' +
                '  - `c5`: outer `(0, _, _, 1)`, missing `{2, 3}` appear in `x6` as `3, 2` $\\implies$ **`c5 = (0, 3, 2, 1)`** ($f = 6$).\n' +
                '  - `c6`: outer `(0, _, _, 2)`, missing `{1, 3}` appear in `x5` as `3, 1` $\\implies$ **`c6 = (0, 3, 1, 2)`** ($f = 2$! Improved!).',
              table: {
                caption: 'Offspring Comparison: 2PCX vs. PMX (Central Segment [1..2])',
                headers: ['Pair', 'Parents', '2PCX Offspring (f)', 'PMX Offspring (f) [Alternative]'],
                rows: [
                  ['1', '(1,0,2,3) × (2,1,0,3)', 'c1=(1,2,0,3) [f=2], c2=(2,1,0,3) [f=6]', 'c1=(1,0,2,3) [f=4], c2=(2,1,0,3) [f=6]'],
                  ['2', '(3,1,2,0) × (0,2,1,3)', 'c3=(3,2,1,0) [f=6], c4=(0,1,2,3) [f=6]', 'c3=(0,1,2,3) [f=6], c4=(3,2,1,0) [f=6]'],
                  ['3', '(0,3,2,1) × (0,1,3,2)', 'c5=(0,3,2,1) [f=6], c6=(0,3,1,2) [f=2]', 'c5=(0,3,2,1) [f=6], c6=(0,1,3,2) [f=4]'],
                ],
              },
              result:
                '2PCX generates two genuinely improved offspring: `c1 = (1, 2, 0, 3)` ($f=2$) and `c6 = (0, 3, 1, 2)` ($f=2$). (PMX is also verified in the table above for completeness.)',
            },
          ],
          finalAnswer:
            '**2PCX Offspring $P\'_t$**: `c1=(1,2,0,3)[f=2]`, `c2=(2,1,0,3)[f=6]`, `c3=(3,2,1,0)[f=6]`, `c4=(0,1,2,3)[f=6]`, `c5=(0,3,2,1)[f=6]`, `c6=(0,3,1,2)[f=2]`. *(Under PMX: `(1,0,2,3)[4], (2,1,0,3)[6], (0,1,2,3)[6], (3,2,1,0)[6], (0,3,2,1)[6], (0,1,3,2)[4]`.)*',
        },
        {
          id: 'pts2122-p8d',
          label: '(d) Truncation Replacement',
          prompt:
            'Combine the initial population $P_t$ and the crossover offspring $P\'_t$ and apply truncation replacement to obtain $P_{t+1}$ of size $N = 6$.',
          steps: [
            {
              title: 'Select Best N = 6 Individuals from P_t ∪ P\'_t',
              methodUsed: 'Truncation Replacement (Unit 8)',
              unitRef: 'unit-8',
              explanation:
                'Pool all $12$ individuals from $P_t \\cup P\'_t$, sort in **ascending** order of $f(x)$ (minimization), and break ties in favour of the **new generation $P\'_t$** (UCLM Unit 8 convention):',
              table: {
                caption: 'Truncation Replacement Ranking (Using 2PCX Offspring)',
                headers: ['Rank', 'Individual', 'Source', 'Config', 'f(x)', 'Status in P_{t+1}'],
                rows: [
                  ['1', 'c1', 'Offspring P\'_t', '(1, 2, 0, 3)', '2', 'KEPT'],
                  ['2', 'c6', 'Offspring P\'_t', '(0, 3, 1, 2)', '2', 'KEPT'],
                  ['3', 'x1', 'Parent P_t', '(1, 0, 2, 3)', '4', 'KEPT'],
                  ['4', 'x3', 'Parent P_t', '(3, 1, 2, 0)', '4', 'KEPT'],
                  ['5', 'x4', 'Parent P_t', '(0, 2, 1, 3)', '4', 'KEPT'],
                  ['6', 'x6', 'Parent P_t', '(0, 1, 3, 2)', '4', 'KEPT'],
                  ['7–12', 'c2, c3, c4, c5, x2, x5', 'Both', 'all f = 6', '6', 'Discarded'],
                ],
              },
              result:
                'Under 2PCX, $P_{t+1} = \\{(1,2,0,3)[2],\\; (0,3,1,2)[2],\\; (1,0,2,3)[4],\\; (3,1,2,0)[4],\\; (0,2,1,3)[4],\\; (0,1,3,2)[4]\\}$ (mean $f$ improves from $4.67$ to $3.33$!). *(Note: if PMX offspring were used, the six $f=4$ individuals `{c1, c6, x1, x3, x4, x6}` are kept, with offspring `c1, c6` prioritized first.)*',
            },
          ],
          finalAnswer:
            '**New Population $P_{t+1}$ (2PCX + Truncation)**: `{(1,2,0,3)[f=2], (0,3,1,2)[f=2], (1,0,2,3)[f=4], (3,1,2,0)[f=4], (0,2,1,3)[f=4], (0,1,3,2)[f=4]}` (all six $f=6$ individuals discarded).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 9
    // =========================================================================
    {
      id: 'pts2122-p9',
      number: 'Problem 9',
      title: 'Number Partitioning Problem: Genetic Algorithm Design',
      topics: ['Binary Representation', 'Fitness Design', 'Proportional Selection', 'Binary Crossover'],
      unitIds: ['unit-6', 'unit-8'],
      crossRef: 'Also appeared identically in the June 2021 Exam (Q.4).',
      statement:
        'Given a multiset of $n$ natural numbers $R = \\{r_1, \\dots, r_n\\}$, partition $R$ into two disjoint sets $A$ and $B$ ($A \\cup B = R,\\; A \\cap B = \\emptyset$) to minimize:\n' +
        '$$\\min \\left| \\sum_{r_i \\in A} r_i - \\sum_{r_j \\in B} r_j \\right|$$\n' +
        'Design a Genetic Algorithm and illustrate all components on $R = \\{r_1=5, r_2=4, r_3=1, r_4=8, r_5=3, r_6=9, r_7=5\\}$ (total sum $S = 35$).',
      subQuestions: [
        {
          id: 'pts2122-p9a',
          label: '(a) Chromosome Representation & Two Detailed Examples',
          prompt: 'Formally describe the representation and give two concrete examples for $R = \\{5, 4, 1, 8, 3, 9, 5\\}$.',
          steps: [
            {
              title: 'Fixed-Length Binary Vector Encoding',
              methodUsed: 'Constrained-Free Binary Representation',
              unitRef: 'unit-6',
              formula: 'c = (c_1, c_2, \\dots, c_n) \\in \\{0, 1\\}^n, \\qquad c_i = \\begin{cases} 0 & \\text{if } r_i \\in A \\\\ 1 & \\text{if } r_i \\in B \\end{cases}',
              explanation:
                'Every binary vector of length $n$ automatically satisfies $A \\cup B = R$ and $A \\cap B = \\emptyset$ with **zero infeasible states** (search space size $|C| = 2^n$; for $n=7$, $2^7 = 128$, or $2^6 = 64$ if $c_1=0$ is fixed to remove $A \\leftrightarrow B$ symmetry).\n\n' +
                '**Two concrete individuals for $R = (5, 4, 1, 8, 3, 9, 5)$**:\n' +
                '- **$I_1 = (0, 1, 0, 1, 0, 1, 0)$**: $A = \\{r_1, r_3, r_5, r_7\\} = \\{5, 1, 3, 5\\}$ (sum $= 14$), $B = \\{r_2, r_4, r_6\\} = \\{4, 8, 9\\}$ (sum $= 21$).\n' +
                '- **$I_2 = (0, 0, 1, 0, 1, 1, 1)$**: $A = \\{r_1, r_2, r_4\\} = \\{5, 4, 8\\}$ (sum $= 17$), $B = \\{r_3, r_5, r_6, r_7\\} = \\{1, 3, 9, 5\\}$ (sum $= 18$).',
              result: '$I_1 = (0,1,0,1,0,1,0)$ and $I_2 = (0,0,1,0,1,1,1)$ represent valid complementary partitions of $R$.',
            },
          ],
          finalAnswer:
            'Binary vector $c \\in \\{0,1\\}^n$ ($0 \\Rightarrow A$, $1 \\Rightarrow B$). Examples: $I_1=(0,1,0,1,0,1,0)$ ($A=\\{5,1,3,5\\}$, $B=\\{4,8,9\\}$) and $I_2=(0,0,1,0,1,1,1)$ ($A=\\{5,4,8\\}$, $B=\\{1,3,9,5\\}$).',
        },
        {
          id: 'pts2122-p9b',
          label: '(b) Formal Fitness Function & Evaluation of I₁ and I₂',
          prompt: 'Define the fitness function formally and evaluate $I_1$ and $I_2$.',
          steps: [
            {
              title: 'Objective Difference d(c) and Maximization Fitness f(c)',
              methodUsed: 'Fitness Design (Minimization → Maximization)',
              unitRef: 'unit-8',
              formula:
                'd(c) = \\left| \\sum_{i=1}^{n} (1 - c_i) r_i - \\sum_{i=1}^{n} c_i r_i \\right| = \\left| \\sum_{i=1}^{n} (1 - 2c_i) r_i \\right|, \\qquad f(c) = \\frac{1}{1 + d(c)}',
              explanation:
                'Because the raw objective $d(c) \\ge 0$ is minimized (with optimum $0$, or $1$ when $\\sum r_i$ is odd as here since $35$ is odd) and GAs use positive **maximized** fitness for proportional selection, we define $f(c) = \\frac{1}{1 + d(c)} \\in (0, 1]$ (avoiding division by zero when $d(c) = 0$!).\n\n' +
                '- **Evaluate $I_1 = (0,1,0,1,0,1,0)$**: $d(I_1) = |14 - 21| = 7 \\implies f(I_1) = \\frac{1}{1 + 7} = \\frac{1}{8} = 0.125$.\n' +
                '- **Evaluate $I_2 = (0,0,1,0,1,1,1)$**: $d(I_2) = |17 - 18| = 1 \\implies f(I_2) = \\frac{1}{1 + 1} = \\frac{1}{2} = 0.500$ (globally optimal for $\\sum r_i = 35$!).',
              result: '$d(I_1)=7 \\Rightarrow f(I_1)=0.125$; $d(I_2)=1 \\Rightarrow f(I_2)=0.500$.',
            },
          ],
          finalAnswer:
            '$f(c) = \\frac{1}{1 + |\\sum_{i=1}^n (1-2c_i)r_i|}$ (to maximize). Evaluations: $f(I_1) = 1/8 = 0.125$ ($d=7$) and $f(I_2) = 1/2 = 0.500$ ($d=1$).',
        },
        {
          id: 'pts2122-p9c',
          label: '(c) Fitness-Proportionate Selection Probabilities',
          prompt: 'Compute the proportional selection probability for each individual assuming $P = \\{I_1, I_2\\}$.',
          steps: [
            {
              title: 'Roulette-Wheel Normalization',
              methodUsed: 'Fitness-Proportionate Selection',
              unitRef: 'unit-8',
              formula: 'p_{\\text{sel}}(I_k) = \\frac{f(I_k)}{f(I_1) + f(I_2)}',
              calculation:
                '$$f(I_1) + f(I_2) = 0.125 + 0.500 = 0.625 = \\frac{5}{8}$$\n' +
                '$$p_{\\text{sel}}(I_1) = \\frac{0.125}{0.625} = \\frac{1}{5} = 0.20\\ (20\\%), \\qquad p_{\\text{sel}}(I_2) = \\frac{0.500}{0.625} = \\frac{4}{5} = 0.80\\ (80\\%)$$',
              explanation:
                'Using $f(c) = 1/(1 + d(c))$ cleanly rewards the much closer partition $I_2$ ($d=1$) with $4\\times$ the selection probability of $I_1$ ($d=7$), while keeping $p_{\\text{sel}}(I_1) > 0$ so $I_1$\'s genetic material is not immediately eliminated. *(Note: using $f_{\\text{alt}}(c) = S - d(c) = 35 - d(c)$ would yield $f(I_1)=28, f(I_2)=34 \\implies p(I_1)=45.16\\%, p(I_2)=54.84\\%$ — much weaker selective pressure due to scale shift.)*',
              result: '$p_{\\text{sel}}(I_1) = 20\\%$ and $p_{\\text{sel}}(I_2) = 80\\%$.',
            },
          ],
          finalAnswer:
            'With $f(c)=\\frac{1}{1+d(c)}$: **$p_{\\text{sel}}(I_1) = 0.20$ ($20\\%$)** and **$p_{\\text{sel}}(I_2) = 0.80$ ($80\\%$)**.',
        },
        {
          id: 'pts2122-p9d',
          label: '(d) Suitable Crossover Operator & Application',
          prompt: 'Choose the most suitable crossover operator for this binary encoding and apply it to $I_1$ and $I_2$.',
          steps: [
            {
              title: 'Binary Crossover Selection (1-Point / Uniform) & Worked Application',
              methodUsed: 'Binary Crossover (Unit 8)',
              unitRef: 'unit-8',
              explanation:
                'Because the chromosome is an **unconstrained binary vector** (every bit string is valid, and there is **no positional adjacency** among elements of set $R$), standard binary operators — **one-point**, **two-point**, or especially **uniform crossover** (which has zero positional bias since set elements have no inherent ordering) — are closed and ideal.\n\n' +
                '**Worked example — One-point crossover at cut point $k = 3$** (after gene 3):\n' +
                '- $I_1 = (0, 1, 0 \\mid 1, 0, 1, 0)$\n' +
                '- $I_2 = (0, 0, 1 \\mid 0, 1, 1, 1)$\n' +
                '- Exchange tails (genes 4..7):\n' +
                '  - $C_1 = (0, 1, 0 \\mid 0, 1, 1, 1)$: $A = \\{5, 1, 8\\} = 14$, $B = \\{4, 3, 9, 5\\} = 21 \\implies d(C_1) = 7,\\; f(C_1) = 0.125$.\n' +
                '  - $C_2 = (0, 0, 1 \\mid 1, 0, 1, 0)$: $A = \\{5, 4, 3, 5\\} = 17$, $B = \\{1, 8, 9\\} = 18 \\implies d(C_2) = 1,\\; f(C_2) = 0.500$.',
              result:
                'Both children are valid partitions with zero repair needed (`C1` and `C2` are new chromosomes distinct from both parents!).',
            },
          ],
          finalAnswer:
            '**Suitable operator**: Standard binary crossover (**uniform crossover** is ideal because set elements have no positional order; **1-point** or **2-point** also work cleanly and are closed). Applying 1-point crossover at $k=3$ to $I_1, I_2$ produces $C_1=(0,1,0,0,1,1,1)$ ($d=7, f=0.125$) and $C_2=(0,0,1,1,0,1,0)$ ($d=1, f=0.500$).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 10
    // =========================================================================
    {
      id: 'pts2122-p10',
      number: 'Problem 10',
      title: 'Capacitated TSP Variant with Permutation Representation',
      topics: ['Permutation Decoding', 'Multi-Objective Evaluation', 'Swap Neighbourhood', 'Representation Redundancy'],
      unitIds: ['unit-6', 'unit-7'],
      crossRef: 'Also appeared identically in the January 2021 Exam (Q.4).',
      statement:
        'Consider a capacitated TSP variant with $n$ cities $c_1, \\dots, c_n$, delivery weights $w_i$ (denoted $p_i$ in text), vehicle maximum capacity $W$, and distance matrix $d_{i,j}$. We seek a route visiting $k \\le n$ cities that **maximizes total delivered weight without exceeding $W$** while **minimizing total distance travelled**.\n\n' +
        'The configuration representation is **obligatorily a permutation of all $n$ cities**, e.g., for $n=5$: $x = [2, 4, 3, 1, 5]$.',
      subQuestions: [
        {
          id: 'pts2122-p10a',
          label: '(a) Formal Decoding Procedure & Example (n = 5, w_i = i, W = 5)',
          prompt:
            'Formally explain how to decode a full permutation into a valid route and illustrate with $x = [2, 4, 3, 1, 5]$, $w_i = i$, $W = 5$.',
          steps: [
            {
              title: 'Greedy Capacity-Respecting Scan Decoder (First-Fit)',
              methodUsed: 'Genotype-to-Phenotype Decoding',
              unitRef: 'unit-6',
              explanation:
                'Given a permutation $\\pi = (\\pi_1, \\pi_2, \\dots, \\pi_n)$, initialize an empty route $R = []$ and current load $L = 0$. Scan $j = 1, \\dots, n$ from left to right:\n' +
                '- If $L + w_{\\pi_j} \\le W$, append $\\pi_j$ to $R$ and set $L \\leftarrow L + w_{\\pi_j}$.\n' +
                '- Otherwise, **skip** $\\pi_j$ and continue scanning (so lighter cities later in the permutation can still fill remaining capacity!).\n\n' +
                '*(Note: A simpler "prefix-stop" decoder stops at the first city that overflows $W$, which would decode $[2, 4, 3, 1, 5]$ to $[2]$ with load $2/5$; the scan decoder strictly dominates it in capacity utilization while always returning a valid route with $L \\le W$.)*\n\n' +
                '**Worked Example** on $x = [2, 4, 3, 1, 5]$ with $w_i = i$ and $W = 5$:\n' +
                '1. City $2$ ($w_2 = 2$): $0 + 2 = 2 \\le 5 \\implies$ **include** ($R=[2], L=2$).\n' +
                '2. City $4$ ($w_4 = 4$): $2 + 4 = 6 > 5 \\implies$ skip.\n' +
                '3. City $3$ ($w_3 = 3$): $2 + 3 = 5 \\le 5 \\implies$ **include** ($R=[2, 3], L=5$).\n' +
                '4. City $1$ ($w_1 = 1$): $5 + 1 = 6 > 5 \\implies$ skip.\n' +
                '5. City $5$ ($w_5 = 5$): $5 + 5 = 10 > 5 \\implies$ skip.',
              result: 'Decoded valid route: **$R = [2, 3]$** with total delivered weight $L = 2 + 3 = 5 \\le W = 5$.',
            },
          ],
          finalAnswer:
            'Scan $\\pi_1, \\dots, \\pi_n$ left-to-right, appending $\\pi_j$ whenever $L + w_{\\pi_j} \\le W$ (skipping cities that would exceed $W$). For $[2, 4, 3, 1, 5]$ ($w_i=i, W=5$), the decoded route is **$R = [2, 3]$** ($L = 5$).',
        },
        {
          id: 'pts2122-p10b',
          label: '(b) Evaluation Function, Optimization Direction & Example Evaluation',
          prompt:
            'Define an evaluation function combining maximizing delivered weight (within $W$) and minimizing distance, state whether to maximize or minimize it, and evaluate the example with $d_{ij} = i \\times j$.',
          steps: [
            {
              title: 'Scalarized Combined Objective Function (Minimization or Maximization)',
              methodUsed: 'Multi-Objective Scalarization',
              unitRef: 'unit-6',
              formula:
                'D(R) = \\sum_{t=1}^{k-1} d_{r_t, r_{t+1}} + d_{r_k, r_1}, \\qquad L(R) = \\sum_{t=1}^{k} w_{r_t} \\le W',
              explanation:
                'Because decoding guarantees $L(R) \\le W$ (no infeasible solutions), we must combine two competing goals: **maximize load $L(R)$** (equivalently minimize unused capacity $W - L(R)$) and **minimize tour distance $D(R)$**.\n\n' +
                'A clean **minimization** objective (with primary priority on maximizing load via a large weight $M > D_{\\max}$, or trade-off weight $\\lambda > 0$):\n' +
                '$$f(x) = M \\cdot (W - L(R)) + D(R) \\qquad (\\text{MINIMIZE})$$\n' +
                '*(Equivalently, as a **maximization** function: $f_{\\max}(x) = \\alpha L(R) - \\beta D(R)$ or $f_{\\max}(x) = \\frac{L(R)}{1 + D(R)}$.)* Minimizing $f(x) = M(W - L(R)) + D(R)$ is ideal because unused capacity $W - L(R) \\ge 0$ and distance $D(R) \\ge 0$ are both non-negative penalties to reduce; choosing $M > D_{\\max}$ ensures a fuller vehicle is always preferred, and among equal-load routes the shortest distance wins!\n\n' +
                '**Evaluation of $x = [2, 4, 3, 1, 5] \\mapsto R = [2, 3]$** ($w_i = i, d_{ij} = i \\times j, W = 5$):\n' +
                '- Loaded weight: $L(R) = w_2 + w_3 = 2 + 3 = 5$, so unused capacity $W - L(R) = 0$.\n' +
                '- Distance: closed tour $2 \\to 3 \\to 2$ has $D_{\\text{closed}}(R) = d_{2,3} + d_{3,2} = (2\\times 3) + (3\\times 2) = 6 + 6 = \\mathbf{12}$ *(open path $2 \\to 3$ has $D_{\\text{open}}(R) = d_{2,3} = \\mathbf{6}$)*.',
              result:
                'For $R = [2, 3]$: $W - L(R) = 0$ and $D_{\\text{closed}} = 12$ ($D_{\\text{open}} = 6$), so $f([2,4,3,1,5]) = M(0) + 12 = \\mathbf{12}$ (or $6$ if open path).',
            },
          ],
          finalAnswer:
            '**Evaluation function (MINIMIZE)**: $f(x) = M(W - L(R)) + D(R)$ (with $M > D_{\\max}$ so maximizing load within $W$ has priority and shorter distance breaks ties). For $x = [2,4,3,1,5] \\mapsto R = [2,3]$: $L(R)=5=W$, $D_{\\text{closed}}=d_{2,3}+d_{3,2}=12$ (open $d_{2,3}=6$), giving **$f(x) = 12$** (closed) or **$6$** (open).',
        },
        {
          id: 'pts2122-p10c',
          label: '(c) Neighbourhood Operator & Full Neighbourhood of [2, 4, 3, 1, 5]',
          prompt: 'Propose a closed neighbourhood operator for permutations and list the complete neighbourhood of $[2, 4, 3, 1, 5]$.',
          steps: [
            {
              title: 'Swap (Interchange) Operator on 5-Permutations',
              methodUsed: 'Swap Neighbourhood (Unit 7)',
              unitRef: 'unit-7',
              formula: '|N_{\\text{swap}}(x)| = \\binom{n}{2} = \\frac{n(n-1)}{2} = \\binom{5}{2} = 10',
              explanation:
                'The **swap (interchange)** operator exchanges the cities at two distinct positions $1 \\le i < j \\le n$. It is closed on permutations (always yields a valid permutation of all $n$ cities) and connected. *(Alternatively, 2-opt or insertion are also closed permutation operators.)*',
              table: {
                caption: 'Complete Swap Neighbourhood of [2, 4, 3, 1, 5] (10 Neighbours)',
                headers: ['#', 'Swapped Positions (1-based)', 'Neighbour Configuration', 'Decoded Route (Scan)'],
                rows: [
                  ['1', '(1, 2)', '[4, 2, 3, 1, 5]', '[4, 1] (w=5)'],
                  ['2', '(1, 3)', '[3, 4, 2, 1, 5]', '[3, 2] (w=5)'],
                  ['3', '(1, 4)', '[1, 4, 3, 2, 5]', '[1, 4] (w=5)'],
                  ['4', '(1, 5)', '[5, 4, 3, 1, 2]', '[5] (w=5)'],
                  ['5', '(2, 3)', '[2, 3, 4, 1, 5]', '[2, 3] (w=5)'],
                  ['6', '(2, 4)', '[2, 1, 3, 4, 5]', '[2, 1] (w=3)'],
                  ['7', '(2, 5)', '[2, 5, 3, 1, 4]', '[2, 3] (w=5)'],
                  ['8', '(3, 4)', '[2, 4, 1, 3, 5]', '[2, 1] (w=3)'],
                  ['9', '(3, 5)', '[2, 4, 5, 1, 3]', '[2, 1] (w=3)'],
                  ['10', '(4, 5)', '[2, 4, 3, 5, 1]', '[2, 3] (w=5)'],
                ],
              },
              result: 'All $10$ swap neighbours are listed above (notice how neighbours #5, #7, #10 decode to the exact same route `[2, 3]` as $x$!).',
            },
          ],
          finalAnswer:
            '**Swap operator** ($\\binom{5}{2} = 10$ neighbours): `[4,2,3,1,5]`, `[3,4,2,1,5]`, `[1,4,3,2,5]`, `[5,4,3,1,2]`, `[2,3,4,1,5]`, `[2,1,3,4,5]`, `[2,5,3,1,4]`, `[2,4,1,3,5]`, `[2,4,5,1,3]`, `[2,4,3,5,1]`.',
        },
        {
          id: 'pts2122-p10d',
          label: '(d) Drawback of Full-Permutation Representation in Local Search',
          prompt: 'What major problem does encoding all $n$ cities pose for local search algorithms?',
          steps: [
            {
              title: 'Massive Redundancy & Flat Plateaus in the Search Landscape',
              methodUsed: 'Landscape & Representation Analysis',
              unitRef: 'unit-7',
              explanation:
                'Because a valid route uses only $k \\le n$ cities, the remaining $n - k$ unvisited cities sit in the permutation as **inactive ("junk") genes**:\n' +
                '1. **Huge genotype-to-phenotype redundancy**: Up to $(n - k)!$ different permutations (and even more when skipped cities interleave differently, as seen with `[2,4,3,1,5]`, `[2,3,4,1,5]`, `[2,5,3,1,4]`, and `[2,4,3,5,1]` all decoding to `[2, 3]`) map to the **exact same route and objective value**!\n' +
                '2. **Large flat plateaus & wasted evaluations**: In local search (e.g., Hill Climbing), any swap involving two unvisited cities produces a neighbour with the **exact same fitness** ($\\Delta f = 0$). This creates massive **plateaus** where strict steepest-ascent/descent sees no gradient, wastes a huge fraction of neighbourhood evaluations on redundant moves (especially when $k \\ll n$), and easily gets **trapped prematurely** on plateaus or shallow local optima.',
              result: 'Extreme **redundancy** (many-to-one decoding) creates **flat plateaus** and wastes local-search evaluations on moves that do not alter the decoded route.',
            },
          ],
          finalAnswer:
            'Encoding all $n$ cities introduces severe **many-to-one redundancy** (reordering unvisited/skipped cities does not change the decoded route $R$), creating **large flat plateaus** in the landscape where local search wastes evaluations on zero-change moves and stalls easily.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 11
    // =========================================================================
    {
      id: 'pts2122-p11',
      number: 'Problem 11',
      title: 'Rule-Based System (Legacy L9): Forward & Backward Chaining',
      topics: [
        'Rule-Based Systems (Legacy L9)',
        'Forward Chaining',
        'Conflict Resolution',
        'Refraction',
        'Backward Chaining',
      ],
      unitIds: ['unit-1'],
      statement:
        'Consider the following rule-based system (capital letters denote variables):\n\n' +
        '- **R1**: `P(X) and P(Y) and S(X,Y) then R(Y)` *(complexity = 3)*\n' +
        '- **R2**: `U(X) and P(Y) then Q(X,Y)` *(complexity = 2)*\n' +
        '- **R3**: `Q(X,Y) then S(Y,X)` *(complexity = 1 — Note: the PDF prints `S(Y,Z)`, which has an unbound variable `Z` not present in the antecedent; this is a well-known QWERTY typo for `S(Y,X)`, the intended well-formed rule)*\n' +
        '- **R4**: `S(Z,X) and S(Z,Y) then Q(X,Y)` *(complexity = 2)*\n\n' +
        '**Conflict resolution strategy** (always with **refraction**): (1) **Order of data / Recency** (newest matched facts, compared lexicographically in descending index order per UCLM RBS convention), (2) **Complexity** (more LHS conditions preferred), (3) **Rule order** (smaller rule number preferred).\n\n' +
        '**Initial Working Memory (WM)**: `h1. P(b)`, `h2. U(b)`, `h3. Q(c,d)`, `h4. P(a)`, `h5. S(d,b)`, `h6. Q(a,c)`.',
      subQuestions: [
        {
          id: 'pts2122-p11a',
          label: '(a) 5 Cycles of Forward Chaining with Conflict Resolution',
          prompt:
            'Execute 5 complete cycles of forward chaining, showing the full ordered conflict set, fired instantiation (with refraction), and resulting working memory after each cycle.',
          steps: [
            {
              title: 'Clarifying the R3 Typo & UCLM Conflict-Resolution Conventions',
              methodUsed: 'Forward Chaining (RBS)',
              unitRef: 'unit-1',
              explanation:
                '- **PDF typo note**: In `R3: Q(X,Y) then S(Y,Z)`, variable `Z` is unbound on the RHS and cannot instantiate a ground fact in forward chaining. Using the intended well-formed rule **`R3: Q(X,Y) then S(Y,X)`** makes every cycle and part (b) work seamlessly.\n' +
                '- **Matching rules**: Without explicit `X ≠ Y` guards, a rule may bind two clauses to the same fact (e.g., `R4[h5, h5]` with `Z=d, X=b, Y=b`, matching UCLM\'s official RBS solutions).\n' +
                '- **Recency ordering**: Each instantiation is keyed by its matched fact indices sorted descending (e.g., `[9, 9]` > `[9, 4, 4]` > `[5, 5]` > `[4, 2]`), then by complexity, then by rule number.\n' +
                '- **Duplicate facts**: If a fired rule derives a fact already in WM, WM stays unchanged and (per UCLM convention) the fact counter still increments.',
              result: 'Ready to execute all 5 forward-chaining cycles.',
            },
            {
              title: 'Cycles 1, 2, and 3',
              methodUsed: 'Match → Conflict Resolution → Act',
              unitRef: 'unit-1',
              explanation:
                '- **Cycle 1**:\n' +
                '  - Ordered CS: `1. R3[h6]` (`[6]`) $\\to$ `2. R4[h5,h5]` (`[5,5]`) $\\to$ `3. R2[h2,h4]` (`[4,2]`) $\\to$ `4. R3[h3]` (`[3]`) $\\to$ `5. R2[h2,h1]` (`[2,1]`).\n' +
                '  - **Fire `R3[h6]`** (`X=a, Y=c`) $\\implies$ assert **`h7. S(c,a)`**.\n' +
                '- **Cycle 2** (`R3[h6]` removed by refraction; `h7` enables `R4[h7,h7]`):\n' +
                '  - Ordered CS: `1. R4[h7,h7]` (`[7,7]`) $\\to$ `2. R4[h5,h5]` (`[5,5]`) $\\to$ `3. R2[h2,h4]` (`[4,2]`) $\\to$ `4. R3[h3]` (`[3]`) $\\to$ `5. R2[h2,h1]` (`[2,1]`).\n' +
                '  - **Fire `R4[h7,h7]`** (`Z=c, X=a, Y=a`) $\\implies$ assert **`h8. Q(a,a)`**.\n' +
                '- **Cycle 3** (`R4[h7,h7]` removed by refraction; `h8` enables `R3[h8]`):\n' +
                '  - Ordered CS: `1. R3[h8]` (`[8]`) $\\to$ `2. R4[h5,h5]` (`[5,5]`) $\\to$ `3. R2[h2,h4]` (`[4,2]`) $\\to$ `4. R3[h3]` (`[3]`) $\\to$ `5. R2[h2,h1]` (`[2,1]`).\n' +
                '  - **Fire `R3[h8]`** (`X=a, Y=a`) $\\implies$ assert **`h9. S(a,a)`**.',
              result: 'After Cycle 3, WM has gained `h7: S(c,a)`, `h8: Q(a,a)`, `h9: S(a,a)`.',
            },
            {
              title: 'Cycles 4 and 5 (Deriving R(a)!)',
              methodUsed: 'Match → Conflict Resolution → Act',
              unitRef: 'unit-1',
              explanation:
                '- **Cycle 4** (`R3[h8]` removed by refraction; `h9: S(a,a)` enables BOTH `R4[h9,h9]` and `R1[h4,h4,h9]`!):\n' +
                '  - Ordered CS (lexicographic recency): `1. R4[h9,h9]` (`[9,9]`) $\\to$ `2. R1[h4,h4,h9]` (`[9,4,4]`, comp 3) $\\to$ `3. R4[h5,h5]` (`[5,5]`) $\\to$ `4. R2[h2,h4]` (`[4,2]`) $\\to$ `5. R3[h3]` (`[3]`) $\\to$ `6. R2[h2,h1]` (`[2,1]`).\n' +
                '  - **Fire `R4[h9,h9]`** (`Z=a, X=a, Y=a`) $\\implies$ produces `Q(a,a)`, which is **already in WM (`h8`)** (WM unchanged; counter `h10` consumed).\n' +
                '- **Cycle 5** (`R4[h9,h9]` removed by refraction):\n' +
                '  - Ordered CS: `1. R1[h4,h4,h9]` (`[9,4,4]`, comp 3) $\\to$ `2. R4[h5,h5]` (`[5,5]`) $\\to$ `3. R2[h2,h4]` (`[4,2]`) $\\to$ `4. R3[h3]` (`[3]`) $\\to$ `5. R2[h2,h1]` (`[2,1]`).\n' +
                '  - **Fire `R1[h4,h4,h9]`** (`X=a, Y=a`) $\\implies$ assert **`h11. R(a)`**!\n\n' +
                '*(Note: If recency only compared the single maximum timestamp `max(h_i)` and broke ties via Criterion 2 Complexity, then in Cycle 4 `R1[h4,h4,h9]` (comp 3) would fire first asserting `h10. R(a)`, and Cycle 5 would fire `R4[h9,h9]` producing duplicate `Q(a,a)` — yielding the exact same set of facts in WM!)*',
              table: {
                caption: 'Summary of 5 Forward-Chaining Cycles',
                headers: ['Cycle', 'Ordered Conflict Set (Top → Bottom)', 'Fired Rule', 'Resulting WM Change'],
                rows: [
                  ['1', 'R3[h6] > R4[h5,h5] > R2[h2,h4] > R3[h3] > R2[h2,h1]', 'R3[h6]', '+ h7. S(c,a)'],
                  ['2', 'R4[h7,h7] > R4[h5,h5] > R2[h2,h4] > R3[h3] > R2[h2,h1]', 'R4[h7,h7]', '+ h8. Q(a,a)'],
                  ['3', 'R3[h8] > R4[h5,h5] > R2[h2,h4] > R3[h3] > R2[h2,h1]', 'R3[h8]', '+ h9. S(a,a)'],
                  ['4', 'R4[h9,h9] > R1[h4,h4,h9] > R4[h5,h5] > R2[h2,h4] > R3[h3] > R2[h2,h1]', 'R4[h9,h9]', 'Q(a,a) duplicate (h10 consumed)'],
                  ['5', 'R1[h4,h4,h9] > R4[h5,h5] > R2[h2,h4] > R3[h3] > R2[h2,h1]', 'R1[h4,h4,h9]', '+ h11. R(a)'],
                ],
              },
              result: 'After 5 cycles, WM contains `h1..h6` plus `h7. S(c,a)`, `h8. Q(a,a)`, `h9. S(a,a)`, `h11. R(a)`.',
            },
          ],
          finalAnswer:
            '**Fired sequence**: (1) `R3[h6] → h7. S(c,a)`, (2) `R4[h7,h7] → h8. Q(a,a)`, (3) `R3[h8] → h9. S(a,a)`, (4) `R4[h9,h9] → Q(a,a)` (already in WM), (5) `R1[h4,h4,h9] → h11. R(a)`. **Final WM**: `{h1: P(b), h2: U(b), h3: Q(c,d), h4: P(a), h5: S(d,b), h6: Q(a,c), h7: S(c,a), h8: Q(a,a), h9: S(a,a), h11: R(a)}`.',
        },
        {
          id: 'pts2122-p11b',
          label: '(b) Backward Chaining Demonstration of R(a)',
          prompt:
            'Determine whether `R(a)` can be demonstrated using backward chaining (always attempting the most recently created sub-goal first) and show the final working memory.',
          steps: [
            {
              title: 'Goal-Driven Backward Chaining Stack Trace (LIFO Sub-Goals)',
              methodUsed: 'Backward Chaining (LIFO)',
              unitRef: 'unit-1',
              explanation:
                'Start from the **initial WM** (`h1..h6`) and goal **`R(a)`** (not in WM):\n\n' +
                '1. **Goal `R(a)`**: Only **`R1`** (`P(X) ∧ P(Y) ∧ S(X,Y) → R(Y)`) unifies with `R(a)` via `Y = a`. Push unproven sub-goals in order: `P(X)`, `P(a)` (already in WM as `h4`!), `S(X, a)`. Most recently created sub-goal is **`S(X, a)`**.\n' +
                '2. **Sub-goal `S(X, a)`**: Not in WM (only `S(d,b)` exists). Only **`R3`** (`Q(X\',Y\') → S(Y\',X\')`) matches with `Y\' = X, X\' = a` $\\implies$ push new sub-goal **`Q(a, X)`**.\n' +
                '3. **Sub-goal `Q(a, X)`**:\n' +
                '   - First matches `h6: Q(a, c)` in WM (`X = c`) $\\implies$ `R3[h6]` fires and asserts **`h7. S(c, a)`** into WM! Pop back to remaining sub-goal `P(X) = P(c)`: `P(c)` is not in WM and no rule has `P` in its consequent $\\implies$ branch `X = c` **fails** (keep `h7: S(c, a)` in WM and backtrack to prove `Q(a, X)` via a rule!).\n' +
                '   - Try **`R2`** (`U(a) ∧ P(X) → Q(a, X)`): fails because `U(a)` is not in WM and no rule derives `U`.\n' +
                '   - Try **`R4`** (`S(Z, a) ∧ S(Z, X) → Q(a, X)`): push sub-goals `S(Z, a)`, `S(Z, X)`. Most recently created is **`S(Z, X)`**, which matches **`h7: S(c, a)`** (`Z = c, X = a`)! Then remaining sub-goal `S(c, a)` is **already in WM (`h7`)**!\n' +
                '   - **`R4[h7, h7]`** succeeds $\\implies$ asserts **`h8. Q(a, a)`**.\n' +
                '4. **Return to `R3`** with `Q(a, a)` (`h8`) $\\implies$ **`R3[h8]`** succeeds $\\implies$ asserts **`h9. S(a, a)`**.\n' +
                '5. **Return to `R1`** with `X = a, Y = a`: remaining sub-goal `P(a)` is **already in WM (`h4`)** $\\implies$ **`R1[h4, h4, h9]`** succeeds $\\implies$ asserts **`h10. R(a)`**!',
              diagram:
                'Goal: R(a)\n' +
                ' └── R1 (Y=a): P(X), P(a)[h4✓], S(X,a)\n' +
                '      └── S(X,a) via R3: Q(a,X)\n' +
                '           ├── Match h6 Q(a,c) (X=c) => +h7 S(c,a); then P(c) FAILS (backtrack)\n' +
                '           ├── R2: U(a) FAILS\n' +
                '           └── R4: S(Z,a), S(Z,X)\n' +
                '                └── S(Z,X) matches h7 S(c,a) (Z=c, X=a); S(c,a)[h7✓]\n' +
                '                => +h8 Q(a,a)\n' +
                '           => R3[h8] => +h9 S(a,a)\n' +
                '      └── P(a)[h4✓] => R1[h4,h4,h9] => +h10 R(a)  [PROVED!]',
              result:
                '**YES**, `R(a)` is demonstrated! *(Note: even under the literal PDF typo `R3: Q(X,Y) → S(Y,Z)` with free `Z`, `R3` would unify `S(X,a)` directly with `h3: Q(c,d)` or `h6: Q(a,c)` without needing `R4`, which confirms again that `S(Y,X)` is the genuine intended rule.)*',
            },
          ],
          finalAnswer:
            '**YES**, `R(a)` is demonstrated via `h6: Q(a,c) → h7: S(c,a) → h8: Q(a,a) → h9: S(a,a) → h10: R(a)`. **Final WM**: `{h1: P(b), h2: U(b), h3: Q(c,d), h4: P(a), h5: S(d,b), h6: Q(a,c), h7: S(c,a), h8: Q(a,a), h9: S(a,a), h10: R(a)}`.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 12
    // =========================================================================
    {
      id: 'pts2122-p12',
      number: 'Problem 12',
      title: 'Decision Tree Induction (9 Instances), Laplace Post-Pruning & Classifier Error Ordering',
      topics: ['Decision Trees', 'Classification Error Split', 'Laplace Post-Pruning', 'ZeroR & OneR'],
      unitIds: ['unit-9', 'unit-10'],
      crossRef: 'Also appeared identically in the January 2021 Exam (Q.5).',
      statement:
        'Consider the 9-instance dataset (Figure 5) with binary predictive variables $\\{A, B, C, D\\}$ and binary target `Class` $\\in \\{\\text{yes}, \\text{no}\\}$.\n\n' +
        '**Conventions**: Use the UCLM greedy recursive algorithm minimizing **Classification Error**. Break attribute selection ties **alphabetically** ($A < B < C < D$), and break leaf class ties in favour of **`yes`**. Annotate leaves with `(x, y)` meaning $x$ `yes` and $y$ `no` instances.',
      dataTables: [
        {
          caption: 'Figure 5: Dataset for Problem 12 (9 instances: 4 yes, 5 no)',
          headers: ['#', 'A', 'B', 'C', 'D', 'Class'],
          rows: [
            ['1', 'yes', 'no', 'no', 'no', 'yes'],
            ['2', 'yes', 'no', 'yes', 'no', 'yes'],
            ['3', 'no', 'yes', 'yes', 'no', 'yes'],
            ['4', 'no', 'yes', 'no', 'yes', 'yes'],
            ['5', 'no', 'yes', 'no', 'no', 'no'],
            ['6', 'yes', 'yes', 'yes', 'no', 'no'],
            ['7', 'no', 'no', 'no', 'yes', 'no'],
            ['8', 'yes', 'no', 'no', 'yes', 'no'],
            ['9', 'yes', 'no', 'yes', 'yes', 'no'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'pts2122-p12a',
          label: '(a) Recursive Decision Tree Construction (Classification Error)',
          prompt: 'Build the complete decision tree showing all error calculations at every split node.',
          steps: [
            {
              title: 'Root Node Split Selection (All 9 Instances: 4 yes, 5 no)',
              methodUsed: 'ConstructTree — Classification Error',
              unitRef: 'unit-10',
              formula: '\\text{Error}(T, X) = \\frac{\\sum_{v \\in \\text{Val}(X)} \\left(|T_v| - \\max_c |T_{v,c}|\\right)}{|T|}',
              explanation: 'Evaluate all 4 attributes on the full dataset ($N=9$):',
              table: {
                caption: 'Root Attribute Evaluation (N = 9)',
                headers: ['Attribute', 'Branch = yes (yes, no) → err', 'Branch = no (yes, no) → err', 'Total Error'],
                rows: [
                  ['A', '(2, 3) → 2', '(2, 2) → 2', '4/9 = 44.4%'],
                  ['B', '(2, 2) → 2', '(2, 3) → 2', '4/9 = 44.4%'],
                  ['C', '(2, 2) → 2', '(2, 3) → 2', '4/9 = 44.4%'],
                  ['D', '(1, 3) → 1', '(3, 2) → 2', '3/9 = 33.3% ★'],
                ],
                highlightLastRow: true,
              },
              result: 'Select **`D`** as root (lowest error $3/9 = 33.3\\%$).',
            },
            {
              title: 'Subtree D = yes (#4, 7, 8, 9 → 1 yes, 3 no)',
              methodUsed: 'Recursive Split',
              unitRef: 'unit-10',
              explanation:
                'Remaining attributes $\\{A, B, C\\}$ on $N = 4$ instances (`#4:no,yes,no,yes->yes`, `#7:no,no,no,yes->no`, `#8:yes,no,no,yes->no`, `#9:yes,no,yes,yes->no`):\n' +
                '- $A$: `yes (0,2) → 0`, `no (1,1) → 1` $\\implies \\text{err} = 1/4$.\n' +
                '- **`B`**: `yes (1,0) → 0`, `no (0,3) → 0` $\\implies \\text{err} = \\mathbf{0/4}$!\n' +
                '- $C$: `yes (0,1) → 0`, `no (1,2) → 1` $\\implies \\text{err} = 1/4$.\n\n' +
                'Select **`B`**: both branches are pure! `B = yes → yes (1, 0)` and `B = no → no (0, 3)`.',
              result: 'Branch `D = yes` finishes cleanly with split **`B`** ($0$ errors).',
            },
            {
              title: 'Subtree D = no (#1, 2, 3, 5, 6 → 3 yes, 2 no)',
              methodUsed: 'Recursive Split',
              unitRef: 'unit-10',
              explanation:
                'Remaining attributes $\\{A, B, C\\}$ on $N = 5$ instances (`#1,2,3: yes`; `#5,6: no`):\n' +
                '- $A$: `yes (2,1) → 1`, `no (1,1) → 1` $\\implies \\text{err} = 2/5$.\n' +
                '- **`B`**: `yes (1,2) → 1`, `no (2,0) → 0` $\\implies \\text{err} = \\mathbf{1/5}$!\n' +
                '- $C$: `yes (2,1) → 1`, `no (1,1) → 1` $\\implies \\text{err} = 2/5$.\n\n' +
                'Select **`B`**:\n' +
                '- `B = no`: pure $\\implies$ leaf **`yes (2, 0)`** (`#1, #2`).\n' +
                '- `B = yes` (`#3, #5, #6` $\\to (1, 2)$, remaining $\\{A, C\\}$):\n' +
                '  - **`A`**: `yes (0,1) → 0`, `no (1,1) → 1` $\\implies \\text{err} = \\mathbf{1/3}$.\n' +
                '  - `C`: `yes (1,1) → 1`, `no (0,1) → 0` $\\implies \\text{err} = 1/3$.\n' +
                '  - Tie between $A$ and $C$ ($1/3 = 1/3$) $\\implies$ alphabetical order selects **`A`**!\n' +
                '  - `A = yes`: pure $\\implies$ leaf **`no (0, 1)`** (`#6`).\n' +
                '  - `A = no` (`#3, #5` $\\to (1, 1)$, remaining $\\{C\\}$): split on **`C`** ($0/2$ err) $\\implies$ `C = yes → yes (1, 0)` (`#3`), `C = no → no (0, 1)` (`#5`).',
              diagram:
                '                  [D] (4,5)\n' +
                '                 /         \\\n' +
                '           D=yes/           \\D=no\n' +
                '          [B] (1,3)        [B] (3,2)\n' +
                '          /      \\         /        \\\n' +
                '     B=yes        B=no B=yes         B=no\n' +
                '   yes (1,0)   no (0,3) [A] (1,2)   yes (2,0)\n' +
                '                        /      \\\n' +
                '                   A=yes        A=no\n' +
                '                 no (0,1)      [C] (1,1)\n' +
                '                               /      \\\n' +
                '                          C=yes        C=no\n' +
                '                        yes (1,0)    no (0,1)',
              result: 'Consistent decision tree with 6 pure leaves (0% training error).',
            },
          ],
          finalAnswer:
            'Root `D`: (`D=yes → B`: `B=yes → yes(1,0)`, `B=no → no(0,3)`); (`D=no → B`: `B=no → yes(2,0)`, `B=yes → A`: `A=yes → no(0,1)`, `A=no → C`: `C=yes → yes(1,0)`, `C=no → no(0,1)`). Training error $= 0/9$.',
        },
        {
          id: 'pts2122-p12b',
          label: '(b) Bottom-Up Laplace Post-Pruning',
          prompt: 'Apply bottom-up sub-tree replacement post-pruning using Laplace error estimation ($k = 2$).',
          steps: [
            {
              title: 'Laplace Error Formula & Bottom-Up Evaluation of All 5 Internal Nodes',
              methodUsed: 'Laplace Sub-Tree Replacement (Unit 10)',
              unitRef: 'unit-10',
              formula:
                'E_{\\text{leaf}}(\\text{Node}) = \\frac{N - n + k - 1}{N + k} = \\frac{N - n + 1}{N + 2}, \\qquad E_{\\text{sub-tree}}(u) = \\sum_j \\frac{N_j}{N_u} E(j)',
              explanation:
                'Prune internal node $u$ iff $E_{\\text{leaf}}(u) \\le E_{\\text{sub-tree}}(u)$. First note leaf Laplace errors ($k=2$): `(1,0)` or `(0,1) → (1-1+1)/3 = 1/3 ≈ 0.3333`; `(2,0) → 1/4 = 0.2500`; `(0,3) → 1/5 = 0.2000`. Evaluate every internal node strictly **bottom-up**:',
              table: {
                caption: 'Bottom-Up Laplace Post-Pruning Decisions (k = 2)',
                headers: ['Step & Node', 'Counts (y,n)', 'E_sub-tree', 'E_leaf (if collapsed)', 'Prune? (E_leaf ≤ E_sub?)'],
                rows: [
                  ['1. D=no, B=yes, A=no [C]', '(1, 1), N=2', '(1/2)(1/3)+(1/2)(1/3) = 1/3 ≈ 0.3333', '(2−1+1)/(2+2) = 2/4 = 0.5000', 'NO (0.5000 > 0.3333) → KEEP'],
                  ['2. D=no, B=yes [A]', '(1, 2), N=3', '(1/3)(1/3)+(2/3)(1/3) = 1/3 ≈ 0.3333', '(3−2+1)/(3+2) = 2/5 = 0.4000', 'NO (0.4000 > 0.3333) → KEEP'],
                  ['3. D=no [B]', '(3, 2), N=5', '(3/5)(1/3)+(2/5)(1/4) = 0.2+0.1 = 0.3000', '(5−3+1)/(5+2) = 3/7 ≈ 0.4286', 'NO (0.4286 > 0.3000) → KEEP'],
                  ['4. D=yes [B]', '(1, 3), N=4', '(1/4)(1/3)+(3/4)(1/5) = 7/30 ≈ 0.2333', '(4−3+1)/(4+2) = 2/6 ≈ 0.3333', 'NO (0.3333 > 0.2333) → KEEP'],
                  ['5. Root [D]', '(4, 5), N=9', '(4/9)(7/30)+(5/9)(0.3) = 73/270 ≈ 0.2704', '(9−5+1)/(9+2) = 5/11 ≈ 0.4545', 'NO (0.4545 > 0.2704) → KEEP'],
                ],
              },
              result:
                'At EVERY single internal node, $E_{\\text{leaf}} > E_{\\text{sub-tree}}$, so **no sub-tree is pruned** — the pruned tree is identical to the unpruned tree from part (a)!',
            },
          ],
          finalAnswer:
            '**No node is pruned** (at all 5 internal nodes $E_{\\text{leaf}} > E_{\\text{sub-tree}}$: `C: 0.500>0.333`, `A: 0.400>0.333`, `B(D=no): 0.429>0.300`, `B(D=yes): 0.333>0.233`, `Root D: 0.455>0.270`). The tree remains unchanged.',
        },
        {
          id: 'pts2122-p12c',
          label: '(c) General Ordering of Training Errors (ZeroR, OneR, DT, Post-Pruned DT)',
          prompt:
            'For **any potential dataset**, order `ZeroR`, `OneR`, `Decision Tree`, and `Post-pruned Decision Tree` using $\\le$ with respect to their **training errors**, and justify carefully.',
          steps: [
            {
              title: 'Exact Mathematical Inequalities on Training Error',
              methodUsed: 'Classifier Hierarchy & Generalization Theory',
              unitRef: 'unit-10',
              formula:
                '\\text{Err}(\\text{DT}) \\le \\text{Err}(\\text{Post-pruned DT}) \\le \\text{Err}(\\text{ZeroR}), \\qquad \\text{Err}(\\text{DT}) \\le \\text{Err}(\\text{OneR}) \\le \\text{Err}(\\text{ZeroR})',
              explanation:
                '1. **$\\text{Err}(\\text{DT}) \\le \\text{Err}(\\text{Post-pruned DT})$**: Post-pruning replaces sub-trees with single majority-class leaves (to improve *generalization* under Laplace estimation); merging leaves can never decrease training error — it either keeps it equal or increases it.\n' +
                '2. **$\\text{Err}(\\text{DT}) \\le \\text{Err}(\\text{OneR})$**: Under the Classification-Error splitting criterion, the root of the DT chooses the exact same best single attribute as `OneR`, and further splits below the root can only keep or reduce training error.\n' +
                '3. **$\\text{Err}(\\text{OneR}) \\le \\text{Err}(\\text{ZeroR})$** and **$\\text{Err}(\\text{Post-pruned DT}) \\le \\text{Err}(\\text{ZeroR})$**: Because every leaf/branch predicts its own local majority class, partitioning the data never produces more training errors than a single global majority class ($\\sum_v \\max_c |T_{v,c}| \\ge \\max_c |T_c|$).\n' +
                '4. **Important nuance between `Post-pruned DT` and `OneR`**:\n' +
                '   - In typical cases (when the root split survives pruning): $\\text{Err}(\\text{DT}) \\le \\text{Err}(\\text{Post-pruned DT}) \\le \\text{Err}(\\text{OneR}) \\le \\text{Err}(\\text{ZeroR})$.\n' +
                '   - **However, for *any* arbitrary dataset**, `Post-pruned DT` and `OneR` are **not strictly comparable**! Aggressive Laplace pruning can prune all the way up to the root (reducing the pruned DT to `ZeroR`, which can have *more* training errors than `OneR`), whereas a lightly pruned DT keeps deeper splits and has *fewer* training errors than `OneR`.',
              result:
                'Always valid: $\\text{DT} \\le \\{\\text{Post-pruned DT},\\; \\text{OneR}\\} \\le \\text{ZeroR}$ (typically $\\text{DT} \\le \\text{Post-pruned DT} \\le \\text{OneR} \\le \\text{ZeroR}$ when the root is not pruned away).',
            },
          ],
          finalAnswer:
            'In general (for **any** dataset): $\\text{Err}(\\text{DT}) \\le \\text{Err}(\\text{Post-pruned DT}) \\le \\text{Err}(\\text{ZeroR})$ and $\\text{Err}(\\text{DT}) \\le \\text{Err}(\\text{OneR}) \\le \\text{Err}(\\text{ZeroR})$. Typically $\\text{Err}(\\text{DT}) \\le \\text{Err}(\\text{Post-pruned DT}) \\le \\text{Err}(\\text{OneR}) \\le \\text{Err}(\\text{ZeroR})$, **except** that across all possible datasets `Post-pruned DT` and `OneR` form a partial order because Laplace pruning may collapse the root itself into a ZeroR leaf (giving $\\text{Err}(\\text{Post-pruned DT}) = \\text{Err}(\\text{ZeroR}) \\ge \\text{Err}(\\text{OneR})$).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 13
    // =========================================================================
    {
      id: 'pts2122-p13',
      number: 'Problem 13',
      title: 'Plant Branch Pruning Decision Tree (Forced Root STALK) & Laplace Post-Pruning',
      topics: ['Decision Trees', 'Expert-Guided Root', 'Classification Error', 'Laplace Post-Pruning'],
      unitIds: ['unit-10'],
      crossRef: 'Also appeared identically in the June 2021 Exam (Q.5).',
      statement:
        'Consider the 15-instance dataset below describing plant branches with attributes `GREEN ∈ {YES, NO}`, `STALK ∈ {long, medium, short}`, `LEAF ∈ {long, short}`, and target `PRUNE ∈ {YES, NO}`.\n\n' +
        '**Conventions**: An expert mandates **`STALK` as the root**. Use the UCLM Classification-Error algorithm below the root. Variable tie-break order: `GREEN > STALK > LEAF`. Leaf class tie-break order: `YES > NO`. Leaf counts are written `(x, y) = (#YES, #NO)`.',
      dataTables: [
        {
          caption: 'Plant Branch Dataset (15 instances: 6 YES, 9 NO)',
          headers: ['n', 'GREEN', 'STALK', 'LEAF', 'PRUNE'],
          rows: [
            ['1', 'YES', 'long', 'long', 'NO'],
            ['2', 'YES', 'short', 'long', 'YES'],
            ['3', 'YES', 'short', 'short', 'YES'],
            ['4', 'YES', 'medium', 'short', 'NO'],
            ['5', 'YES', 'medium', 'short', 'NO'],
            ['6', 'YES', 'long', 'long', 'NO'],
            ['7', 'YES', 'medium', 'long', 'YES'],
            ['8', 'NO', 'short', 'long', 'YES'],
            ['9', 'NO', 'medium', 'long', 'YES'],
            ['10', 'NO', 'short', 'short', 'NO'],
            ['11', 'NO', 'medium', 'long', 'NO'],
            ['12', 'NO', 'long', 'short', 'NO'],
            ['13', 'NO', 'long', 'long', 'NO'],
            ['14', 'NO', 'short', 'short', 'YES'],
            ['15', 'NO', 'medium', 'short', 'NO'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'pts2122-p13a',
          label: '(a) Decision Tree Construction with Forced Root STALK',
          prompt: 'Build and annotate the complete decision tree rooted at `STALK`, showing all error computations.',
          steps: [
            {
              title: 'Root Split on STALK (6 YES, 9 NO)',
              methodUsed: 'Expert-Guided Root Split',
              unitRef: 'unit-10',
              explanation:
                'Partition the 15 instances by `STALK`:\n' +
                '- `STALK = long` (`#1, 6, 12, 13`): `(0, 4)` — **PURE** $\\implies$ leaf **`NO (0, 4)`**.\n' +
                '- `STALK = medium` (`#4, 5, 7, 9, 11, 15`): `(2, 4)` — impure, recurse with `A = {GREEN, LEAF}`.\n' +
                '- `STALK = short` (`#2, 3, 8, 10, 14`): `(4, 1)` — impure, recurse with `A = {GREEN, LEAF}`.',
              result: 'Branch `STALK = long` terminates immediately as leaf `NO (0, 4)`.',
            },
            {
              title: 'Subtree STALK = medium (#4, 5, 7, 9, 11, 15 → 2 YES, 4 NO)',
              methodUsed: 'Classification Error Split',
              unitRef: 'unit-10',
              explanation:
                'Compare remaining attributes `{GREEN, LEAF}` on these 6 instances:\n' +
                '- `GREEN`: `YES` (`#4,5,7` $\\to (1,2)$, err $1$); `NO` (`#9,11,15` $\\to (1,2)$, err $1$) $\\implies \\text{Error} = 2/6$.\n' +
                '- **`LEAF`**: `long` (`#7,9,11` $\\to (2,1)$, err $1$); `short` (`#4,5,15` $\\to (0,3)$, err $0$) $\\implies \\text{Error} = \\mathbf{1/6}$!\n\n' +
                'Select **`LEAF`**:\n' +
                '- `LEAF = short`: pure $\\implies$ leaf **`NO (0, 3)`**.\n' +
                '- `LEAF = long` (`#7, 9, 11` $\\to (2, 1)$, remaining `{GREEN}`): split on **`GREEN`** ($1/3$ err):\n' +
                '  - `GREEN = YES` (`#7`): pure $\\implies$ leaf **`YES (1, 0)`**.\n' +
                '  - `GREEN = NO` (`#9: YES`, `#11: NO` — contradictory examples, $A = \\emptyset$!): tie `(1, 1)` broken in favour of `YES` $\\implies$ leaf **`YES (1, 1)`**.',
              result: 'Subtree `STALK = medium` splits on `LEAF`, then `GREEN` under `LEAF = long`.',
            },
            {
              title: 'Subtree STALK = short (#2, 3, 8, 10, 14 → 4 YES, 1 NO)',
              methodUsed: 'Classification Error Split',
              unitRef: 'unit-10',
              explanation:
                'Compare remaining attributes `{GREEN, LEAF}` on these 5 instances:\n' +
                '- **`GREEN`**: `YES` (`#2,3` $\\to (2,0)$, err $0$); `NO` (`#8,10,14` $\\to (2,1)$, err $1$) $\\implies \\text{Error} = \\mathbf{1/5}$.\n' +
                '- `LEAF`: `long` (`#2,8` $\\to (2,0)$, err $0$); `short` (`#3,10,14` $\\to (2,1)$, err $1$) $\\implies \\text{Error} = 1/5$.\n' +
                '- Tie ($1/5 = 1/5$) $\\implies$ tie-break order `GREEN > STALK > LEAF` selects **`GREEN`**!\n\n' +
                'Under `GREEN`:\n' +
                '- `GREEN = YES`: pure $\\implies$ leaf **`YES (2, 0)`**.\n' +
                '- `GREEN = NO` (`#8, 10, 14` $\\to (2, 1)$, remaining `{LEAF}`): split on **`LEAF`** ($1/3$ err):\n' +
                '  - `LEAF = long` (`#8`): pure $\\implies$ leaf **`YES (1, 0)`**.\n' +
                '  - `LEAF = short` (`#10: NO`, `#14: YES` — contradictory examples, $A = \\emptyset$!): tie `(1, 1)` broken in favour of `YES` $\\implies$ leaf **`YES (1, 1)`**.',
              diagram:
                '                        [STALK] (6,9)\n' +
                '          /                   |                   \\\n' +
                '     long/              medium|                    \\short\n' +
                '   NO (0,4)             [LEAF] (2,4)               [GREEN] (4,1)\n' +
                '                        /          \\               /           \\\n' +
                '                   long/       short\\          YES/           NO\\\n' +
                '               [GREEN] (2,1)     NO (0,3)    YES (2,0)      [LEAF] (2,1)\n' +
                '                /        \\                                   /        \\\n' +
                '            YES/        NO\\                             long/     short\\\n' +
                '          YES (1,0)   YES (1,1)                       YES (1,0)    YES (1,1)',
              result:
                'Unpruned tree has 7 leaves and 2 unavoidable training errors (due to contradictory pairs `#9/#11` and `#10/#14`).',
            },
          ],
          finalAnswer:
            'Root `STALK`: `long → NO(0,4)`; `medium → LEAF` (`short → NO(0,3)`, `long → GREEN`: `YES → YES(1,0)`, `NO → YES(1,1)`); `short → GREEN` (`YES → YES(2,0)`, `NO → LEAF`: `long → YES(1,0)`, `short → YES(1,1)`).',
        },
        {
          id: 'pts2122-p13b',
          label: '(b) Bottom-Up Laplace Post-Pruning',
          prompt: 'Apply complete bottom-up Laplace post-pruning ($k = 2$) to the decision tree from part (a).',
          steps: [
            {
              title: 'Step-by-Step Bottom-Up Pruning Decisions (3 Sub-Trees Pruned!)',
              methodUsed: 'Laplace Sub-Tree Replacement (Unit 10)',
              unitRef: 'unit-10',
              formula: 'E_{\\text{leaf}}(\\text{Node}) = \\frac{N - n + 1}{N + 2}, \\qquad \\text{Prune} \\iff E_{\\text{leaf}}(u) \\le E_{\\text{sub-tree}}(u)',
              explanation:
                'Evaluate deepest internal nodes first and propagate the **updated (pruned)** leaf error upward whenever a node is collapsed:\n\n' +
                '1. **`STALK=medium, LEAF=long [GREEN]`** `(2, 1), N=3`:\n' +
                '   - Children: `YES (1,0)` ($E = 1/3$), `YES (1,1)` ($E = 2/4 = 0.5$).\n' +
                '   - $E_{\\text{sub}} = \\frac{1}{3}(\\frac{1}{3}) + \\frac{2}{3}(\\frac{1}{2}) = \\frac{4}{9} \\approx 0.4444$.\n' +
                '   - $E_{\\text{leaf}}(2,1) = \\frac{3 - 2 + 1}{3 + 2} = \\frac{2}{5} = 0.4000 \\le 0.4444 \\implies$ **PRUNE** into leaf **`YES (2, 1)`** ($E = 0.4000$)! *(Makes intuitive sense too: both children predicted `YES`!)*\n\n' +
                '2. **`STALK=medium [LEAF]`** `(2, 4), N=6`:\n' +
                '   - Children: pruned `YES (2,1)` ($E = 0.4000$), `NO (0,3)` ($E = 1/5 = 0.2000$).\n' +
                '   - $E_{\\text{sub}} = \\frac{3}{6}(0.4000) + \\frac{3}{6}(0.2000) = 0.3000$.\n' +
                '   - $E_{\\text{leaf}}(2,4) = \\frac{6 - 4 + 1}{6 + 2} = \\frac{3}{8} = 0.3750 > 0.3000 \\implies$ **KEEP** (`E = 0.3000`).\n\n' +
                '3. **`STALK=short, GREEN=NO [LEAF]`** `(2, 1), N=3`:\n' +
                '   - Identical counts to step 1: $E_{\\text{sub}} = \\frac{4}{9} \\approx 0.4444$, $E_{\\text{leaf}}(2,1) = 0.4000 \\le 0.4444 \\implies$ **PRUNE** into leaf **`YES (2, 1)`** ($E = 0.4000$)! \n\n' +
                '4. **`STALK=short [GREEN]`** `(4, 1), N=5`:\n' +
                '   - Children: `YES (2,0)` ($E = 1/4 = 0.2500$), pruned `YES (2,1)` ($E = 0.4000$).\n' +
                '   - $E_{\\text{sub}} = \\frac{2}{5}(0.2500) + \\frac{3}{5}(0.4000) = 0.10 + 0.24 = 0.3400$.\n' +
                '   - $E_{\\text{leaf}}(4,1) = \\frac{5 - 4 + 1}{5 + 2} = \\frac{2}{7} \\approx 0.2857 \\le 0.3400 \\implies$ **PRUNE** into leaf **`YES (4, 1)`** ($E = 2/7 \\approx 0.2857$)! *(Again, both children predicted `YES`!)*\n\n' +
                '5. **Root `[STALK]`** `(6, 9), N=15`:\n' +
                '   - Children: `long → NO (0,4)` ($E = 1/6 \\approx 0.1667$), `medium [LEAF]` ($E = 0.3000$), `short → YES (4,1)` ($E = 2/7 \\approx 0.2857$).\n' +
                '   - $E_{\\text{sub}} = \\frac{4}{15}(\\frac{1}{6}) + \\frac{6}{15}(0.3000) + \\frac{5}{15}(\\frac{2}{7}) = \\frac{2}{45} + \\frac{3}{25} + \\frac{2}{21} = \\frac{409}{1575} \\approx 0.2597$.\n' +
                '   - $E_{\\text{leaf}}(6,9) = \\frac{15 - 9 + 1}{15 + 2} = \\frac{7}{17} \\approx 0.4118 > 0.2597 \\implies$ **KEEP** root `STALK`!',
              table: {
                caption: 'Summary of Bottom-Up Laplace Pruning (k = 2)',
                headers: ['Step & Sub-Tree Root', 'Counts (y,n)', 'E_sub-tree', 'E_leaf', 'Decision'],
                rows: [
                  ['1. STALK=med, LEAF=long [GREEN]', '(2, 1)', '4/9 ≈ 0.4444', '2/5 = 0.4000', 'PRUNE → YES (2,1)'],
                  ['2. STALK=medium [LEAF]', '(2, 4)', '0.3000', '3/8 = 0.3750', 'KEEP'],
                  ['3. STALK=short, GREEN=NO [LEAF]', '(2, 1)', '4/9 ≈ 0.4444', '2/5 = 0.4000', 'PRUNE → YES (2,1)'],
                  ['4. STALK=short [GREEN]', '(4, 1)', '0.3400', '2/7 ≈ 0.2857', 'PRUNE → YES (4,1)'],
                  ['5. Root [STALK]', '(6, 9)', '409/1575 ≈ 0.2597', '7/17 ≈ 0.4118', 'KEEP'],
                ],
              },
              diagram:
                '                 FINAL POST-PRUNED TREE\n' +
                '                     [STALK] (6,9)\n' +
                '             /             |              \\\n' +
                '        long/        medium|               \\short\n' +
                '      NO (0,4)        [LEAF] (2,4)         YES (4,1)\n' +
                '                       /        \\\n' +
                '                  long/     short\\\n' +
                '                YES (2,1)     NO (0,3)\n\n' +
                'Compact 4-leaf tree: GREEN is eliminated completely; training error remains 2/15!',
              result:
                'Three redundant sub-trees are pruned, shrinking the tree from 7 leaves to a clean 4-leaf tree (eliminating `GREEN` completely!) with the exact same $2/15$ training error and much lower Laplace estimated error ($0.2597$).',
            },
          ],
          finalAnswer:
            '**Pruned 3 sub-trees** (`STALK=medium→LEAF=long [GREEN]`, `STALK=short→GREEN=NO [LEAF]`, and `STALK=short [GREEN]`). **Final Pruned Tree**: `STALK=long → NO(0,4)`; `STALK=medium → LEAF` (`long → YES(2,1)`, `short → NO(0,3)`); `STALK=short → YES(4,1)` (only 4 leaves, $E_{\\text{sub-tree}}(\\text{root}) \\approx 0.2597$).',
        },
      ],
    },
  ],
};

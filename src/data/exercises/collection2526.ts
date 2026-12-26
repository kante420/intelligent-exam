import { ProblemCollection } from '../../types';

export const EX_COLLECTION_2526: ProblemCollection = {
  id: 'ex-collection-2526',
  kind: 'exercise',
  title: 'Collection of Proposed Problems (2025/2026)',
  subtitle: 'Official UCLM Master Problem Collection — Units 2–10',
  year: '2025/2026',
  sourceFile: 'CollectionOfProposedProblems_2526.pdf',
  description:
    'Complete Python-verified step-by-step solutions to the official UCLM Intelligent Systems (2025/2026) problem collection, including the official search conventions and worked example (pp. 1–3) plus all 10 problems covering Uninformed & Heuristic Search (L2–L3), Minimax with Alpha-Beta Pruning (L4), MDPs with Value & Policy Iteration (L5), Combinatorial Optimization & Genetic Algorithms (L6–L8), and Decision Trees with Laplace Pruning (L10).',
  problems: [
    // =========================================================================
    // WORKED EXAMPLE & CONVENTIONS (Pages 1–3)
    // =========================================================================
    {
      id: 'col2526-ex0',
      number: 'Example',
      title: 'Official Search Conventions & Worked Example (Pages 1–3)',
      topics: ['Search Conventions', 'Tree-Search vs Graph-Search', 'BFS', 'DFS'],
      unitIds: ['unit-2'],
      statement:
        'Before solving the exercises, pages 1–3 of the collection establish the exact UCLM conventions for search trees, node counting, generation order, tie-breaking, and visual notation, illustrated on an undirected unweighted graph with edges $A-B$, $A-D$, $B-C$, $B-E$, and $D-E$ (initial state $A$, goal state $E$, unit step costs).',
      figures: [
        {
          src: '/figures/exercises/col2526_example_graph.png',
          caption: 'Worked Example (p. 2): Undirected unweighted graph from A (initial) to E (final).',
        },
        {
          src: '/figures/exercises/col2526_example_trees.png',
          caption: 'Official search trees (p. 2): BFS (Tree-Search) vs. DFS (Graph-Search).',
        },
      ],
      subQuestions: [
        {
          id: 'col2526-ex0-conv',
          label: 'Conventions',
          prompt:
            'Summarize the mandatory UCLM conventions for node counters, goal/explored checks, ordering, tie-breaking, and search-tree notation.',
          steps: [
            {
              title: 'Node Counters & Generation Rules',
              methodUsed: 'Course Search Conventions (Collection p. 1)',
              unitRef: 'unit-2',
              formula: '\\text{Expanded} \\le \\text{Explored} \\le \\text{Generated}',
              explanation:
                '- **Generated node**: Either the initial root node ($A^1$, depth $0$) or every node created by `Expand(node)` (even in Graph-Search, all successors are generated and inserted into `open`).\n' +
                '- **Explored node**: Every node **extracted** from `open`, regardless of what happens next (includes expanded nodes, the extracted goal node, Graph-Search duplicate closed paths, and depth-limit nodes in DLS).\n' +
                '- **Expanded node**: Every node whose successors are generated via `Expand(node)`.\n' +
                '- **Extraction check order**: Goal test ALWAYS occurs upon **extraction** from `open` (never at generation). In Graph-Search, check goal test, then check if `node.STATE` is already in `explored`; only if neither holds, expand and add `node.STATE` to `explored`.\n' +
                '- **Successor order & tie-breaking**: Successors are generated in ascending alphabetical (uppercase before lowercase), numeric, or alphanumeric order. Ties in cost/evaluation are broken in favour of the **oldest node** (smallest generation index). In DFS, newly generated successors are prepended to `open` preserving their alphabetical order (equivalently pushed in reverse onto the stack so the first child is popped first).\n' +
                '- **Visual notation**: Closed/expanded nodes are circled; open nodes are unadorned; Graph-Search duplicate closed paths are underlined with `=` (two parallel lines); the extracted goal node is boxed `[ ]`.',
              result:
                'Goal & duplicate checks happen strictly on extraction; ties break by oldest node; DFS pops the alphabetically first child first.',
            },
          ],
          finalAnswer:
            'All search problems below strictly obey the p. 1–3 UCLM conventions: extraction-time goal & explored tests, alphabetical generation, oldest-node tie-breaking, and alphabetical-first LIFO insertion for DFS.',
        },
        {
          id: 'col2526-ex0-trace',
          label: 'Worked Traces',
          prompt:
            'Verify the official BFS (Tree-Search) and DFS (Graph-Search) results on the example graph ($A \\to E$).',
          steps: [
            {
              title: 'BFS (Tree-Search) vs. DFS (Graph-Search) Verification',
              methodUsed: 'BFS Tree-Search & DFS Graph-Search',
              unitRef: 'unit-2',
              explanation:
                '- **BFS (Tree-Search)**: FIFO queue without explored-state pruning. Expanding `A^1`, `B^2`, `D^3`, `A^4`, `C^5` generates 11 nodes; extracting `E^6` triggers the goal test (notice `E^6` is explored but not expanded).\n' +
                '- **DFS (Graph-Search)**: LIFO stack with explored-state check. Expanding `A^1` generates `B^2, D^3`; `B^2` is popped first (generating `A^4, C^5, E^6`). `A^4` is extracted and closed (`=`), `C^5` is expanded (generating `B^7`), `B^7` is extracted and closed (`=`), and `E^6` is extracted as the goal.',
              table: {
                caption: 'Official Worked Example Results (Collection p. 3 — Verified in Python)',
                headers: ['Metric', 'BFS (Tree-Search)', 'DFS (Graph-Search)'],
                rows: [
                  ['Solution path', 'A - B - E', 'A - B - E'],
                  ['Solution cost', '2', '2'],
                  ['Solution depth', '2', '2'],
                  ['Generated nodes', '11 (A^1 .. B^11)', '7 (A^1 .. B^7)'],
                  ['Explored nodes', '6 (A^1, B^2, D^3, A^4, C^5, E^6)', '6 (A^1, B^2, A^4, C^5, B^7, E^6)'],
                  ['Expanded nodes', '5 (A^1, B^2, D^3, A^4, C^5)', '3 (A^1, B^2, C^5)'],
                ],
              },
              result: 'Both traces match page 3 of the official collection identically.',
            },
          ],
          finalAnswer:
            'BFS(T): path $A\\text{-}B\\text{-}E$, cost $2$, depth $2$, Gen $= 11$, Exp $= 6$, Expan $= 5$. DFS(G): path $A\\text{-}B\\text{-}E$, cost $2$, depth $2$, Gen $= 7$, Exp $= 6$, Expan $= 3$.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 1 (L2, L3) — Search on Figure 1 (A -> J)
    // =========================================================================
    {
      id: 'col2526-p1',
      number: '1',
      title: 'Uninformed & Heuristic Search on Weighted Graph (A → J)',
      topics: ['DFS', 'BFS', 'Greedy Best-First Search', 'Uniform-Cost Search', 'A* Search', 'Admissibility'],
      unitIds: ['unit-2', 'unit-3'],
      statement:
        'Consider the undirected weighted graph in Figure 1 with states $\\{A, B, C, D, E, F, G, H, I, J\\}$, initial state $A$, and goal state $J$. Each undirected edge $X - Y$ allows actions $X \\to Y$ and $Y \\to X$ with the labelled cost, and the red number next to each state gives its heuristic value $h(s)$. Successors are generated in alphabetical order, and ties in the open list are broken by choosing the oldest node. For each strategy, find the solution path, depth, cost, and the number of generated, explored, and expanded nodes.',
      figures: [
        {
          src: '/figures/exercises/col2526_fig1.png',
          caption: 'Figure 1: Undirected weighted graph and heuristic values for Problem 1 (A → J).',
        },
      ],
      dataTables: [
        {
          caption: 'Graph Adjacency & Heuristic Data (Figure 1)',
          headers: ['State', 'h(s)', 'Neighbors (edge cost)'],
          rows: [
            ['A (start)', '10', 'B (6), F (3)'],
            ['B', '8', 'A (6), C (3), D (2)'],
            ['C', '5', 'B (3), D (1), E (5)'],
            ['D', '7', 'B (2), C (1), E (8)'],
            ['E', '3', 'C (5), D (8), I (5), J (5)'],
            ['F', '6', 'A (3), G (1), H (7)'],
            ['G', '5', 'F (1), I (3)'],
            ['H', '3', 'F (7), I (2)'],
            ['I', '1', 'E (5), G (3), H (2), J (3)'],
            ['J (goal)', '0', 'E (5), I (3)'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'col2526-p1a',
          label: '(a)',
          prompt: 'Apply Depth-First Search in Graph-Search.',
          steps: [
            {
              title: 'Step-by-Step DFS Graph-Search Trace',
              methodUsed: 'Depth-First Search (Graph-Search, LIFO)',
              unitRef: 'unit-2',
              explanation:
                'Starting at $A^1$, each expansion generates neighbors alphabetically and prepends them to the front of `open` so the alphabetically first successor is extracted next. Nodes whose state is already in `explored` are extracted (counted as explored) and marked closed (`=`) without expansion. Notice that after expanding $I^{15}$ (generating $E^{17}, G^{18}, H^{19}, J^{20}$), DFS dives deep into $G^{18} \\to F^{21} \\to H^{25}$ before backtracking to $H^{19}$ (already closed via $H^{25}$!) and finally extracting $J^{20}$.',
              table: {
                caption: 'DFS Graph-Search Execution Trace (Problem 1a)',
                headers: ['Step', 'Extracted', 'g', 'Depth', 'Action / Result', 'Generated Successors'],
                rows: [
                  ['1', 'A^1', '0', '0', 'Expand (add A)', 'B^2(6), F^3(3)'],
                  ['2', 'B^2', '6', '1', 'Expand (add B)', 'A^4(12), C^5(9), D^6(8)'],
                  ['3', 'A^4', '12', '2', 'Closed (=)', '—'],
                  ['4', 'C^5', '9', '2', 'Expand (add C)', 'B^7(12), D^8(10), E^9(14)'],
                  ['5', 'B^7', '12', '3', 'Closed (=)', '—'],
                  ['6', 'D^8', '10', '3', 'Expand (add D)', 'B^10(12), C^11(11), E^12(18)'],
                  ['7–8', 'B^10, C^11', '12, 11', '4, 4', 'Both closed (=)', '—'],
                  ['9', 'E^12', '18', '4', 'Expand (add E)', 'C^13(23), D^14(26), I^15(23), J^16(23)'],
                  ['10–11', 'C^13, D^14', '23, 26', '5, 5', 'Both closed (=)', '—'],
                  ['12', 'I^15', '23', '5', 'Expand (add I)', 'E^17(28), G^18(26), H^19(25), J^20(26)'],
                  ['13', 'E^17', '28', '6', 'Closed (=)', '—'],
                  ['14', 'G^18', '26', '6', 'Expand (add G)', 'F^21(27), I^22(29)'],
                  ['15', 'F^21', '27', '7', 'Expand (add F)', 'A^23(30), G^24(28), H^25(34)'],
                  ['16–17', 'A^23, G^24', '30, 28', '8, 8', 'Both closed (=)', '—'],
                  ['18', 'H^25', '34', '8', 'Expand (add H)', 'F^26(41), I^27(36)'],
                  ['19–22', 'F^26, I^27, I^22, H^19', '41, 36, 29, 25', '9, 9, 7, 6', 'All 4 closed (=)', '—'],
                  ['23', 'J^20', '26', '6', 'GOAL FOUND!', '—'],
                ],
                highlightLastRow: true,
              },
              diagram: `A^1 (closed)
├── B^2 (closed)
│   ├── A^4 (=)
│   ├── C^5 (closed)
│   │   ├── B^7 (=)
│   │   ├── D^8 (closed)
│   │   │   ├── B^10 (=)
│   │   │   ├── C^11 (=)
│   │   │   └── E^12 (closed)
│   │   │       ├── C^13 (=)
│   │   │       ├── D^14 (=)
│   │   │       ├── I^15 (closed)
│   │   │       │   ├── E^17 (=)
│   │   │       │   ├── G^18 (closed)
│   │   │       │   │   ├── F^21 (closed)
│   │   │       │   │   │   ├── A^23 (=)
│   │   │       │   │   │   ├── G^24 (=)
│   │   │       │   │   │   └── H^25 (closed)
│   │   │       │   │   │       ├── F^26 (=)
│   │   │       │   │   │       └── I^27 (=)
│   │   │       │   │   └── I^22 (=)
│   │   │       │   ├── H^19 (=)
│   │   │       │   └── [J^20]  <-- GOAL (cost=26, depth=6)
│   │   │       └── J^16 (open)
│   │   └── E^9 (open)
│   └── D^6 (open)
└── F^3 (open)`,
              result:
                'Path: A-B-C-D-E-I-J | Cost = 6+3+1+8+5+3 = 26 | Depth = 6 | Gen = 27, Explored = 23, Expanded = 9.',
            },
          ],
          finalAnswer:
            'Solution path: $A\\text{-}B\\text{-}C\\text{-}D\\text{-}E\\text{-}I\\text{-}J$, Cost $= 26$, Depth $= 6$, Generated $= 27$, Explored $= 23$, Expanded $= 9$.',
        },
        {
          id: 'col2526-p1b',
          label: '(b)',
          prompt: 'Apply Breadth-First Search in Graph-Search.',
          steps: [
            {
              title: 'Step-by-Step BFS Graph-Search Trace',
              methodUsed: 'Breadth-First Search (Graph-Search, FIFO)',
              unitRef: 'unit-2',
              explanation:
                'BFS uses a FIFO queue so nodes are extracted strictly in generation order ($1, 2, 3, \\dots$). Goal testing occurs upon extraction: although $J^{23}$ is generated when expanding $E^{12}$ at depth $3$ (and $J^{27}$ when expanding $I^{17}$), BFS must finish extracting the rest of depth $3$ and earlier depth-$4$ nodes before popping $J^{23}$.',
              table: {
                caption: 'BFS Graph-Search Execution Trace (Problem 1b)',
                headers: ['Depth', 'Extracted Nodes (in order)', 'Expanded', 'Closed Duplicates (=)', 'Generated Children'],
                rows: [
                  ['0', 'A^1', 'A^1', '—', 'B^2, F^3'],
                  ['1', 'B^2, F^3', 'B^2, F^3', '—', 'A^4, C^5, D^6; A^7, G^8, H^9'],
                  ['2', 'A^4, C^5, D^6, A^7, G^8, H^9', 'C^5, D^6, G^8, H^9', 'A^4, A^7', 'B^10, D^11, E^12; B^13, C^14, E^15; F^16, I^17; F^18, I^19'],
                  ['3', 'B^10, D^11, E^12, B^13, C^14, E^15, F^16, I^17, F^18, I^19', 'E^12, I^17', 'B^10, D^11, B^13, C^14, E^15, F^16, F^18, I^19', 'C^20, D^21, I^22, J^23; E^24, G^25, H^26, J^27'],
                  ['4', 'C^20, D^21, I^22, J^23', '— (J^23 is GOAL)', 'C^20, D^21, I^22', '—'],
                ],
                highlightLastRow: true,
              },
              calculation:
                'Explored = 1 + 2 + 6 + 10 + 4 = 23 nodes (A^1 through J^23).\n' +
                'Expanded = 9 nodes: A^1, B^2, F^3, C^5, D^6, G^8, H^9, E^12, I^17.\n' +
                'Generated = 27 nodes (A^1 through J^27; E^24..J^27 remain open).\n' +
                'Path to J^23: A^1 -> B^2 (6) -> C^5 (9) -> E^12 (14) -> J^23 (19).',
              result:
                'Path: A-B-C-E-J | Cost = 19 | Depth = 4 | Gen = 27, Explored = 23, Expanded = 9.',
            },
          ],
          finalAnswer:
            'Solution path: $A\\text{-}B\\text{-}C\\text{-}E\\text{-}J$, Cost $= 19$, Depth $= 4$, Generated $= 27$, Explored $= 23$, Expanded $= 9$. (Suboptimal in cost because BFS ignores edge weights and minimizes depth only.)',
        },
        {
          id: 'col2526-p1c',
          label: '(c)',
          prompt: 'Apply Greedy Best-First Search in Tree-Search using the given heuristic.',
          steps: [
            {
              title: 'Greedy Best-First Tree-Search Trace',
              methodUsed: 'Greedy Best-First Search (Tree-Search, f(n) = h(n))',
              unitRef: 'unit-3',
              formula: 'f(n) = h(n)',
              explanation:
                'The priority queue is ordered solely by ascending $h(n)$ (ties broken by oldest node). Because $h(H) = 3 < h(G) = 5$, Greedy BFS chooses the expensive edge $F \\to H$ (cost $7$) instead of the cheap edge $F \\to G$ (cost $1$), yielding a suboptimal path.',
              table: {
                caption: 'Greedy Best-First Tree-Search Trace (Problem 1c)',
                headers: ['Step', 'Extracted', 'g', 'h(n)', 'Action', 'Generated Successors (h)'],
                rows: [
                  ['1', 'A^1', '0', '10', 'Expand', 'B^2 (h=8), F^3 (h=6)'],
                  ['2', 'F^3', '3', '6', 'Expand', 'A^4 (h=10), G^5 (h=5), H^6 (h=3)'],
                  ['3', 'H^6', '10', '3', 'Expand', 'F^7 (h=6), I^8 (h=1)'],
                  ['4', 'I^8', '12', '1', 'Expand', 'E^9 (h=3), G^10 (h=5), H^11 (h=3), J^12 (h=0)'],
                  ['5', 'J^12', '15', '0', 'GOAL FOUND!', '—'],
                ],
                highlightLastRow: true,
              },
              diagram: `A^1 (h=10) [closed]
├── B^2 (h=8)
└── F^3 (h=6) [closed]
    ├── A^4 (h=10)
    ├── G^5 (h=5)
    └── H^6 (h=3) [closed]
        ├── F^7 (h=6)
        └── I^8 (h=1) [closed]
            ├── E^9 (h=3)
            ├── G^10 (h=5)
            ├── H^11 (h=3)
            └── [J^12] (h=0, g=15)  <-- GOAL`,
              result:
                'Path: A-F-H-I-J | Cost = 3+7+2+3 = 15 | Depth = 4 | Gen = 12, Explored = 5, Expanded = 4.',
            },
          ],
          finalAnswer:
            'Solution path: $A\\text{-}F\\text{-}H\\text{-}I\\text{-}J$, Cost $= 15$, Depth $= 4$, Generated $= 12$, Explored $= 5$, Expanded $= 4$.',
        },
        {
          id: 'col2526-p1d',
          label: '(d)',
          prompt: 'Apply Uniform-Cost Search in Graph-Search.',
          steps: [
            {
              title: 'Uniform-Cost Graph-Search Trace',
              methodUsed: 'Uniform-Cost Search (Graph-Search, f(n) = g(n))',
              unitRef: 'unit-2',
              formula: 'f(n) = g(n)',
              explanation:
                'UCS extracts the node with minimum cumulative path cost $g(n)$ (breaking ties by oldest node). Note how ties occur at $g=6$ ($B^2$ before $A^4$), $g=9$ ($C^{10}$ before $H^{14}$ before $C^{17}$), and $g=10$ ($H^6$ before $G^{13}$ before $J^{15}$). Because all step costs are positive, the first extraction of $J$ guarantees the optimal cost $C^* = 10$.',
              table: {
                caption: 'Uniform-Cost Graph-Search Trace (Problem 1d)',
                headers: ['Step', 'Extracted', 'g(n)', 'Depth', 'Action', 'Generated Successors (g)'],
                rows: [
                  ['1', 'A^1', '0', '0', 'Expand (add A)', 'B^2(6), F^3(3)'],
                  ['2', 'F^3', '3', '1', 'Expand (add F)', 'A^4(6), G^5(4), H^6(10)'],
                  ['3', 'G^5', '4', '2', 'Expand (add G)', 'F^7(5), I^8(7)'],
                  ['4', 'F^7', '5', '3', 'Closed (=)', '—'],
                  ['5', 'B^2', '6', '1', 'Expand (add B)', 'A^9(12), C^10(9), D^11(8)'],
                  ['6', 'A^4', '6', '2', 'Closed (=)', '—'],
                  ['7', 'I^8', '7', '3', 'Expand (add I)', 'E^12(12), G^13(10), H^14(9), J^15(10)'],
                  ['8', 'D^11', '8', '2', 'Expand (add D)', 'B^16(10), C^17(9), E^18(16)'],
                  ['9', 'C^10', '9', '2', 'Expand (add C)', 'B^19(12), D^20(10), E^21(14)'],
                  ['10', 'H^14', '9', '4', 'Expand (add H)', 'F^22(16), I^23(11)'],
                  ['11', 'C^17', '9', '3', 'Closed (=)', '—'],
                  ['12', 'H^6', '10', '2', 'Closed (=)', '—'],
                  ['13', 'G^13', '10', '4', 'Closed (=)', '—'],
                  ['14', 'J^15', '10', '4', 'GOAL FOUND!', '—'],
                ],
                highlightLastRow: true,
              },
              result:
                'Optimal path: A-F-G-I-J | Cost = 3+1+3+3 = 10 | Depth = 4 | Gen = 23, Explored = 14, Expanded = 8.',
            },
          ],
          finalAnswer:
            'Solution path: $A\\text{-}F\\text{-}G\\text{-}I\\text{-}J$, Cost $= 10$ (optimal), Depth $= 4$, Generated $= 23$, Explored $= 14$, Expanded $= 8$.',
        },
        {
          id: 'col2526-p1e',
          label: '(e)',
          prompt: 'Apply A* Search in Tree-Search using the given heuristic.',
          steps: [
            {
              title: 'A* Tree-Search Trace',
              methodUsed: 'A* Search (Tree-Search, f(n) = g(n) + h(n))',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n)',
              explanation:
                'A* prioritizes open nodes by minimum $f(n) = g(n) + h(n)$ (ties broken by oldest node). Notice $f(n)$ decreases along $A^1(10) \\to F^3(9)$ and $G^5(9) \\to I^8(8)$ because the heuristic is not consistent, yet it stays optimal in Tree-Search because $h$ is admissible. When $J^{12}$ is generated with $f = 10$, every other open node has $f \\ge 11$ ($F^7$ has $f=11$), so $J^{12}$ is extracted immediately!',
              table: {
                caption: 'A* Tree-Search Execution Trace (Problem 1e)',
                headers: ['Step', 'Extracted', 'g', 'h', 'f = g+h', 'Generated Successors (g + h = f)'],
                rows: [
                  ['1', 'A^1', '0', '10', '10', 'B^2 (6+8=14), F^3 (3+6=9)'],
                  ['2', 'F^3', '3', '6', '9', 'A^4 (6+10=16), G^5 (4+5=9), H^6 (10+3=13)'],
                  ['3', 'G^5', '4', '5', '9', 'F^7 (5+6=11), I^8 (7+1=8)'],
                  ['4', 'I^8', '7', '1', '8', 'E^9 (12+3=15), G^10 (10+5=15), H^11 (9+3=12), J^12 (10+0=10)'],
                  ['5', 'J^12', '10', '0', '10', 'GOAL FOUND! (f=10 < min remaining open f=11)'],
                ],
                highlightLastRow: true,
              },
              diagram: `A^1 (0+10=10) [closed]
├── B^2 (6+8=14)
└── F^3 (3+6=9) [closed]
    ├── A^4 (6+10=16)
    ├── G^5 (4+5=9) [closed]
    │   ├── F^7 (5+6=11)
    │   └── I^8 (7+1=8) [closed]
    │       ├── E^9 (12+3=15)
    │       ├── G^10 (10+5=15)
    │       ├── H^11 (9+3=12)
    │       └── [J^12] (10+0=10)  <-- GOAL (optimal!)
    └── H^6 (10+3=13)`,
              result:
                'Optimal path: A-F-G-I-J | Cost = 10 | Depth = 4 | Gen = 12, Explored = 5, Expanded = 4.',
            },
          ],
          finalAnswer:
            'Solution path: $A\\text{-}F\\text{-}G\\text{-}I\\text{-}J$, Cost $= 10$ (optimal), Depth $= 4$, Generated $= 12$, Explored $= 5$, Expanded $= 4$.',
        },
        {
          id: 'col2526-p1f',
          label: '(f)',
          prompt: 'Is the given heuristic admissible? Give a clear "yes" or "no" answer and justify it.',
          steps: [
            {
              title: 'Verify Admissibility Against True Shortest-Path Costs h*(n)',
              methodUsed: 'Admissibility Condition (Unit 3)',
              unitRef: 'unit-3',
              formula: '\\forall n,\\quad h(n) \\le h^*(n)',
              explanation:
                'A heuristic $h$ is **admissible** if and only if it never overestimates the true optimal cost $h^*(n)$ from any state $n$ to the goal $J$. Computing $h^*(n)$ from every node to $J$ (via backward shortest paths from $J$):',
              table: {
                caption: 'Admissibility Verification for All 10 States (Problem 1f)',
                headers: ['State', 'h(s)', 'True Optimal Path to J', 'h*(s)', 'h(s) ≤ h*(s)?'],
                rows: [
                  ['A', '10', 'A - F - G - I - J', '10', 'Yes (10 ≤ 10)'],
                  ['B', '8', 'B - C - E - J', '13', 'Yes (8 ≤ 13)'],
                  ['C', '5', 'C - E - J', '10', 'Yes (5 ≤ 10)'],
                  ['D', '7', 'D - C - E - J', '11', 'Yes (7 ≤ 11)'],
                  ['E', '3', 'E - J', '5', 'Yes (3 ≤ 5)'],
                  ['F', '6', 'F - G - I - J', '7', 'Yes (6 ≤ 7)'],
                  ['G', '5', 'G - I - J', '6', 'Yes (5 ≤ 6)'],
                  ['H', '3', 'H - I - J', '5', 'Yes (3 ≤ 5)'],
                  ['I', '1', 'I - J', '3', 'Yes (1 ≤ 3)'],
                  ['J', '0', 'J', '0', 'Yes (0 ≤ 0)'],
                ],
              },
              result:
                'YES — h(s) ≤ h*(s) for all 10 states. (Bonus note: h is NOT consistent, since h(A)=10 > c(A,F)+h(F)=3+6=9, h(D)=7 > c(D,C)+h(C)=1+5=6, and h(G)=5 > c(G,I)+h(I)=3+1=4.)',
            },
            {
              title: 'Summary Comparison of All Strategies (Problem 1)',
              methodUsed: 'Algorithm Comparison',
              unitRef: 'unit-3',
              explanation: 'Comparing all five search strategies on Figure 1 confirms that A* Tree-Search matches UCS optimality ($C^* = 10$) while expanding half as many nodes (4 vs. 8) and generating nearly half as many nodes (12 vs. 23).',
              table: {
                caption: 'Problem 1 Complete Summary Table (Verified in Python)',
                headers: ['Strategy', 'Path', 'Cost', 'Depth', 'Generated', 'Explored', 'Expanded'],
                rows: [
                  ['(a) DFS (Graph)', 'A-B-C-D-E-I-J', '26', '6', '27', '23', '9'],
                  ['(b) BFS (Graph)', 'A-B-C-E-J', '19', '4', '27', '23', '9'],
                  ['(c) GBFS (Tree)', 'A-F-H-I-J', '15', '4', '12', '5', '4'],
                  ['(d) UCS (Graph)', 'A-F-G-I-J', '10', '4', '23', '14', '8'],
                  ['(e) A* (Tree)', 'A-F-G-I-J', '10', '4', '12', '5', '4'],
                ],
              },
            },
          ],
          finalAnswer:
            '**YES**, the heuristic is **admissible** because $h(s) \\le h^*(s)$ holds for every state $s \\in \\{A,\\dots,J\\}$ (with $h(J) = 0$). Note that it is *not* consistent (e.g., $h(A) = 10 > c(A,F) + h(F) = 9$), which does not affect admissibility.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 2 (L2, L3) — Search on Figure 2 (S -> G)
    // =========================================================================
    {
      id: 'col2526-p2',
      number: '2',
      title: 'Tree vs. Graph Search & Non-Admissible Heuristic Analysis (S → G)',
      topics: ['DFS Tree vs Graph', 'BFS', 'Uniform-Cost Search', 'GBFS', 'A* Tree vs Graph', 'Admissibility'],
      unitIds: ['unit-2', 'unit-3'],
      statement:
        'Consider the undirected weighted graph in Figure 2 where each arc is labelled with its cost and each state is labelled with its heuristic value $h(s)$ (in red). The goal is to find a path from $S$ to $G$. Successors are generated in alphabetical order, and ties in the open list are broken by choosing the oldest node. Show the solution path, depth, total cost, and generated/explored/expanded node counts for each strategy.',
      figures: [
        {
          src: '/figures/exercises/col2526_fig2.png',
          caption: 'Figure 2: Undirected weighted search graph and heuristic values for Problem 2 (S → G).',
        },
      ],
      dataTables: [
        {
          caption: 'Graph Adjacency & Heuristic Data (Figure 2)',
          headers: ['State', 'h(s)', 'Neighbors (edge cost)'],
          rows: [
            ['S (start)', '10', 'A (3), B (2)'],
            ['A', '6', 'C (4), S (3)'],
            ['B', '5', 'C (1), D (7), S (2)'],
            ['C', '4', 'A (4), B (1), E (6)'],
            ['D', '8', 'B (7), F (3)'],
            ['E', '7', 'C (6), F (2), H (3)'],
            ['F', '3', 'D (3), E (2), G (4)'],
            ['G (goal)', '0', 'F (4), I (1)'],
            ['H', '2', 'E (3), I (2)'],
            ['I', '0', 'G (1), H (2)'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'col2526-p2a',
          label: '(a)',
          prompt: 'Apply Depth-First Search with Tree-Search.',
          steps: [
            {
              title: 'Detect Infinite Loop in DFS Tree-Search',
              methodUsed: 'Depth-First Search (Tree-Search, LIFO)',
              unitRef: 'unit-2',
              explanation:
                'Because the graph is **undirected** (every edge creates a 2-cycle) and Tree-Search maintains **no `explored` set**, alphabetical-first DFS repeatedly bounces between $A$ and $C$ forever:\n' +
                '1. Expand $S^1$ $\\to$ `open` $= [A^2, B^3]$.\n' +
                '2. Expand $A^2$ $\\to$ `open` $= [C^4, S^5, B^3]$.\n' +
                '3. Expand $C^4$ $\\to$ `open` $= [A^6, B^7, E^8, S^5, B^3]$.\n' +
                '4. Expand $A^6$ $\\to$ `open` $= [C^9, S^{10}, B^7, E^8, S^5, B^3]$.\n' +
                '5. Expand $C^9$ $\\to$ `open` $= [A^{11}, B^{12}, E^{13}, \\dots]$ $\\to$ **infinite loopy path** $S \\to A \\to C \\to A \\to C \\to \\dots$!',
              diagram: `S^1 (closed)
├── A^2 (closed)
│   ├── C^4 (closed)
│   │   ├── A^6 (closed)
│   │   │   ├── C^9 (closed)
│   │   │   │   ├── A^11 (closed) -> C^14 -> A^16 -> ... (INFINITE LOOP)
│   │   │   │   ├── B^12 (open)
│   │   │   │   └── E^13 (open)
│   │   │   └── S^10 (open)
│   │   ├── B^7 (open)
│   │   └── E^8 (open)
│   └── S^5 (open)
└── B^3 (open)`,
              result:
                'NO SOLUTION FOUND — DFS Tree-Search is incomplete on graphs with cycles and enters an infinite loop (S → A → C → A → C → ...).',
            },
          ],
          finalAnswer:
            '**Does not terminate (infinite loop)** along $S \\to A \\to C \\to A \\to C \\to \\dots$. No solution is found (Generated $= \\infty$, Explored $= \\infty$, Expanded $= \\infty$), illustrating why DFS Tree-Search is not complete on graphs with cycles.',
        },
        {
          id: 'col2526-p2b',
          label: '(b)',
          prompt: 'Apply Depth-First Search with Graph-Search.',
          steps: [
            {
              title: 'Step-by-Step DFS Graph-Search Trace',
              methodUsed: 'Depth-First Search (Graph-Search, LIFO)',
              unitRef: 'unit-2',
              explanation:
                'Adding the `explored` set prevents re-expanding visited states ($A^6, C^9, B^{12}, D^{14}, C^{17}, F^{18}, E^{20}$ are all closed on extraction). Notice that when $F^{13}$ is expanded (generating $D^{14}, E^{15}, G^{16}$), DFS explores $E^{15}$ *before* $G^{16}$ because `E < G` alphabetically, taking a detour through $H^{19}$ and $I^{21}$ before finally reaching $G^{22}$!',
              table: {
                caption: 'DFS Graph-Search Trace (Problem 2b)',
                headers: ['Step', 'Extracted', 'g', 'Depth', 'Action', 'Generated Successors'],
                rows: [
                  ['1', 'S^1', '0', '0', 'Expand (add S)', 'A^2(3), B^3(2)'],
                  ['2', 'A^2', '3', '1', 'Expand (add A)', 'C^4(7), S^5(6)'],
                  ['3', 'C^4', '7', '2', 'Expand (add C)', 'A^6(11), B^7(8), E^8(13)'],
                  ['4', 'A^6', '11', '3', 'Closed (=)', '—'],
                  ['5', 'B^7', '8', '3', 'Expand (add B)', 'C^9(9), D^10(15), S^11(10)'],
                  ['6', 'C^9', '9', '4', 'Closed (=)', '—'],
                  ['7', 'D^10', '15', '4', 'Expand (add D)', 'B^12(22), F^13(18)'],
                  ['8', 'B^12', '22', '5', 'Closed (=)', '—'],
                  ['9', 'F^13', '18', '5', 'Expand (add F)', 'D^14(21), E^15(20), G^16(22)'],
                  ['10', 'D^14', '21', '6', 'Closed (=)', '—'],
                  ['11', 'E^15', '20', '6', 'Expand (add E)', 'C^17(26), F^18(22), H^19(23)'],
                  ['12–13', 'C^17, F^18', '26, 22', '7, 7', 'Both closed (=)', '—'],
                  ['14', 'H^19', '23', '7', 'Expand (add H)', 'E^20(26), I^21(25)'],
                  ['15', 'E^20', '26', '8', 'Closed (=)', '—'],
                  ['16', 'I^21', '25', '8', 'Expand (add I)', 'G^22(26), H^23(27)'],
                  ['17', 'G^22', '26', '9', 'GOAL FOUND!', '—'],
                ],
                highlightLastRow: true,
              },
              result:
                'Path: S-A-C-B-D-F-E-H-I-G | Cost = 26 | Depth = 9 | Gen = 23, Explored = 17, Expanded = 9.',
            },
          ],
          finalAnswer:
            'Solution path: $S\\text{-}A\\text{-}C\\text{-}B\\text{-}D\\text{-}F\\text{-}E\\text{-}H\\text{-}I\\text{-}G$, Cost $= 26$, Depth $= 9$, Generated $= 23$, Explored $= 17$, Expanded $= 9$.',
        },
        {
          id: 'col2526-p2c',
          label: '(c)',
          prompt: 'Apply Breadth-First Search with Graph-Search.',
          steps: [
            {
              title: 'Step-by-Step BFS Graph-Search Trace',
              methodUsed: 'Breadth-First Search (Graph-Search, FIFO)',
              unitRef: 'unit-2',
              explanation:
                'BFS explores level by level in strict FIFO generation order. Notice that $H^{16}$ (depth $4$, generated before $G^{19}$) is expanded before $G^{19}$ is extracted, generating $E^{20}$ and $I^{21}$.',
              table: {
                caption: 'BFS Graph-Search Trace (Problem 2c)',
                headers: ['Depth', 'Extracted Nodes', 'Expanded', 'Closed (=)', 'Generated Successors'],
                rows: [
                  ['0', 'S^1', 'S^1', '—', 'A^2, B^3'],
                  ['1', 'A^2, B^3', 'A^2, B^3', '—', 'C^4, S^5; C^6, D^7, S^8'],
                  ['2', 'C^4, S^5, C^6, D^7, S^8', 'C^4, D^7', 'S^5, C^6, S^8', 'A^9, B^10, E^11; B^12, F^13'],
                  ['3', 'A^9, B^10, E^11, B^12, F^13', 'E^11, F^13', 'A^9, B^10, B^12', 'C^14, F^15, H^16; D^17, E^18, G^19'],
                  ['4', 'C^14, F^15, H^16, D^17, E^18, G^19', 'H^16 (G^19 GOAL)', 'C^14, F^15, D^17, E^18', 'E^20, I^21'],
                ],
                highlightLastRow: true,
              },
              calculation:
                'Path to G^19: S^1 -> B^3 (2) -> D^7 (9) -> F^13 (12) -> G^19 (16).\n' +
                'Generated = 21 (S^1..I^21); Explored = 19 (S^1..G^19); Expanded = 8 (S^1, A^2, B^3, C^4, D^7, E^11, F^13, H^16).',
              result:
                'Path: S-B-D-F-G | Cost = 16 | Depth = 4 | Gen = 21, Explored = 19, Expanded = 8.',
            },
          ],
          finalAnswer:
            'Solution path: $S\\text{-}B\\text{-}D\\text{-}F\\text{-}G$, Cost $= 16$, Depth $= 4$, Generated $= 21$, Explored $= 19$, Expanded $= 8$. (Shallowest path, but not cheapest: cost $16 > 15$.)',
        },
        {
          id: 'col2526-p2d',
          label: '(d)',
          prompt: 'Apply Uniform-Cost Search in Graph-Search.',
          steps: [
            {
              title: 'Step-by-Step UCS Graph-Search Trace',
              methodUsed: 'Uniform-Cost Search (Graph-Search, f(n) = g(n))',
              unitRef: 'unit-2',
              formula: 'f(n) = g(n)',
              explanation:
                'UCS expands nodes in non-decreasing order of $g(n)$ (oldest node breaks ties). Two distinct optimal paths of cost $15$ exist ($S\\text{-}B\\text{-}C\\text{-}E\\text{-}F\\text{-}G$ via $G^{19}$ and $S\\text{-}B\\text{-}C\\text{-}E\\text{-}H\\text{-}I\\text{-}G$ via $G^{22}$). At $g = 15$, the open list contains $C^{14}$, $G^{19}$, $E^{20}$, and $G^{22}$; $C^{14}$ is extracted first and closed (`=`), then $G^{19}$ is extracted before $G^{22}$ by oldest-node tie-breaking!',
              table: {
                caption: 'Uniform-Cost Graph-Search Trace (Problem 2d)',
                headers: ['Step', 'Extracted', 'g(n)', 'Depth', 'Action', 'Generated Successors (g)'],
                rows: [
                  ['1', 'S^1', '0', '0', 'Expand (add S)', 'A^2(3), B^3(2)'],
                  ['2', 'B^3', '2', '1', 'Expand (add B)', 'C^4(3), D^5(9), S^6(4)'],
                  ['3', 'A^2', '3', '1', 'Expand (add A)', 'C^7(7), S^8(6)'],
                  ['4', 'C^4', '3', '2', 'Expand (add C)', 'A^9(7), B^10(4), E^11(9)'],
                  ['5–9', 'S^6, B^10, S^8, C^7, A^9', '4, 4, 6, 7, 7', '2–3', 'All 5 closed (=)', '—'],
                  ['10', 'D^5', '9', '2', 'Expand (add D)', 'B^12(16), F^13(12)'],
                  ['11', 'E^11', '9', '3', 'Expand (add E)', 'C^14(15), F^15(11), H^16(12)'],
                  ['12', 'F^15', '11', '4', 'Expand (add F)', 'D^17(14), E^18(13), G^19(15)'],
                  ['13', 'F^13', '12', '3', 'Closed (=)', '—'],
                  ['14', 'H^16', '12', '4', 'Expand (add H)', 'E^20(15), I^21(14)'],
                  ['15–16', 'E^18, D^17', '13, 14', '5, 5', 'Both closed (=)', '—'],
                  ['17', 'I^21', '14', '5', 'Expand (add I)', 'G^22(15), H^23(16)'],
                  ['18', 'C^14', '15', '4', 'Closed (=)', '—'],
                  ['19', 'G^19', '15', '5', 'GOAL FOUND!', '—'],
                ],
                highlightLastRow: true,
              },
              result:
                'Optimal path: S-B-C-E-F-G | Cost = 15 | Depth = 5 | Gen = 23, Explored = 19, Expanded = 9.',
            },
          ],
          finalAnswer:
            'Solution path: $S\\text{-}B\\text{-}C\\text{-}E\\text{-}F\\text{-}G$, Cost $= 15$ (optimal), Depth $= 5$, Generated $= 23$, Explored $= 19$, Expanded $= 9$.',
        },
        {
          id: 'col2526-p2e',
          label: '(e)',
          prompt: 'Apply Greedy Best-First Search with Graph-Search using the given heuristic.',
          steps: [
            {
              title: 'Greedy Best-First Graph-Search Trace',
              methodUsed: 'Greedy Best-First Search (Graph-Search, f(n) = h(n))',
              unitRef: 'unit-3',
              formula: 'f(n) = h(n)',
              explanation:
                'GBFS expands open nodes by lowest $h(n)$ (ties by oldest node). After expanding $C^4$, $E^9$ has $h=7$ which is larger than $A^2 (h=6)$, so GBFS explores $A^2$ (and duplicates $B^8, C^{10}, A^7$) before expanding $E^9$. From $E^9$, $H^{14} (h=2)$ beats $F^{13} (h=3)$, leading straight to $I^{16} (h=0) \\to G^{17} (h=0)$ — which here happens to achieve the optimal cost $15$!',
              table: {
                caption: 'Greedy Best-First Graph-Search Trace (Problem 2e)',
                headers: ['Step', 'Extracted', 'g', 'h(n)', 'Action', 'Generated Successors (h)'],
                rows: [
                  ['1', 'S^1', '0', '10', 'Expand (add S)', 'A^2(6), B^3(5)'],
                  ['2', 'B^3', '2', '5', 'Expand (add B)', 'C^4(4), D^5(8), S^6(10)'],
                  ['3', 'C^4', '3', '4', 'Expand (add C)', 'A^7(6), B^8(5), E^9(7)'],
                  ['4', 'B^8', '4', '5', 'Closed (=)', '—'],
                  ['5', 'A^2', '3', '6', 'Expand (add A)', 'C^10(4), S^11(10)'],
                  ['6–7', 'C^10, A^7', '7, 7', '4, 6', 'Both closed (=)', '—'],
                  ['8', 'E^9', '9', '7', 'Expand (add E)', 'C^12(4), F^13(3), H^14(2)'],
                  ['9', 'H^14', '12', '2', 'Expand (add H)', 'E^15(7), I^16(0)'],
                  ['10', 'I^16', '14', '0', 'Expand (add I)', 'G^17(0), H^18(2)'],
                  ['11', 'G^17', '15', '0', 'GOAL FOUND!', '—'],
                ],
                highlightLastRow: true,
              },
              result:
                'Path: S-B-C-E-H-I-G | Cost = 15 | Depth = 6 | Gen = 18, Explored = 11, Expanded = 7.',
            },
          ],
          finalAnswer:
            'Solution path: $S\\text{-}B\\text{-}C\\text{-}E\\text{-}H\\text{-}I\\text{-}G$, Cost $= 15$, Depth $= 6$, Generated $= 18$, Explored $= 11$, Expanded $= 7$.',
        },
        {
          id: 'col2526-p2f',
          label: '(f)',
          prompt: 'Apply A* Search in Tree-Search using the given heuristic.',
          steps: [
            {
              title: 'Why A* Tree-Search Expands Loopy Contours Up to f = 15',
              methodUsed: 'A* Search (Tree-Search, f(n) = g(n) + h(n))',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n)',
              explanation:
                'When $C^4$ ($g=3, h=4, f=7$) is expanded, it generates $E^9$ with $f(E^9) = 9 + 7 = 16$ (inflated above $C^* = 15$ because $h(E) = 7 > h^*(E) = 6$). Because Tree-Search has **no `explored` set** and edge $B-C$ has cost only $1$, A* must expand **every** loopy path bouncing across $B-C$, $S-A-C$, and $S-B-S$ whose $f$-value is $\\le 15$ before $E^9$ ($f=16$) can finally be extracted at step 30! Once $E^9$ is expanded, its children $F^{84}$ and $H^{85}$ drop back down to $f = 14$ (due to inconsistency of $h$), and $G^{88}$ ($f=15$) is extracted immediately after $I^{90}$ ($f=14$).',
              table: {
                caption: 'Complete A* Tree-Search Trace (34 Extractions, 92 Generated Nodes — Verified in Python)',
                headers: ['f-contour', 'Steps', 'Nodes Expanded (in exact order)', 'Key Children Generated'],
                rows: [
                  ['f = 10, 7', '1–3', 'S^1(10), B^3(7), C^4(7)', 'E^9 (9+7=16), D^5(17), S^6(14), A^7(13), B^8(9)'],
                  ['f = 9', '4–6', 'A^2(9), B^8(9), C^12(9)', 'C^10(11), A^15(15), B^16(11), E^17(18)'],
                  ['f = 11', '7–9', 'C^10(11), B^16(11), C^21(11)', 'B^19(13), C^21(11), B^25(13)'],
                  ['f = 13', '10–14', 'A^7(13), B^19(13), B^25(13), C^29(13), C^32(13)', 'C^27(15), B^36(15), B^39(15)'],
                  ['f = 14 → 11 → 13', '15–20', 'S^6(14), B^42(11), C^43(11), A^41(13), B^47(13), C^51(13)', 'C^49(15), B^55(15) (f drops from 14 to 11 because h(S)=10 > 2+h(B)=7!)'],
                  ['f = 15 (loops)', '21–29', 'A^15, C^27, B^36, B^39, C^49, B^55, C^62, C^65, C^71', 'Generates C^62, C^65, C^71 (all f=15) and nodes with f ≥ 17'],
                  ['f = 16 → 14', '30–33', 'E^9(16), F^84(14), H^85(14), I^90(14)', 'F^84(11+3=14), H^85(12+2=14) → G^88(15+0=15), I^90(14+0=14) → G^91(15+0=15), H^92(18)'],
                  ['f = 15 (GOAL)', '34', 'Extract G^88 (g=15, h=0, f=15) → GOAL!', 'G^88 beats G^91 by oldest-node tie-breaking'],
                ],
                highlightLastRow: true,
              },
              result:
                'Path: S-B-C-E-F-G | Cost = 15 | Depth = 5 | Gen = 92, Explored = 34, Expanded = 33.',
            },
          ],
          finalAnswer:
            'Solution path: $S\\text{-}B\\text{-}C\\text{-}E\\text{-}F\\text{-}G$, Cost $= 15$, Depth $= 5$, Generated $= 92$, Explored $= 34$, Expanded $= 33$.',
        },
        {
          id: 'col2526-p2g',
          label: '(g)',
          prompt: 'Apply A* Search with Graph-Search using the given heuristic.',
          steps: [
            {
              title: 'Step-by-Step A* Graph-Search Trace',
              methodUsed: 'A* Search (Graph-Search, f(n) = g(n) + h(n))',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n)',
              explanation:
                'With the `explored` set active, the duplicate nodes $B^8, C^{10}, A^7, S^6$ are immediately closed upon extraction instead of generating exponential loops! Thus $E^9$ ($f=16$) is reached at step 9 (instead of step 30). Note also that no closed state is ever re-encountered with a strictly smaller $g$, so A* Graph-Search **without** reopening and **with** node reopening (Unit 3 Slide 44) produce the exact same trace.',
              table: {
                caption: 'A* Graph-Search Execution Trace (Problem 2g)',
                headers: ['Step', 'Extracted', 'g', 'h', 'f = g+h', 'Action', 'Generated Successors (g+h=f)'],
                rows: [
                  ['1', 'S^1', '0', '10', '10', 'Expand (add S)', 'A^2(3+6=9), B^3(2+5=7)'],
                  ['2', 'B^3', '2', '5', '7', 'Expand (add B)', 'C^4(3+4=7), D^5(9+8=17), S^6(4+10=14)'],
                  ['3', 'C^4', '3', '4', '7', 'Expand (add C)', 'A^7(7+6=13), B^8(4+5=9), E^9(9+7=16)'],
                  ['4', 'A^2', '3', '6', '9', 'Expand (add A)', 'C^10(7+4=11), S^11(6+10=16)'],
                  ['5–8', 'B^8, C^10, A^7, S^6', '4, 7, 7, 4', '5, 4, 6, 10', '9, 11, 13, 14', 'All 4 closed (=)', '—'],
                  ['9', 'E^9', '9', '7', '16', 'Expand (add E)', 'C^12(15+4=19), F^13(11+3=14), H^14(12+2=14)'],
                  ['10', 'F^13', '11', '3', '14', 'Expand (add F)', 'D^15(14+8=22), E^16(13+7=20), G^17(15+0=15)'],
                  ['11', 'H^14', '12', '2', '14', 'Expand (add H)', 'E^18(15+7=22), I^19(14+0=14)'],
                  ['12', 'I^19', '14', '0', '14', 'Expand (add I)', 'G^20(15+0=15), H^21(16+2=18)'],
                  ['13', 'G^17', '15', '0', '15', 'GOAL FOUND!', '— (G^17 beats G^20 by oldest node)'],
                ],
                highlightLastRow: true,
              },
              diagram: `S^1 (0+10=10) [closed]
├── A^2 (3+6=9) [closed]
│   ├── C^10 (11) (=)
│   └── S^11 (16)
└── B^3 (2+5=7) [closed]
    ├── C^4 (3+4=7) [closed]
    │   ├── A^7 (13) (=)
    │   ├── B^8 (9) (=)
    │   └── E^9 (9+7=16) [closed]
    │       ├── C^12 (19)
    │       ├── F^13 (11+3=14) [closed]
    │       │   ├── D^15 (22)
    │       │   ├── E^16 (20)
    │       │   └── [G^17] (15+0=15)  <-- GOAL
    │       └── H^14 (12+2=14) [closed]
    │           ├── E^18 (22)
    │           └── I^19 (14+0=14) [closed]
    │               ├── G^20 (15)
    │               └── H^21 (18)
    ├── D^5 (17)
    └── S^6 (14) (=)`,
              result:
                'Path: S-B-C-E-F-G | Cost = 15 | Depth = 5 | Gen = 21, Explored = 13, Expanded = 8.',
            },
          ],
          finalAnswer:
            'Solution path: $S\\text{-}B\\text{-}C\\text{-}E\\text{-}F\\text{-}G$, Cost $= 15$, Depth $= 5$, Generated $= 21$, Explored $= 13$, Expanded $= 8$.',
        },
        {
          id: 'col2526-p2h',
          label: '(h)',
          prompt: 'Is the given heuristic admissible? Answer "yes" or "no" and justify.',
          steps: [
            {
              title: 'Check Admissibility for Every State',
              methodUsed: 'Admissibility Condition (Unit 3)',
              unitRef: 'unit-3',
              formula: '\\exists n : h(n) > h^*(n) \\implies h \\text{ is NOT admissible}',
              explanation:
                'Computing the exact optimal remaining cost $h^*(s)$ from every node to $G$ reveals **two admissibility violations** at states $D$ and $E$:\n' +
                '- $h(D) = 8 > h^*(D) = 7$ (via $D \\to F \\to G$, cost $3 + 4 = 7$).\n' +
                '- $h(E) = 7 > h^*(E) = 6$ (via $E \\to F \\to G$ of cost $2 + 4 = 6$, or $E \\to H \\to I \\to G$ of cost $3 + 2 + 1 = 6$).\n' +
                'Note that $h(I) = 0 \\le h^*(I) = 1$ does *not* violate admissibility (non-goal states are allowed to underestimate all the way down to $0$).',
              table: {
                caption: 'Admissibility Verification (Problem 2h)',
                headers: ['State', 'h(s)', 'Shortest Path to G', 'h*(s)', 'h(s) ≤ h*(s)?'],
                rows: [
                  ['S', '10', 'S-B-C-E-F-G (or ...-H-I-G)', '15', 'Yes'],
                  ['A', '6', 'A-C-E-F-G (or ...-H-I-G)', '16', 'Yes'],
                  ['B', '5', 'B-C-E-F-G', '13', 'Yes'],
                  ['C', '4', 'C-E-F-G', '12', 'Yes'],
                  ['D', '8', 'D-F-G', '7', 'NO (8 > 7)'],
                  ['E', '7', 'E-F-G (or E-H-I-G)', '6', 'NO (7 > 6)'],
                  ['F', '3', 'F-G', '4', 'Yes'],
                  ['G', '0', 'G', '0', 'Yes'],
                  ['H', '2', 'H-I-G', '3', 'Yes'],
                  ['I', '0', 'I-G', '1', 'Yes (0 ≤ 1)'],
                ],
              },
              result: 'NO — h is NOT admissible because h(D) = 8 > h*(D) = 7 and h(E) = 7 > h*(E) = 6.',
            },
            {
              title: 'Summary Comparison Table (Problem 2)',
              methodUsed: 'Algorithm Comparison',
              unitRef: 'unit-3',
              explanation: 'Overview of all seven search executions on Figure 2:',
              table: {
                caption: 'Problem 2 Complete Summary Table (Verified in Python)',
                headers: ['Strategy', 'Path', 'Cost', 'Depth', 'Generated', 'Explored', 'Expanded'],
                rows: [
                  ['(a) DFS (Tree)', 'None (infinite loop S-A-C-A-C-...)', '—', '—', '∞', '∞', '∞'],
                  ['(b) DFS (Graph)', 'S-A-C-B-D-F-E-H-I-G', '26', '9', '23', '17', '9'],
                  ['(c) BFS (Graph)', 'S-B-D-F-G', '16', '4', '21', '19', '8'],
                  ['(d) UCS (Graph)', 'S-B-C-E-F-G', '15', '5', '23', '19', '9'],
                  ['(e) GBFS (Graph)', 'S-B-C-E-H-I-G', '15', '6', '18', '11', '7'],
                  ['(f) A* (Tree)', 'S-B-C-E-F-G', '15', '5', '92', '34', '33'],
                  ['(g) A* (Graph)', 'S-B-C-E-F-G', '15', '5', '21', '13', '8'],
                ],
              },
            },
          ],
          finalAnswer:
            '**NO**, the heuristic is **not admissible** because $h(D) = 8 > h^*(D) = 7$ and $h(E) = 7 > h^*(E) = 6$. (Even though A* happened to find an optimal path here, admissibility is not satisfied so optimality is not guaranteed in general.)',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 3 (L4) — Minimax with Alpha-Beta Pruning (Figure 3)
    // =========================================================================
    {
      id: 'col2526-p3',
      number: '3',
      title: 'Minimax with Alpha-Beta Pruning (Figure 3)',
      topics: ['Adversarial Search', 'Minimax', 'Alpha-Beta Pruning'],
      unitIds: ['unit-4'],
      statement:
        'Apply the Minimax algorithm with Alpha-Beta pruning to the 3-ply game tree in Figure 3 ($\\triangle =$ MAX, $\\nabla =$ MIN; total $1 + 3 + 9 + 27 = 40$ nodes). Annotate the full search process, give the minimax value and optimal move at the root, and state how many nodes are NOT generated thanks to pruning.',
      figures: [
        {
          src: '/figures/exercises/col2526_fig3.png',
          caption: 'Figure 3 (rotated upright): 3-ply MAX-MIN-MAX game tree for Problem 3.',
        },
      ],
      subQuestions: [
        {
          id: 'col2526-p3-sol',
          label: 'Solution',
          prompt: 'Execute Alpha-Beta Search left-to-right, list all cutoffs, and count non-generated nodes.',
          steps: [
            {
              title: 'Setup & Course Pruning Rule',
              methodUsed: 'Alpha-Beta Search (Unit 4, Slide 33)',
              unitRef: 'unit-4',
              formula: '\\text{MAX: } \\alpha \\leftarrow \\max(\\alpha, v),\\;\\text{prune if } \\alpha \\ge \\beta \\qquad | \\qquad \\text{MIN: } \\beta \\leftarrow \\min(\\beta, v),\\;\\text{prune if } \\alpha \\ge \\beta',
              explanation:
                'Label the root `Root` (MAX), its three MIN children `M1, M2, M3`, their nine MAX children `A1..A9`, and the 27 leaves `L1..L27` left-to-right. Per Unit 4 Slides 33 and 49, pruning triggers on the **non-strict** inequality $\\alpha \\ge \\beta$ (equal bounds DO prune).',
            },
            {
              title: 'Left-to-Right Branch-by-Branch Execution',
              methodUsed: 'Depth-First Alpha-Beta Trace',
              unitRef: 'unit-4',
              explanation:
                '- **Branch `M1` (entry $\\alpha=-\\infty, \\beta=+\\infty$)**:\n' +
                '  - `A1` evaluates `L1(-7), L2(0), L3(-3)` $\\implies v(A1) = 0$. `M1` updates $v = 0, \\beta = 0$.\n' +
                '  - `A2` (inherits $\\alpha=-\\infty, \\beta=0$) evaluates `L4(0)` $\\implies v = 0, \\alpha = 0$. Since $\\alpha = 0 \\ge \\beta = 0$, **$\\beta$-cutoff!** Skips **2 leaves**: `L5(-1), L6(-16)`.\n' +
                '  - `A3` (inherits $\\alpha=-\\infty, \\beta=0$) evaluates `L7(-4)` ($\\alpha=-4$), then `L8(19)` ($\\alpha=19$). Since $\\alpha = 19 \\ge \\beta = 0$, **$\\beta$-cutoff!** Skips **1 leaf**: `L9(0)`.\n' +
                '  - `M1` returns $0$. `Root` updates $v = 0, \\alpha = 0$.\n' +
                '- **Branch `M2` (entry $\\alpha=0, \\beta=+\\infty$)**:\n' +
                '  - `A4` evaluates `L10(1), L11(6), L12(9)` $\\implies v(A4) = 9$. `M2` updates $v = 9, \\beta = 9$.\n' +
                '  - `A5` (inherits $\\alpha=0, \\beta=9$) evaluates `L13(-3), L14(-4), L15(-7)` $\\implies v(A5) = -3$. `M2` updates $v = -3, \\beta = -3$.\n' +
                '  - At `M2`, $\\alpha = 0 \\ge \\beta = -3$ $\\implies$ **$\\alpha$-cutoff!** Skips **4 nodes**: internal MAX node `A6` and its 3 leaves `L16(-14), L17(-13), L18(-16)`.\n' +
                '  - `M2` returns $-3$. `Root` keeps $v = 0, \\alpha = 0$.\n' +
                '- **Branch `M3` (entry $\\alpha=0, \\beta=+\\infty$)**:\n' +
                '  - `A7` evaluates `L19(-3), L20(-17), L21(17)` $\\implies v(A7) = 17$. `M3` updates $v = 17, \\beta = 17$.\n' +
                '  - `A8` (inherits $\\alpha=0, \\beta=17$) evaluates `L22(-16), L23(16), L24(11)` $\\implies v(A8) = 16$ (never reaches $\\ge 17$). `M3` updates $v = 16, \\beta = 16$.\n' +
                '  - `A9` (inherits $\\alpha=0, \\beta=16$) evaluates `L25(12), L26(0), L27(8)` $\\implies v(A9) = 12$. `M3` updates $v = 12, \\beta = 12$.\n' +
                '  - `M3` returns $12$. `Root` updates $v = 12, \\alpha = 12$.',
              table: {
                caption: 'Summary of All Alpha-Beta Cutoffs (Problem 3)',
                headers: ['Cutoff Node', 'Type & Condition', 'Pruned Subtree / Nodes', 'Nodes Not Generated'],
                rows: [
                  ['A2 (MAX)', 'β-cut: α = 0 ≥ β = 0', 'L5(-1), L6(-16)', '2 (2 leaves)'],
                  ['A3 (MAX)', 'β-cut: α = 19 ≥ β = 0', 'L9(0)', '1 (1 leaf)'],
                  ['M2 (MIN)', 'α-cut: α = 0 ≥ β = -3', 'A6 and L16(-14), L17(-13), L18(-16)', '4 (1 MAX + 3 leaves)'],
                  ['Total', '3 cutoffs', '1 internal MAX + 6 leaves', '7 nodes (33 / 40 generated)'],
                ],
                highlightLastRow: true,
              },
              diagram: `                         Root [MAX] v=12 (α: -∞ → 0 → 12, β: +∞)
              _____________________|_____________________
             /                     |                     \\
       M1 [MIN] v=0          M2 [MIN] v=-3          M3 [MIN] v=12
      (α=-∞, β:∞→0)         (α=0, β:∞→9→-3)       (α=0, β:∞→17→16→12)
       /    |    \\           /    |    \\            /    |    \\
     A1=0  A2=0  A3=19     A4=9 A5=-3 [A6 X]     A7=17 A8=16 A9=12
    / | \\  / |\\   /|\\      /|\\   /|\\   /|\\        /|\\   /|\\   /|\\
  -7 0 -3 0 X X -4 19 X   1 6 9 -3-4-7 X X X    -3-17 17 -16 16 11 12 0 8
          (-1,-16)   (0)             (-14,-13,-16)
  Legend: X = pruned (not generated) under α ≥ β`,
              result:
                'Root Minimax value = 12 (choose right branch M3). Total nodes NOT generated = 7 (1 internal MAX node + 6 leaf nodes).',
            },
          ],
          finalAnswer:
            'Minimax value at the root $= \\mathbf{12}$ (MAX chooses the **3rd / rightmost branch** $M_3$). Thanks to Alpha-Beta pruning ($\\alpha \\ge \\beta$), **7 nodes are not generated** (**1 internal MAX node** $A_6$ and **6 leaf nodes**: $-1, -16, 0, -14, -13, -16$), leaving $33$ of the $40$ total nodes generated.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 4 (L4) — Minimax with Alpha-Beta Pruning (Figure 4)
    // =========================================================================
    {
      id: 'col2526-p4',
      number: '4',
      title: 'Minimax with Alpha-Beta Pruning (Figure 4)',
      topics: ['Adversarial Search', 'Minimax', 'Alpha-Beta Pruning'],
      unitIds: ['unit-4'],
      statement:
        'Apply the Minimax algorithm with Alpha-Beta pruning to the 3-ply game tree in Figure 4 ($\\triangle =$ MAX, $\\nabla =$ MIN; total $40$ nodes). Annotate the full tree, state the resulting root value and optimal action, and count how many nodes are NOT generated thanks to pruning.',
      figures: [
        {
          src: '/figures/exercises/col2526_fig4.png',
          caption: 'Figure 4 (rotated upright): 3-ply MAX-MIN-MAX game tree for Problem 4.',
        },
      ],
      subQuestions: [
        {
          id: 'col2526-p4-sol',
          label: 'Solution',
          prompt: 'Execute Alpha-Beta Search left-to-right, detail every cutoff, and count non-generated nodes.',
          steps: [
            {
              title: 'Left-to-Right Branch-by-Branch Execution',
              methodUsed: 'Alpha-Beta Search (Unit 4, Slide 33)',
              unitRef: 'unit-4',
              formula: '\\text{Prune whenever } \\alpha \\ge \\beta',
              explanation:
                '- **Branch `M1` (entry $\\alpha=-\\infty, \\beta=+\\infty$)**:\n' +
                '  - `A1` evaluates `3, 6, 8` $\\implies v(A1) = 8$. `M1` updates $v = 8, \\beta = 8$.\n' +
                '  - `A2` (inherits $\\alpha=-\\infty, \\beta=8$) evaluates `7` ($\\alpha=7 < 8$), `7` ($\\alpha=7 < 8$), `15` ($\\alpha=15 \\ge 8$, last child — no siblings left to prune). `M1` keeps $v = 8, \\beta = 8$.\n' +
                '  - `A3` (inherits $\\alpha=-\\infty, \\beta=8$) evaluates `L7(8)` $\\implies v = 8, \\alpha = 8$. Since $\\alpha = 8 \\ge \\beta = 8$, **$\\beta$-cutoff!** Skips **2 leaves**: `L8(-2), L9(15)`.\n' +
                '  - `M1` returns $8$. `Root` updates $v = 8, \\alpha = 8$.\n' +
                '- **Branch `M2` (entry $\\alpha=8, \\beta=+\\infty$)**:\n' +
                '  - `A4` evaluates `5, 2, 1` $\\implies v(A4) = 5$. `M2` updates $v = 5, \\beta = 5$.\n' +
                '  - At `M2`, $\\alpha = 8 \\ge \\beta = 5$ $\\implies$ **$\\alpha$-cutoff!** Skips **8 nodes**: internal MAX node `A5` + leaves `3, 4, 1`, AND internal MAX node `A6` + leaves `-7, 5, 6`.\n' +
                '  - `M2` returns $5$. `Root` keeps $v = 8, \\alpha = 8$.\n' +
                '- **Branch `M3` (entry $\\alpha=8, \\beta=+\\infty$)**:\n' +
                '  - `A7` evaluates `5, -5, 16` $\\implies v(A7) = 16$. `M3` updates $v = 16, \\beta = 16$.\n' +
                '  - `A8` (inherits $\\alpha=8, \\beta=16$) evaluates `L22(-8)`, then `L23(16)` $\\implies v = 16, \\alpha = 16$. Since $\\alpha = 16 \\ge \\beta = 16$, **$\\beta$-cutoff!** Skips **1 leaf**: `L24(8)`.\n' +
                '  - `A9` (inherits $\\alpha=8, \\beta=16$) evaluates `11, 10, 0` $\\implies v(A9) = 11$. `M3` updates $v = 11, \\beta = 11$.\n' +
                '  - `M3` returns $11$. `Root` updates $v = 11, \\alpha = 11$.',
              table: {
                caption: 'Summary of All Alpha-Beta Cutoffs (Problem 4)',
                headers: ['Cutoff Node', 'Type & Condition', 'Pruned Subtree / Nodes', 'Nodes Not Generated'],
                rows: [
                  ['A3 (MAX)', 'β-cut: α = 8 ≥ β = 8', 'L8(-2), L9(15)', '2 (2 leaves)'],
                  ['M2 (MIN)', 'α-cut: α = 8 ≥ β = 5', 'A5 (3, 4, 1) and A6 (-7, 5, 6)', '8 (2 MAX + 6 leaves)'],
                  ['A8 (MAX)', 'β-cut: α = 16 ≥ β = 16', 'L24(8)', '1 (1 leaf)'],
                  ['Total', '3 cutoffs', '2 internal MAX + 9 leaves', '11 nodes (29 / 40 generated)'],
                ],
                highlightLastRow: true,
              },
              diagram: `                         Root [MAX] v=11 (α: -∞ → 8 → 11, β: +∞)
              _____________________|_____________________
             /                     |                     \\
       M1 [MIN] v=8          M2 [MIN] v=5           M3 [MIN] v=11
      (α=-∞, β:∞→8)          (α=8, β:∞→5)         (α=8, β:∞→16→11)
       /    |    \\           /    |    \\            /    |    \\
     A1=8 A2=15 A3=8       A4=5 [A5 X] [A6 X]     A7=16 A8=16 A9=11
    / | \\  / | \\ /|\\       /|\\   /|\\    /|\\        /|\\   /|\\   /|\\
   3  6 8 7  7 15 8 X X   5 2 1 X X X  X X X     5-5 16-8 16 X 11 10 0
                   (-2,15)     (3,4,1)(-7,5,6)              (8)
  Legend: X = pruned (not generated) under α ≥ β`,
              result:
                'Root Minimax value = 11 (choose right branch M3). Total nodes NOT generated = 11 (2 internal MAX nodes + 9 leaf nodes).',
            },
          ],
          finalAnswer:
            'Minimax value at the root $= \\mathbf{11}$ (MAX chooses the **3rd / rightmost branch** $M_3$). Thanks to Alpha-Beta pruning ($\\alpha \\ge \\beta$), **11 nodes are not generated** (**2 internal MAX nodes** $A_5, A_6$ and **9 leaf nodes**: $-2, 15, 3, 4, 1, -7, 5, 6, 8$), leaving $29$ of the $40$ total nodes generated.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 5 (L5) — MDP: Robot on a Slope
    // =========================================================================
    {
      id: 'col2526-p5',
      number: '5',
      title: 'MDP & Value Iteration — Robot on a Slope',
      topics: ['MDP Formulation', 'Value Iteration', 'Bellman Optimality', 'Optimal Policy Verification'],
      unitIds: ['unit-5'],
      statement:
        'A robot works on a slope with four states: bottom ($B$), middle ($M$), high ($H$), and crest/top ($C$, terminal state). Turning its wheels slowly ($S$, energy cost $1 \\implies R(s, S) = -1$) moves it up one level ($B \\to M$, $M \\to H$, $H \\to C$) with probability $0.3$, or slides it back to $B$ with probability $0.7$. Spinning its wheels quickly ($Q$, energy cost $2 \\implies R(s, Q) = -2$) moves it up one level with probability $0.6$, or slides it back to $B$ with probability $0.4$. The robot aims to reach $C$ ($R(C) = 0$) with minimum expected energy consumption, with $\\gamma = 1$.',
      subQuestions: [
        {
          id: 'col2526-p5a',
          label: '(a)',
          prompt: 'Draw the complete MDP diagram specifying states, actions, transition probabilities, and rewards.',
          steps: [
            {
              title: 'Formal MDP Specification & State-Transition Diagram',
              methodUsed: 'MDP Tuple ⟨S ∪ F, A, T, R, γ⟩ (Unit 5)',
              unitRef: 'unit-5',
              formula: '\\text{MDP} = \\langle S \\cup F,\\; A,\\; T,\\; R,\\; \\gamma \\rangle, \\quad S=\\{B,M,H\\},\\; F=\\{C\\},\\; A=\\{S,Q\\},\\; \\gamma=1',
              explanation:
                '- **Non-terminal states**: $S = \\{B, M, H\\}$; **Terminal state**: $F = \\{C\\}$ with fixed utility $U(C) = R(C) = 0$.\n' +
                '- **Actions & Rewards**: $R(s, S) = -1$ and $R(s, Q) = -2$ for all $s \\in \\{B, M, H\\}$ (negative rewards encode energy minimization).\n' +
                '- Note: The original PDF has two minor translation typos ("A" for *Alto* and "M" for *H*), both referring to state $H$ (High).',
              table: {
                caption: 'Complete MDP Transition and Reward Model (Problem 5a)',
                headers: ['State s', 'Action a', 'Reward R(s, a)', 'Next State s′ (Probability)'],
                rows: [
                  ['B', 'S', '-1', 'M (0.3), B (0.7)'],
                  ['B', 'Q', '-2', 'M (0.6), B (0.4)'],
                  ['M', 'S', '-1', 'H (0.3), B (0.7)'],
                  ['M', 'Q', '-2', 'H (0.6), B (0.4)'],
                  ['H', 'S', '-1', 'C (0.3), B (0.7)'],
                  ['H', 'Q', '-2', 'C (0.6), B (0.4)'],
                  ['C (terminal)', '—', 'R(C) = 0', 'Terminal (absorbing)'],
                ],
              },
              diagram: `           S: p=0.3, R=-1          S: p=0.3, R=-1          S: p=0.3, R=-1
           Q: p=0.6, R=-2          Q: p=0.6, R=-2          Q: p=0.6, R=-2
        ┌──────────────────►    ┌──────────────────►    ┌──────────────────►
   ( B )───────────────────( M )───────────────────( H )───────────────────[ C ]
    │ ▲                     │                       │                    (Terminal,
    └─┘  S: 0.7 (R=-1)      │ S: 0.7 (R=-1)         │ S: 0.7 (R=-1)       R(C)=0)
         Q: 0.4 (R=-2)      │ Q: 0.4 (R=-2)         │ Q: 0.4 (R=-2)
                            └──────────► ( B ) ◄────┘`,
              result: 'Complete 4-state MDP specified with R(s,S)=-1, R(s,Q)=-2, R(C)=0, γ=1.',
            },
          ],
          finalAnswer:
            'MDP $\\langle \\{B,M,H\\} \\cup \\{C\\}, \\{S,Q\\}, T, R, \\gamma=1 \\rangle$ with $R(s,S)=-1$, $R(s,Q)=-2$, $R(C)=0$, upward probability $0.3$ (for $S$) / $0.6$ (for $Q$), and slide-to-$B$ probability $0.7$ (for $S$) / $0.4$ (for $Q$).',
        },
        {
          id: 'col2526-p5b',
          label: '(b)',
          prompt:
            'Run Value Iteration for 5 iterations with $\\gamma = 1$ (tie-breaking: $S$ preferred over $Q$). Show all calculations, utilities per iteration, and the resulting policy.',
          steps: [
            {
              title: 'Synchronous Value Iteration (Iterations 1–5)',
              methodUsed: 'Value Iteration (Unit 5, Slide 28)',
              unitRef: 'unit-5',
              formula: 'U_{i+1}(s) = \\max_{a \\in \\{S, Q\\}} \\left[ R(s, a) + \\gamma \\sum_{s\'} T(s, a, s\')\\, U_i(s\') \\right]',
              explanation:
                'Initialize $U_0(B) = U_0(M) = U_0(H) = 0$ and keep terminal $U_i(C) = R(C) = 0$ fixed across all iterations. Every sweep computes $U_{i+1}$ synchronously from $U_i$.',
              calculation:
                '--- Iteration 1 (from U0 = [0, 0, 0, 0]) ---\n' +
                '  B: Q(S) = -1 + 0 = -1.0000 | Q(Q) = -2 + 0 = -2.0000  => U1(B) = -1.0000 (S)\n' +
                '  M: Q(S) = -1 + 0 = -1.0000 | Q(Q) = -2 + 0 = -2.0000  => U1(M) = -1.0000 (S)\n' +
                '  H: Q(S) = -1 + 0 = -1.0000 | Q(Q) = -2 + 0 = -2.0000  => U1(H) = -1.0000 (S)\n' +
                '  δ1 = 1.0000\n\n' +
                '--- Iteration 2 (from U1 = [-1, -1, -1, 0]) ---\n' +
                '  B: Q(S) = -1 + 0.3(-1) + 0.7(-1) = -2.0000 | Q(Q) = -2 + 0.6(-1) + 0.4(-1) = -3.0000 => U2(B) = -2.0000 (S)\n' +
                '  M: Q(S) = -1 + 0.3(-1) + 0.7(-1) = -2.0000 | Q(Q) = -2 + 0.6(-1) + 0.4(-1) = -3.0000 => U2(M) = -2.0000 (S)\n' +
                '  H: Q(S) = -1 + 0.3(0)  + 0.7(-1) = -1.7000 | Q(Q) = -2 + 0.6(0)  + 0.4(-1) = -2.4000 => U2(H) = -1.7000 (S)\n' +
                '  δ2 = 1.0000\n\n' +
                '--- Iteration 3 (from U2 = [-2, -2, -1.7, 0]) ---\n' +
                '  B: Q(S) = -1 + 0.3(-2)   + 0.7(-2) = -3.0000 | Q(Q) = -2 + 0.6(-2)   + 0.4(-2) = -4.0000 => U3(B) = -3.0000 (S)\n' +
                '  M: Q(S) = -1 + 0.3(-1.7) + 0.7(-2) = -2.9100 | Q(Q) = -2 + 0.6(-1.7) + 0.4(-2) = -3.8200 => U3(M) = -2.9100 (S)\n' +
                '  H: Q(S) = -1 + 0.3(0)    + 0.7(-2) = -2.4000 | Q(Q) = -2 + 0.6(0)    + 0.4(-2) = -2.8000 => U3(H) = -2.4000 (S)\n' +
                '  δ3 = 1.0000\n\n' +
                '--- Iteration 4 (from U3 = [-3, -2.91, -2.4, 0]) ---\n' +
                '  B: Q(S) = -1 + 0.3(-2.91) + 0.7(-3) = -3.9730 | Q(Q) = -2 + 0.6(-2.91) + 0.4(-3) = -4.9460 => U4(B) = -3.9730 (S)\n' +
                '  M: Q(S) = -1 + 0.3(-2.40) + 0.7(-3) = -3.8200 | Q(Q) = -2 + 0.6(-2.40) + 0.4(-3) = -4.6400 => U4(M) = -3.8200 (S)\n' +
                '  H: Q(S) = -1 + 0.3(0)     + 0.7(-3) = -3.1000 | Q(Q) = -2 + 0.6(0)     + 0.4(-3) = -3.2000 => U4(H) = -3.1000 (S)\n' +
                '  δ4 = 0.9730\n\n' +
                '--- Iteration 5 (from U4 = [-3.973, -3.82, -3.1, 0]) ---\n' +
                '  B: Q(S) = -1 + 0.3(-3.82) + 0.7(-3.973) = -4.9271 | Q(Q) = -2 + 0.6(-3.82) + 0.4(-3.973) = -5.8812 => U5(B) = -4.9271 (S)\n' +
                '  M: Q(S) = -1 + 0.3(-3.10) + 0.7(-3.973) = -4.7111 | Q(Q) = -2 + 0.6(-3.10) + 0.4(-3.973) = -5.4492 => U5(M) = -4.7111 (S)\n' +
                '  H: Q(S) = -1 + 0.3(0)     + 0.7(-3.973) = -3.7811 | Q(Q) = -2 + 0.6(0)     + 0.4(-3.973) = -3.5892 => U5(H) = -3.5892 (Q!)\n' +
                '  δ5 = 0.9541',
              table: {
                caption: 'Value Iteration Summary Table (Iterations 0–5, γ = 1)',
                headers: ['Iter i', 'U_i(B)', 'U_i(M)', 'U_i(H)', 'U_i(C)', 'δ_i', 'Greedy Policy (B, M, H)'],
                rows: [
                  ['0', '0.0000', '0.0000', '0.0000', '0', '—', '—'],
                  ['1', '-1.0000', '-1.0000', '-1.0000', '0', '1.0000', '(S, S, S)'],
                  ['2', '-2.0000', '-2.0000', '-1.7000', '0', '1.0000', '(S, S, S)'],
                  ['3', '-3.0000', '-2.9100', '-2.4000', '0', '1.0000', '(S, S, S)'],
                  ['4', '-3.9730', '-3.8200', '-3.1000', '0', '0.9730', '(S, S, S)'],
                  ['5', '-4.9271', '-4.7111', '-3.5892', '0', '0.9541', '(S, S, Q)'],
                ],
                highlightLastRow: true,
              },
              result:
                'After 5 iterations: U5 = (B: -4.9271, M: -4.7111, H: -3.5892, C: 0), policy π5 = {B → S, M → S, H → Q}.',
            },
          ],
          finalAnswer:
            'After 5 iterations of Value Iteration: $U_5(B) = -4.9271$, $U_5(M) = -4.7111$, $U_5(H) = -3.5892$, $U_5(C) = 0$, giving the policy $\\pi_5 = \\{B \\to S,\\; M \\to S,\\; H \\to Q\\}$.',
        },
        {
          id: 'col2526-p5c',
          label: '(c)',
          prompt: 'Is the obtained policy the optimal one? Justify your answer.',
          steps: [
            {
              title: 'Non-Convergence & Exact Bellman Optimality Proof',
              methodUsed: 'Exact Bellman Optimality Analysis',
              unitRef: 'unit-5',
              formula: 'U^*(B) = -\\frac{490}{27} \\approx -18.15, \\quad U^*(M) = -\\frac{400}{27} \\approx -14.81, \\quad U^*(H) = -\\frac{250}{27} \\approx -9.26',
              explanation:
                '**NO**, the policy $\\pi_5 = (S, S, Q)$ is **NOT optimal** — for two complementary reasons:\n' +
                '1. **Lack of convergence**: At iteration 5, $\\delta_5 = 0.9541$ is still very large and the policy just changed at state $H$ (from $S$ to $Q$). Value Iteration has barely started propagating the true cost of sliding back to $B$.\n' +
                '2. **Exact optimal policy**: Solving the true Bellman optimality equations (converging to $U^*$) shows that at state $M$ the cost of slipping back to $B$ is large enough that spinning quickly ($Q$) strictly dominates $S$:\n' +
                '   - At $H$: $Q^*(H, Q) = -9.2593 > Q^*(H, S) = -13.7037 \\implies \\pi^*(H) = Q$.\n' +
                '   - At $M$: $Q^*(M, Q) = -14.8148 > Q^*(M, S) = -16.4815 \\implies \\pi^*(M) = \\mathbf{Q}$ (not $S$!).\n' +
                '   - At $B$: $Q^*(B, S) = -18.1481 = Q^*(B, Q) = -18.1481$ (an **exact tie**, because leaving $B$ takes expected energy $1/0.3 = 10/3$ with $S$ and $2/0.6 = 10/3$ with $Q$, and slipping from $B$ back to $B$ loses zero height!). By the tie-break rule ($S$ over $Q$), $\\pi^*(B) = S$.\n' +
                '3. **Performance gap**: Evaluating $\\pi_5 = (S, S, Q)$ exactly gives $U^{\\pi_5}(B) = -\\frac{740}{27} \\approx -27.41$, wasting over $9.26$ extra units of expected energy compared to $\\pi^* = (S, Q, Q)$ ($-18.15$).',
              table: {
                caption: 'Exact Policy Comparison (Problem 5c — Verified in Python)',
                headers: ['Policy (B, M, H)', 'U^π(B)', 'U^π(M)', 'U^π(H)', 'Status'],
                rows: [
                  ['(S, S, S)', '-51.4815', '-48.1481', '-37.0370', 'Suboptimal (worst)'],
                  ['(S, S, Q) [from VI iter 5]', '-27.4074', '-24.0741', '-12.9630', 'Suboptimal'],
                  ['(S, Q, Q) [tie-break winner]', '-18.1481', '-14.8148', '-9.2593', 'OPTIMAL (π*)'],
                  ['(Q, Q, Q)', '-18.1481', '-14.8148', '-9.2593', 'OPTIMAL (tied at B)'],
                ],
                highlightLastRow: false,
              },
              result:
                'NO — π5 = (S, S, Q) is suboptimal (U(B) = -27.41 vs. optimal U*(B) = -18.15). True optimal policy is π* = (S, Q, Q) (or (Q, Q, Q)).',
            },
          ],
          finalAnswer:
            '**NO.** After 5 iterations Value Iteration has not converged ($\\delta_5 = 0.9541$), and the resulting policy $\\pi_5 = (S, S, Q)$ is strictly suboptimal ($U^{\\pi_5}(B) \\approx -27.41$). The true optimal policy is $\\pi^* = \\{B \\to S,\\; M \\to Q,\\; H \\to Q\\}$ (tied with $Q$ at $B$), achieving $U^*(B) = -\\frac{490}{27} \\approx -18.15$.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 6 (L5) — MDP: Delivery Person in City (VI + PI)
    // =========================================================================
    {
      id: 'col2526-p6',
      number: '6',
      title: 'MDP: Value Iteration & Policy Iteration — City Delivery Person',
      topics: ['MDP Formulation', 'Value Iteration', 'Policy Iteration', 'Policy Evaluation', 'Optimality Proof'],
      unitIds: ['unit-5'],
      statement:
        'A delivery person moves across four city zones: Main Office ($O$), Residential Area ($R$), Commercial Area ($C$), and Delivery Zone ($D$, terminal). Available actions: from $O$: `East` ($0.8 \\to R, 0.2 \\to C$), `South` ($0.9 \\to C, 0.1 \\to R$); from $R$: `South` ($0.9 \\to D, 0.1 \\to O$), `West` ($0.3 \\to R, 0.7 \\to C$); from $C$: `East` ($1.0 \\to D$). Every movement gives reward $-1$, reaching $D$ gives final reward $R(D) = 0$, and $\\gamma = 1$. Tie-breaking prefers `South` over `East` or `West`.',
      subQuestions: [
        {
          id: 'col2526-p6a',
          label: '(a)',
          prompt: 'Draw the complete MDP diagram specifying all states, actions, probabilities, and rewards.',
          steps: [
            {
              title: 'MDP Diagram & Transition Table',
              methodUsed: 'MDP Specification (Unit 5)',
              unitRef: 'unit-5',
              formula: '\\text{MDP} = \\langle \\{O, R, C\\} \\cup \\{D\\},\\; A,\\; T,\\; R(s,a)=-1,\\; R(D)=0,\\; \\gamma=1 \\rangle',
              explanation:
                'Non-terminal states are $S = \\{O, R, C\\}$ and terminal state is $F = \\{D\\}$ ($U(D) = R(D) = 0$). All transitions from non-terminal states incur step reward $R(s, a) = -1$.',
              table: {
                caption: 'Complete MDP Transition Model (Problem 6a)',
                headers: ['State s', 'Action a', 'Reward R(s,a)', 'Transitions P(s′ | s, a)'],
                rows: [
                  ['O', 'East', '-1', 'R (0.8), C (0.2)'],
                  ['O', 'South', '-1', 'C (0.9), R (0.1)'],
                  ['R', 'South', '-1', 'D (0.9), O (0.1)'],
                  ['R', 'West', '-1', 'R (0.3), C (0.7)'],
                  ['C', 'East', '-1', 'D (1.0)'],
                  ['D (terminal)', '—', 'R(D) = 0', 'Terminal state'],
                ],
              },
              diagram: `             East (0.8, R=-1)
        ┌──────────────────────────►  ( R ) ◄─┐ West (0.3, R=-1)
        │  ◄── South (0.1, R=-1) ───  │ │ └───┘
      ( O )  South (0.1) ─► R         │ │ South (0.9, R=-1)
        │  \\ East (0.2) ─► C          │ │
        │   \\                         │ ▼
        │ South (0.9, R=-1)  West(0.7)│
        ▼                   ┌─────────┘
      ( C ) ◄───────────────┘
        │
        └───────── East (1.0, R=-1) ──► [ D ] (Terminal, R(D)=0)`,
              result: 'Complete 4-zone city MDP specified.',
            },
          ],
          finalAnswer:
            'MDP with $S=\\{O,R,C\\}$, $F=\\{D\\}$, $R(s,a)=-1$, $R(D)=0$, $\\gamma=1$, and transitions as shown in the table and diagram above.',
        },
        {
          id: 'col2526-p6b',
          label: '(b)',
          prompt: 'Run Value Iteration (maximum 3 full iterations, $\\gamma = 1$, tie-breaking: `South` preferred).',
          steps: [
            {
              title: 'Synchronous Value Iteration (Iterations 1–3)',
              methodUsed: 'Value Iteration (Unit 5, Slide 28)',
              unitRef: 'unit-5',
              formula: 'U_{i+1}(s) = \\max_{a} \\left[ -1 + \\sum_{s\'} T(s,a,s\')\\, U_i(s\') \\right]',
              explanation:
                'Initialize $U_0(O)=U_0(R)=U_0(C)=0$ and fixed $U_i(D)=0$. Notice ties in Iteration 1 (all actions give $-1$) and at state $O$ in Iteration 2 (both `South` and `East` give $-2$) are broken in favour of `South`.',
              calculation:
                '--- Iteration 1 (from U0 = [0, 0, 0, 0]) ---\n' +
                '  O: Q(South) = -1, Q(East) = -1   => U1(O) = -1.00 (South, tie-break)\n' +
                '  R: Q(South) = -1, Q(West) = -1   => U1(R) = -1.00 (South, tie-break)\n' +
                '  C: Q(East)  = -1                 => U1(C) = -1.00 (East)\n' +
                '  δ1 = 1.00\n\n' +
                '--- Iteration 2 (from U1 = [-1, -1, -1, 0]) ---\n' +
                '  O: Q(South) = -1 + 0.9(-1) + 0.1(-1) = -2.00\n' +
                '     Q(East)  = -1 + 0.8(-1) + 0.2(-1) = -2.00  => U2(O) = -2.00 (South, tie-break)\n' +
                '  R: Q(South) = -1 + 0.9(0)  + 0.1(-1) = -1.10\n' +
                '     Q(West)  = -1 + 0.3(-1) + 0.7(-1) = -2.00  => U2(R) = -1.10 (South)\n' +
                '  C: Q(East)  = -1 + 1.0(0)            = -1.00  => U2(C) = -1.00 (East)\n' +
                '  δ2 = 1.00\n\n' +
                '--- Iteration 3 (from U2 = [-2.00, -1.10, -1.00, 0]) ---\n' +
                '  O: Q(South) = -1 + 0.9(-1.00) + 0.1(-1.10) = -2.01\n' +
                '     Q(East)  = -1 + 0.8(-1.10) + 0.2(-1.00) = -2.08  => U3(O) = -2.01 (South)\n' +
                '  R: Q(South) = -1 + 0.9(0)     + 0.1(-2.00) = -1.20\n' +
                '     Q(West)  = -1 + 0.3(-1.10) + 0.7(-1.00) = -2.03  => U3(R) = -1.20 (South)\n' +
                '  C: Q(East)  = -1 + 1.0(0)                  = -1.00  => U3(C) = -1.00 (East)\n' +
                '  δ3 = max(|-2.01 - (-2.00)|, |-1.20 - (-1.10)|, 0) = 0.10',
              table: {
                caption: 'Value Iteration Trace (Iterations 0–3, Problem 6b)',
                headers: ['Iter i', 'U_i(O)', 'U_i(R)', 'U_i(C)', 'U_i(D)', 'δ_i', 'Policy (O, R, C)'],
                rows: [
                  ['0', '0.00', '0.00', '0.00', '0', '—', '—'],
                  ['1', '-1.00', '-1.00', '-1.00', '0', '1.00', '(South, South, East)'],
                  ['2', '-2.00', '-1.10', '-1.00', '0', '1.00', '(South, South, East)'],
                  ['3', '-2.01', '-1.20', '-1.00', '0', '0.10', '(South, South, East)'],
                ],
                highlightLastRow: true,
              },
              result:
                'After 3 iterations: U3 = (O: -2.01, R: -1.20, C: -1.00, D: 0), policy π_VI = {O → South, R → South, C → East}.',
            },
          ],
          finalAnswer:
            '$U_3(O) = -2.01$, $U_3(R) = -1.20$, $U_3(C) = -1.00$, $U_3(D) = 0$; extracted policy: $\\pi_{\\text{VI}} = \\{O \\to \\text{South},\\; R \\to \\text{South},\\; C \\to \\text{East}\\}$.',
        },
        {
          id: 'col2526-p6c',
          label: '(c)',
          prompt: 'Can you guarantee that the resulting policy is optimal? Justify your answer.',
          steps: [
            {
              title: 'Optimality Guarantee Analysis for Truncated Value Iteration',
              methodUsed: 'Value Iteration Convergence Criterion',
              unitRef: 'unit-5',
              explanation:
                '**NO**, we **cannot guarantee optimality from Value Iteration alone** after 3 iterations because the utility estimates have **not yet converged**: $\\delta_3 = 0.10 > 0$ ($U_3(O) = -2.01 \\ne -2.00$ and $U_3(R) = -1.20 \\ne -1.10$). Stopping Value Iteration at an arbitrary iteration cap before convergence does not guarantee that the greedy policy extracted from $U_3$ equals $\\pi^*$ (just as we saw in Problem 5, where iteration 5 was suboptimal).',
              result: 'Cannot be guaranteed from 3 VI iterations alone because δ3 = 0.10 > 0 (not converged).',
            },
          ],
          finalAnswer:
            '**NO.** Value Iteration has not converged after 3 iterations ($\\delta_3 = 0.10 > 0$), so stopping early does not provide a theoretical guarantee that $\\pi_{\\text{VI}}$ is optimal (even if it happens to coincide with $\\pi^*$ once solved exactly).',
        },
        {
          id: 'col2526-p6d',
          label: '(d)',
          prompt:
            'Take the policy obtained in (b) as the initial policy and run Policy Iteration (max 3 outer iterations, Policy Evaluation also limited to 3 iterations).',
          steps: [
            {
              title: 'Policy Iteration — Outer Iteration 1',
              methodUsed: 'Policy Iteration (Unit 5, Slides 33–36)',
              unitRef: 'unit-5',
              formula: 'U\'(s) \\leftarrow R(s, \\pi(s)) + \\gamma \\sum_{s\'} T(s, \\pi(s), s\') U(s\'), \\qquad \\pi\'(s) = \\arg\\max_a \\left[ R(s,a) + \\gamma \\sum_{s\'} T(s,a,s\') U(s\') \\right]',
              explanation:
                'Initialize $\\pi^{(0)} = \\{O \\to \\text{South},\\; R \\to \\text{South},\\; C \\to \\text{East}\\}$. Following Unit 5 Slide 33, `PolicyEvaluation` initializes $U^{(0)} = (0, 0, 0, 0)$ and runs 3 synchronous sweeps under the fixed policy $\\pi^{(0)}$, then `PolicyImprovement` computes the greedy policy $\\pi^{(1)}$.',
              calculation:
                '=== Policy Evaluation for π^(0) = (South, South, East) (3 iterations) ===\n' +
                '  PE Iter 1: U(O) = -1, U(R) = -1, U(C) = -1                     (δ = 1.00)\n' +
                '  PE Iter 2: U(O) = -1 + 0.9(-1) + 0.1(-1) = -2.00\n' +
                '             U(R) = -1 + 0.9(0)  + 0.1(-1) = -1.10\n' +
                '             U(C) = -1 + 1.0(0)            = -1.00             (δ = 1.00)\n' +
                '  PE Iter 3: U(O) = -1 + 0.9(-1.00) + 0.1(-1.10) = -2.01\n' +
                '             U(R) = -1 + 0.9(0)     + 0.1(-2.00) = -1.20\n' +
                '             U(C) = -1 + 1.0(0)                  = -1.00       (δ = 0.10)\n\n' +
                '=== Policy Improvement using U = (-2.01, -1.20, -1.00, 0) ===\n' +
                '  O: Q(South) = -1 + 0.9(-1.00) + 0.1(-1.20) = -2.020\n' +
                '     Q(East)  = -1 + 0.8(-1.20) + 0.2(-1.00) = -2.160  => π^(1)(O) = South\n' +
                '  R: Q(South) = -1 + 0.9(0)     + 0.1(-2.01) = -1.201\n' +
                '     Q(West)  = -1 + 0.3(-1.20) + 0.7(-1.00) = -2.060  => π^(1)(R) = South\n' +
                '  C: Q(East)  = -1 + 1.0(0)                  = -1.000  => π^(1)(C) = East\n\n' +
                'Since π^(1) = π^(0), Policy Iteration TERMINATES after 1 outer iteration!',
              result:
                'π^(1) = π^(0) = {O → South, R → South, C → East}; Policy Iteration stops in outer iteration 1.',
            },
          ],
          finalAnswer:
            'After 3 Policy Evaluation sweeps ($U = (-2.01, -1.20, -1.00, 0)$) and 1 Policy Improvement step, $\\pi^{(1)} = \\{O \\to \\text{South},\\; R \\to \\text{South},\\; C \\to \\text{East}\\} = \\pi^{(0)}$, so Policy Iteration terminates immediately in outer iteration 1.',
        },
        {
          id: 'col2526-p6e',
          label: '(e)',
          prompt: 'What is the resulting policy? Can you guarantee it is optimal? Justify appropriately.',
          steps: [
            {
              title: 'Truncated PE Caveat vs. Exact Linear System Proof',
              methodUsed: 'Exact Bellman Linear System & Policy Improvement Theorem',
              unitRef: 'unit-5',
              formula: 'U^{\\pi}(C) = -1, \\qquad U^{\\pi}(R) = -\\frac{119}{99} \\approx -1.2020, \\qquad U^{\\pi}(O) = -\\frac{200}{99} \\approx -2.0202',
              explanation:
                '- **Strict algorithmic caveat**: Because Policy Evaluation in part (d) was capped at 3 iterations ($\\delta = 0.10 > 0$, not exact $U^\\pi$), stopping with $\\pi^{(1)} = \\pi^{(0)}$ under *approximate* evaluation does not automatically guarantee optimality in general.\n' +
                '- **Exact certification (solving the 3 linear Bellman equations)**: For this 3-state MDP we can solve $U^\\pi$ exactly in two lines:\n' +
                '  1. $U^\\pi(C) = -1$.\n' +
                '  2. $U^\\pi(O) = -1 + 0.9(-1) + 0.1\\,U^\\pi(R) = -1.9 + 0.1\\,U^\\pi(R)$.\n' +
                '  3. $U^\\pi(R) = -1 + 0.1\\,U^\\pi(O) = -1 + 0.1(-1.9 + 0.1\\,U^\\pi(R)) = -1.19 + 0.01\\,U^\\pi(R) \\implies 0.99\\,U^\\pi(R) = -1.19 \\implies U^\\pi(R) = -\\frac{119}{99} \\approx -1.2020$, and $U^\\pi(O) = -\\frac{200}{99} \\approx -2.0202$.\n' +
                '- **Exact Policy Improvement check**:\n' +
                '  - At $O$: $Q^\\pi(O, \\text{South}) = -2.0202 > Q^\\pi(O, \\text{East}) = -1 + 0.8(-1.2020) + 0.2(-1) = -2.1616 \\implies \\text{South}$.\n' +
                '  - At $R$: $Q^\\pi(R, \\text{South}) = -1.2020 > Q^\\pi(R, \\text{West}) = -1 + 0.3(-1.2020) + 0.7(-1) = -2.0606 \\implies \\text{South}$.\n' +
                '  - At $C$: only `East` ($-1.0000$).\n' +
                'Since exact $U^\\pi$ satisfies the Bellman optimality equation at every state, $\\pi = \\{O \\to \\text{South},\\; R \\to \\text{South},\\; C \\to \\text{East}\\}$ IS guaranteed to be the **unique optimal policy $\\pi^*$**!',
              table: {
                caption: 'Exact Evaluation of All 4 Deterministic Policies (Problem 6e)',
                headers: ['Policy (O, R, C)', 'U^π(O)', 'U^π(R)', 'U^π(C)', 'Status'],
                rows: [
                  ['(South, South, East)', '-2.0202', '-1.2020', '-1.0000', 'UNIQUE OPTIMAL (π*)'],
                  ['(South, West, East)', '-2.1429', '-2.4286', '-1.0000', 'Suboptimal'],
                  ['(East, South, East)', '-2.1739', '-1.2174', '-1.0000', 'Suboptimal'],
                  ['(East, West, East)', '-3.1429', '-2.4286', '-1.0000', 'Suboptimal'],
                ],
                highlightLastRow: false,
              },
              result:
                'Resulting policy {O → South, R → South, C → East} is verified optimal via exact Bellman equations (though truncated 3-iter PE alone would not formally certify it).',
            },
          ],
          finalAnswer:
            'Resulting policy: $\\pi = \\{O \\to \\text{South},\\; R \\to \\text{South},\\; C \\to \\text{East}\\}$. Truncated 3-iteration PE alone does not formally certify optimality, **but** solving the 3 exact linear Bellman equations gives $U^\\pi = (-\\frac{200}{99}, -\\frac{119}{99}, -1)$ which satisfies Bellman optimality strictly at every state — **proving that $\\pi$ is indeed the unique optimal policy $\\pi^*$**.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 7 (L6–L8) — CO / GA: Logistics Parcel Delivery
    // =========================================================================
    {
      id: 'col2526-p7',
      number: '7',
      title: 'Combinatorial Optimization & GA — Logistics Parcel Delivery',
      topics: ['Combinatorial Optimization', 'Representation', 'Penalty Fitness', 'Crossover', 'Mutation'],
      unitIds: ['unit-6', 'unit-8'],
      statement:
        'A logistics company must assign $9$ parcels ($P_1,\\dots,P_9$) to $3$ delivery drivers ($R_1, R_2, R_3$), each driving a van of maximum capacity $12\\text{ kg}$. Parcel weights are $w = (5, 3, 4, 2, 6, 3, 4, 2, 5)\\text{ kg}$ (total $34\\text{ kg}$ vs. $36\\text{ kg}$ total capacity), and delivery times $t(R_i, P_j)$ (in minutes) are given below. Minimize total delivery time while respecting van capacities. Random sequence provided: `0.72, 0.98, 0.68, 0.02, 0.78, 0.89, 0.74, 0.13, 0.04, 0.95, ...`.',
      dataTables: [
        {
          caption: 'Parcel Weights (kg) and Delivery Times (minutes) per Driver',
          headers: ['Driver / Data', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7', 'P8', 'P9'],
          rows: [
            ['Weight w_j (kg)', '5', '3', '4', '2', '6', '3', '4', '2', '5'],
            ['R1 time (min)', '15', '10', '20', '12', '18', '14', '16', '11', '19'],
            ['R2 time (min)', '12', '15', '18', '10', '20', '15', '14', '13', '17'],
            ['R3 time (min)', '18', '12', '15', '14', '16', '18', '12', '15', '20'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'col2526-p7a',
          label: '(a)',
          prompt: 'Define the chosen representation in full detail and provide two individuals.',
          steps: [
            {
              title: 'Integer Vector Representation & Two Concrete Individuals',
              methodUsed: 'CO Representation Design (Unit 6)',
              unitRef: 'unit-6',
              formula: 'c = (c_1, c_2, \\dots, c_9) \\in \\{1, 2, 3\\}^9, \\qquad |C| = 3^9 = 19{,}683',
              explanation:
                '- **Encoding**: Fixed-length integer vector $c$ of length $9$, where gene $c_j \\in \\{1, 2, 3\\}$ indicates the delivery driver ($R_1, R_2, R_3$) assigned to parcel $P_j$.\n' +
                '- **Built-in vs. relaxed constraints**: Every vector automatically assigns each parcel to *exactly one* driver. Van capacity constraints ($\\sum_{j: c_j = r} w_j \\le 12$) are *not* hard-coded into the encoding (as suggested by the problem note), so infeasible candidates may exist and are guided toward feasibility by the penalty term in the evaluation function.\n' +
                '- **Two individuals**:\n' +
                '  - $I_1 = (1, 1, 1, 2, 2, 3, 2, 3, 3)$: loads $R_1 = 5+3+4 = 12$, $R_2 = 2+6+4 = 12$, $R_3 = 3+2+5 = 10$ (**valid**).\n' +
                '  - $I_2 = (2, 3, 2, 1, 1, 1, 3, 2, 3)$: loads $R_1 = 2+6+3 = 11$, $R_2 = 5+4+2 = 11$, $R_3 = 3+4+5 = 12$ (**valid**).',
              result:
                'Integer encoding c ∈ {1,2,3}^9 (|C| = 19,683; 582 valid assignments); I1 = (1,1,1,2,2,3,2,3,3) and I2 = (2,3,2,1,1,1,3,2,3).',
            },
          ],
          finalAnswer:
            'Integer vector $c \\in \\{1,2,3\\}^9$ where $c_j$ is the driver assigned to $P_j$ ($|C| = 19{,}683$). Two individuals: $I_1 = (1,1,1,2,2,3,2,3,3)$ and $I_2 = (2,3,2,1,1,1,3,2,3)$.',
        },
        {
          id: 'col2526-p7b',
          label: '(b)',
          prompt: 'Define the evaluation function conceptually and formalize it in mathematical form and Python/pseudocode.',
          steps: [
            {
              title: 'Penalized Minimization Objective Function',
              methodUsed: 'Constraint Handling via Penalization (Units 6 & 8)',
              unitRef: 'unit-6',
              formula: 'f(c) = \\underbrace{\\sum_{j=1}^{9} t(c_j, j)}_{\\text{total delivery time}} + M \\cdot \\underbrace{\\sum_{r=1}^{3} \\max\\!\\left(0,\\; \\sum_{j: c_j = r} w_j - 12\\right)}_{\\text{total excess kg}}, \\quad M = 100',
              explanation:
                '- **Core idea**: Minimize total delivery time plus a **gradual linear penalty** proportional to the total weight exceeding the $12\\text{ kg}$ van limit across all three vans.\n' +
                '- **Why $M = 100$?** The worst possible valid delivery time is bounded above by $\\sum_{j=1}^9 \\max_r t(r, j) = 156\\text{ min}$ (and minimum unconstrained time is $117\\text{ min}$). Setting $M = 100$ per excess kg guarantees that *every* feasible solution ($f \\le 156$) strictly outperforms *every* infeasible solution ($f \\ge 117 + 100 = 217$), while still giving a smooth gradient toward smaller capacity violations (avoiding a flat penalty plateau).',
              diagram: `def evaluate(c, weights, times, capacity=12, M=100):
    total_time = 0
    loads = {1: 0, 2: 0, 3: 0}
    for j in range(9):
        driver = c[j]
        total_time += times[driver][j]
        loads[driver] += weights[j]
    excess = sum(max(0, loads[r] - capacity) for r in (1, 2, 3))
    return total_time + M * excess   # Minimize f(c); valid iff excess == 0`,
              result:
                'Minimize f(c) = TotalTime(c) + 100 · ExcessWeight(c). (By exhaustive Python verification, the global optimum is f* = 121 min at (2,1,3,2,3,1,1,1,2) with loads 12, 12, 10 kg.)',
            },
          ],
          finalAnswer:
            'Minimize $f(c) = \\sum_{j=1}^9 t(c_j, j) + 100 \\sum_{r=1}^3 \\max(0, L_r(c) - 12)$, where $L_r(c)$ is the total weight on van $R_r$. Every valid solution has $f(c) \\le 156 < 217 \\le f(c_{\\text{invalid}})$.',
        },
        {
          id: 'col2526-p7c',
          label: '(c)',
          prompt:
            '(i) Apply a non-trivial crossover operator, (ii) apply a mutation operator, and (iii) evaluate the fitness and validity of all generated descendants using the provided random numbers.',
          steps: [
            {
              title: '(i) Non-Trivial One-Point Crossover (using r₁ = 0.72)',
              methodUsed: 'One-Point Crossover (Unit 8, Slide 36)',
              unitRef: 'unit-8',
              explanation:
                'For length $L = 9$, there are $L - 1 = 8$ non-trivial cut points $k \\in \\{1, \\dots, 8\\}$. Using the first random number $r_1 = 0.72$:\n' +
                '$$k = \\lfloor 0.72 \\times 8 \\rfloor + 1 = \\lfloor 5.76 \\rfloor + 1 = 6$$\n' +
                'Exchange the tails after position $6$ (positions $7, 8, 9$) between $I_1$ and $I_2$:\n' +
                '- $I_1 = (1, 1, 1, 2, 2, 3 \\mid 2, 3, 3)$ and $I_2 = (2, 3, 2, 1, 1, 1 \\mid 3, 2, 3)$.\n' +
                '- $C_1 = (1, 1, 1, 2, 2, 3 \\mid 3, 2, 3)$\n' +
                '- $C_2 = (2, 3, 2, 1, 1, 1 \\mid 2, 3, 3)$',
              result: 'C1 = (1,1,1,2,2,3,3,2,3) and C2 = (2,3,2,1,1,1,2,3,3).',
            },
            {
              title: '(ii) Per-Gene Random-Reset Mutation (using r₂..r₁₀ with p_m = 0.10)',
              methodUsed: 'Random-Reset Mutation (Unit 8, Slide 44)',
              unitRef: 'unit-8',
              explanation:
                'Apply per-gene random-reset mutation with rate $p_m = 0.10$ (close to $1/L = 1/9 \\approx 0.111$): for each gene $j = 1,\\dots,9$, draw $r_{j+1}$ from the remaining sequence `[0.98, 0.68, 0.02, 0.78, 0.89, 0.74, 0.13, 0.04, 0.95]`. If $r < 0.10$, reassign parcel $P_j$ to a different driver ($\\{1,2,3\\} \\setminus \\{c_j\\}$):\n' +
                '- Only **gene 3 ($P_3$, $r_4 = 0.02 < 0.10$)** and **gene 8 ($P_8$, $r_9 = 0.04 < 0.10$)** trigger mutation!\n' +
                '- Applying to $C_1 = (1, 1, \\mathbf{1}, 2, 2, 3, 3, \\mathbf{2}, 3)$: reassign $P_3: 1 \\to 2$ and $P_8: 2 \\to 1$ $\\implies M_1 = (1, 1, 2, 2, 2, 3, 3, 1, 3)$.\n' +
                '- Applying to $C_2 = (2, 3, \\mathbf{2}, 1, 1, 1, 2, \\mathbf{3}, 3)$: reassign $P_3: 2 \\to 3$ and $P_8: 3 \\to 1$ $\\implies M_2 = (2, 3, 3, 1, 1, 1, 2, 1, 3)$.',
              result: 'Genes P3 and P8 mutate (r = 0.02, 0.04 < 0.10), giving M1 = (1,1,2,2,2,3,3,1,3) and M2 = (2,3,3,1,1,1,2,1,3).',
            },
            {
              title: '(iii) Fitness & Validity Evaluation of Parents and Descendants',
              methodUsed: 'Exact Fitness Verification',
              unitRef: 'unit-8',
              explanation:
                'Evaluating parents ($I_1, I_2$), crossover offspring ($C_1, C_2$), and mutated descendants ($M_1, M_2$) illustrates how non-closed crossover can produce an infeasible child ($C_2$, penalized to $235$) alongside an improved valid child ($C_1$, $138 < 142$), and how mutation further improves $C_1$ into valid $M_1$ ($134\\text{ min}$):',
              table: {
                caption: 'Complete Evaluation of Parents, Crossover Offspring, and Mutants (Problem 7c)',
                headers: ['Individual', 'Chromosome (P1..P9)', 'Loads (R1, R2, R3)', 'Excess (kg)', 'Time (min)', 'Fitness f(c)', 'Valid?'],
                rows: [
                  ['Parent I1', '(1,1,1,2,2,3,2,3,3)', '(12, 12, 10)', '0', '142', '142', 'Yes'],
                  ['Parent I2', '(2,3,2,1,1,1,3,2,3)', '(11, 11, 12)', '0', '131', '131', 'Yes'],
                  ['Child C1 (CX)', '(1,1,1,2,2,3,3,2,3)', '(12, 10, 12)', '0', '138', '138', 'Yes'],
                  ['Child C2 (CX)', '(2,3,2,1,1,1,2,3,3)', '(11, 13, 10)', '1 (R2)', '135', '235', 'No'],
                  ['Mutant M1', '(1,1,2,2,2,3,3,1,3)', '(10, 12, 12)', '0', '134', '134', 'Yes'],
                  ['Mutant M2', '(2,3,3,1,1,1,2,1,3)', '(13, 9, 12)', '1 (R1)', '128', '228', 'No'],
                ],
                highlightLastRow: false,
              },
              calculation:
                'Time check:\n' +
                '  I1: 15+10+20+10+20+18+14+15+20 = 142 | I2: 12+12+18+12+18+14+12+13+20 = 131\n' +
                '  C1: 15+10+20+10+20+18+12+13+20 = 138 | C2: 12+12+18+12+18+14+14+15+20 = 135 (+100 = 235)\n' +
                '  M1: 15+10+18+10+20+18+12+11+20 = 134 | M2: 12+12+15+12+18+14+14+11+20 = 128 (+100 = 228)',
              result:
                'Valid descendants: C1 (f=138) and M1 (f=134); invalid penalized descendants: C2 (f=235) and M2 (f=228).',
            },
          ],
          finalAnswer:
            '1-point crossover at $k=6$ ($r_1=0.72$) produces **valid** $C_1$ ($f = 138$) and **invalid** $C_2$ ($R_2 = 13\\text{ kg}$, $f = 235$). Per-gene mutation ($p_m = 0.10$, mutating $P_3, P_8$ from $r_4=0.02, r_9=0.04$) produces **valid** $M_1$ ($f = 134$, improved) and **invalid** $M_2$ ($R_1 = 13\\text{ kg}$, $f = 228$).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 8 (L6–L8) — CO / GA: Employee Shift Assignment
    // =========================================================================
    {
      id: 'col2526-p8',
      number: '8',
      title: 'Combinatorial Optimization & GA — Employee Shift Assignment',
      topics: ['Built-in Constraint Representation', 'Permutation Encoding', 'PMX Crossover', 'Swap Mutation'],
      unitIds: ['unit-6', 'unit-7', 'unit-8'],
      statement:
        'A company must assign $n$ work shifts to $m$ employees so each shift goes to exactly one employee and employee $i$ receives at most $c[i]$ shifts, with $n = \\sum_{i=1}^m c[i]$. Given preference costs $p[i, j]$ (lower = stronger preference), minimize total preference cost while respecting capacities. Instance: $n = 7$ shifts ($h_1,\\dots,h_7$), $m = 3$ employees ($t_1, t_2, t_3$) with capacities $c = (2, 2, 3)$.',
      dataTables: [
        {
          caption: 'Employee Shift Preference Cost Matrix p[i, j] (Lower is Better)',
          headers: ['Employee (Cap)', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7'],
          rows: [
            ['t1 (cap 2)', '2', '3', '1', '2', '3', '2', '1'],
            ['t2 (cap 2)', '3', '2', '2', '1', '2', '3', '5'],
            ['t3 (cap 3)', '1', '1', '3', '3', '1', '1', '2'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'col2526-p8a',
          label: '(a)',
          prompt: 'Propose an appropriate representation of the problem.',
          steps: [
            {
              title: 'Slot-Permutation Representation (Built-In Constraints)',
              methodUsed: 'Constrained Representation Design (Unit 6, Slide 18)',
              unitRef: 'unit-6',
              formula: '\\pi = (s_1, s_2, \\dots, s_n) \\in S_n, \\quad |C| = n! = 7! = 5{,}040',
              explanation:
                'Since $n = \\sum_{i=1}^m c[i]$, every valid assignment gives employee $i$ **exact** count $c[i]$ shifts. We represent a candidate solution as a **permutation $\\pi$ of the $n$ shifts** $\\{1,\\dots,n\\}$ partitioned into consecutive blocks of lengths $c[1], c[2], \\dots, c[m]$:\n' +
                '- For $n=7, c=(2,2,3)$: positions $1,2 \\to t_1$; positions $3,4 \\to t_2$; positions $5,6,7 \\to t_3$.\n' +
                '- **Major advantage**: **100% of permutations are feasible** — both constraints (each shift assigned once, exact employee capacities) are built directly into the representation! No penalty function is required, and standard closed permutation operators (PMX, 2PCX, Swap) from Unit 8 apply directly.\n' +
                '- **Redundancy note**: Order within an employee\'s block is irrelevant, so each of the $\\frac{7!}{2!\\,2!\\,3!} = 210$ distinct assignments has $2!\\,2!\\,3! = 24$ equivalent permutations (analogous to TSP cyclic/reversal redundancy in Unit 6 Slide 34). *(Alternative: integer vector $x \\in \\{1..m\\}^n$ with capacity penalty, $|C| = 3^7 = 2{,}187$, which allows infeasible candidates.)*',
              result:
                'Permutation of shifts (s1..s7) partitioned [2 | 2 | 3] for (t1, t2, t3): every candidate is feasible.',
            },
          ],
          finalAnswer:
            'Permutation $\\pi = (s_1, \\dots, s_n)$ of the $n$ shifts partitioned into contiguous blocks of size $c[i]$ (for this instance: positions $1\\text{–}2 \\to t_1$, $3\\text{–}4 \\to t_2$, $5\\text{–}7 \\to t_3$). Every permutation satisfies all capacity constraints automatically.',
        },
        {
          id: 'col2526-p8b',
          label: '(b)',
          prompt: 'Define a fitness function quantifying solution quality.',
          steps: [
            {
              title: 'Exact Minimization Fitness Function',
              methodUsed: 'Objective Formulation (Unit 6)',
              unitRef: 'unit-6',
              formula: 'f(\\pi) = \\sum_{k=1}^{n} p\\big(\\text{emp}(k),\\; \\pi_k\\big) \\quad \\text{(minimize)}',
              explanation:
                'Because every permutation is feasible, the evaluation function is simply the total accumulated preference cost, where $\\text{emp}(k)$ maps slot $k$ to its employee ($1$ for $k \\in \\{1,2\\}$, $2$ for $k \\in \\{3,4\\}$, $3$ for $k \\in \\{5,6,7\\}$). *(For GA selection schemes requiring maximization, use Tournament or Rank selection directly, or convert via $f\'(\\pi) = 1/f(\\pi)$ per Unit 8 Slide 32.)*',
              diagram: `def fitness(perm, pref, caps):
    total_cost, idx = 0, 0
    for emp, cap in enumerate(caps, start=1):
        for _ in range(cap):
            shift = perm[idx]
            total_cost += pref[emp][shift - 1]
            idx += 1
    return total_cost  # Minimize (global optimum for this instance = 8)`,
              result: 'Minimize f(π) = Σ p[emp(k), π_k]. (Exact global optimum for this instance = 8.)',
            },
          ],
          finalAnswer:
            'Minimize $f(\\pi) = \\sum_{k=1}^{n} p(\\text{emp}(k), \\pi_k)$ (for this instance, $f(\\pi) = p[1,\\pi_1]+p[1,\\pi_2]+p[2,\\pi_3]+p[2,\\pi_4]+p[3,\\pi_5]+p[3,\\pi_6]+p[3,\\pi_7]$).',
        },
        {
          id: 'col2526-p8c',
          label: '(c)',
          prompt:
            '(i) Provide two individuals, (ii) evaluate one, (iii) apply a non-trivial crossover and discuss, (iv) apply an improving mutation to the evaluated individual and discuss.',
          steps: [
            {
              title: '(i) & (ii) Two Individuals and Evaluation of P₁',
              methodUsed: 'Solution Encoding & Evaluation',
              unitRef: 'unit-6',
              explanation:
                'Choose two valid individuals for $n=7$, $c=(2,2,3)$:\n' +
                '- $P_1 = (1, 2 \\mid 3, 4 \\mid 5, 6, 7)$: $t_1 \\leftarrow \\{h_1, h_2\\}$, $t_2 \\leftarrow \\{h_3, h_4\\}$, $t_3 \\leftarrow \\{h_5, h_6, h_7\\}$.\n' +
                '- $P_2 = (3, 7 \\mid 2, 5 \\mid 1, 6, 4)$: $t_1 \\leftarrow \\{h_3, h_7\\}$, $t_2 \\leftarrow \\{h_2, h_5\\}$, $t_3 \\leftarrow \\{h_1, h_6, h_4\\}$.\n\n' +
                '**Evaluation of $P_1$**:\n' +
                '$$f(P_1) = \\underbrace{(2 + 3)}_{t_1:\\, h_1,h_2} + \\underbrace{(2 + 1)}_{t_2:\\, h_3,h_4} + \\underbrace{(1 + 1 + 2)}_{t_3:\\, h_5,h_6,h_7} = 5 + 3 + 4 = \\mathbf{12}$$\n' +
                '*(For reference, $f(P_2) = (1+1) + (2+2) + (1+1+3) = 2 + 4 + 5 = 11$.)*',
              result: 'P1 = (1,2|3,4|5,6,7) has f(P1) = 12; P2 = (3,7|2,5|1,6,4) has f(P2) = 11.',
            },
            {
              title: '(iii) Non-Trivial Crossover: PMX (Partially Mapped Crossover) on Segment [3, 5]',
              methodUsed: 'PMX Crossover (Unit 8, Slides 40–42)',
              unitRef: 'unit-8',
              explanation:
                '**Why PMX?** Unlike 2PCX (which preserves relative order, ideal for TSP), **PMX preserves absolute positions** — which here directly encode *which employee receives each shift* (Unit 8 Slide 43). Choose segment $[3, 5]$ (spanning both $t_2$ and $t_3$):\n' +
                '- $P_1 = (1, 2 \\mid \\mathbf{3, 4, 5} \\mid 6, 7)$, $P_2 = (3, 7 \\mid \\mathbf{2, 5, 1} \\mid 6, 4)$.\n' +
                '- Segment mapping pairs: $3 \\leftrightarrow 2$, $4 \\leftrightarrow 5$, $5 \\leftrightarrow 1$.\n' +
                '- **Building $C_1$** (copy $[3..5] = (3,4,5)$ from $P_1$):\n' +
                '  - $P_2[3] = 2$ (not copied): $v = P_1[3] = 3 \\to P_2[1] = 3$ (free) $\\implies C_1[1] = 2$.\n' +
                '  - $P_2[4] = 5$ (already in $[3..5]$): skip.\n' +
                '  - $P_2[5] = 1$ (not copied): $v = P_1[5] = 5 \\to P_2[4] = 5$ (occupied by $4$) $\\to v = P_1[4] = 4 \\to P_2[7] = 4$ (free!) $\\implies C_1[7] = 1$.\n' +
                '  - Copy remaining free positions from $P_2$ ($C_1[2]=7, C_1[6]=6$) $\\implies \\mathbf{C_1 = (2, 7 \\mid 3, 4 \\mid 5, 6, 1)}$.\n' +
                '- **Building $C_2$** (swap parent roles, copy $[3..5] = (2,5,1)$ from $P_2$): $\\mathbf{C_2 = (4, 3 \\mid 2, 5 \\mid 1, 6, 7)}$.\n' +
                '- **Discussion**: Both offspring are **guaranteed valid permutations** respecting all capacities! Evaluating them: $f(C_1) = (3+1)+(2+1)+(1+1+1) = \\mathbf{10}$ (strictly better than **both** parents $12$ and $11$!), and $f(C_2) = (2+1)+(2+2)+(1+1+2) = \\mathbf{11}$.',
              result: 'PMX[3..5] yields valid C1 = (2,7|3,4|5,6,1) (f=10, beats both parents!) and C2 = (4,3|2,5|1,6,7) (f=11).',
            },
            {
              title: '(iv) Improving Swap Mutation on P₁',
              methodUsed: 'Swap Mutation (Unit 8, Slide 44)',
              unitRef: 'unit-8',
              explanation:
                '- **Operator**: **Swap mutation** selects two positions $u \\ne v$ and exchanges $\\pi_u \\leftrightarrow \\pi_v$. It is closed over permutations, preserving all capacities automatically.\n' +
                '- **Discussion of block structure**: Swapping two positions inside the *same* employee\'s block is a **neutral (redundant) move** that does not change the decoded assignment or cost. To explore new assignments, swap two shifts belonging to **different** employees.\n' +
                '- **Improving swap on $P_1 = (1, \\mathbf{2} \\mid 3, 4 \\mid 5, 6, \\mathbf{7})$**: Swap position $2$ ($h_2$ at $t_1$, cost $3$) with position $7$ ($h_7$ at $t_3$, cost $2$):\n' +
                '  $$M_1 = (1, \\mathbf{7} \\mid 3, 4 \\mid 5, 6, \\mathbf{2})$$\n' +
                '- **Evaluation**:\n' +
                '  $$f(M_1) = \\underbrace{(2 + 1)}_{t_1:\\, h_1,h_7} + \\underbrace{(2 + 1)}_{t_2:\\, h_3,h_4} + \\underbrace{(1 + 1 + 1)}_{t_3:\\, h_5,h_6,h_2} = 3 + 3 + 3 = \\mathbf{9} < 12 = f(P_1)$$\n' +
                '  The swap reduces cost by $3$ ($t_1$ improves $3 \\to 1$ and $t_3$ improves $2 \\to 1$), bringing $M_1$ within 1 unit of the global optimum $f^* = 8$ (e.g., $(3, 7 \\mid 2, 4 \\mid 1, 5, 6)$)!',
              table: {
                caption: 'Problem 8 Individuals Summary (Verified in Python)',
                headers: ['Individual', 'Permutation (t1 | t2 | t3)', 't1 cost', 't2 cost', 't3 cost', 'Total f(π)'],
                rows: [
                  ['Parent P1', '(1, 2 | 3, 4 | 5, 6, 7)', '5', '3', '4', '12'],
                  ['Parent P2', '(3, 7 | 2, 5 | 1, 6, 4)', '2', '4', '5', '11'],
                  ['PMX Child C1', '(2, 7 | 3, 4 | 5, 6, 1)', '4', '3', '3', '10'],
                  ['PMX Child C2', '(4, 3 | 2, 5 | 1, 6, 7)', '3', '4', '4', '11'],
                  ['Swap Mutant M1 (of P1)', '(1, 7 | 3, 4 | 5, 6, 2)', '3', '3', '3', '9'],
                  ['Global Optimum (ref.)', '(3, 7 | 2, 4 | 1, 5, 6)', '2', '3', '3', '8'],
                ],
                highlightLastRow: false,
              },
              result: 'Swap(pos 2, pos 7) on P1 yields valid M1 = (1,7|3,4|5,6,2) improving cost from 12 to 9.',
            },
          ],
          finalAnswer:
            'With $P_1 = (1,2\\mid 3,4\\mid 5,6,7)$ ($f=12$) and $P_2 = (3,7\\mid 2,5\\mid 1,6,4)$ ($f=11$): PMX on $[3,5]$ yields valid $C_1 = (2,7\\mid 3,4\\mid 5,6,1)$ ($f=10$) and $C_2 = (4,3\\mid 2,5\\mid 1,6,7)$ ($f=11$). Swapping positions $2$ and $7$ in $P_1$ produces valid $M_1 = (1,7\\mid 3,4\\mid 5,6,2)$ with improved cost $f(M_1) = \\mathbf{9} < 12$.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 9 (L10) — Decision Tree & Laplace Pruning: Technology Startups
    // =========================================================================
    {
      id: 'col2526-p9',
      number: '9',
      title: 'Decision Tree Learning & Laplace Pruning — Technology Startups',
      topics: ['Decision Trees', 'Classification Error', 'Laplace Error Pruning', 'Prediction'],
      unitIds: ['unit-10'],
      statement:
        'Build a decision tree to predict startup `(S)uccess` $\\in \\{\\text{Yes}, \\text{No}\\}$ from 15 training instances described by `(F)unding` $\\in \\{\\text{High, Medium, Low}\\}$, `(E)xperience` $\\in \\{\\text{Senior, Junior}\\}$, `(M)arket` $\\in \\{\\text{Large, Medium, Small}\\}$, and `(C)ompetence` $\\in \\{\\text{High, Low}\\}$. Label leaves as $(a, b)$ = `(#Yes, #No)`. Tie-breaking: prefer fewer rules and distinct consequents, then `Funding > Experience > Market > Competence`; break leaf class ties in favour of `No`.',
      dataTables: [
        {
          caption: 'Training Dataset — Technology Startups (N = 15: 6 Yes, 9 No)',
          headers: ['#', 'Funding', 'Experience', 'Market', 'Competence', 'Success'],
          rows: [
            ['1', 'High', 'Senior', 'Large', 'High', 'No'],
            ['2', 'Low', 'Junior', 'Small', 'Low', 'No'],
            ['3', 'Medium', 'Junior', 'Medium', 'High', 'No'],
            ['4', 'High', 'Junior', 'Large', 'High', 'No'],
            ['5', 'Low', 'Senior', 'Small', 'Low', 'No'],
            ['6', 'High', 'Junior', 'Small', 'Low', 'No'],
            ['7', 'Low', 'Senior', 'Large', 'High', 'No'],
            ['8', 'Medium', 'Senior', 'Large', 'High', 'No'],
            ['9', 'Low', 'Junior', 'Large', 'High', 'No'],
            ['10', 'Medium', 'Senior', 'Medium', 'Low', 'Yes'],
            ['11', 'High', 'Senior', 'Medium', 'Low', 'Yes'],
            ['12', 'Medium', 'Junior', 'Large', 'Low', 'Yes'],
            ['13', 'Medium', 'Senior', 'Large', 'Low', 'Yes'],
            ['14', 'High', 'Senior', 'Large', 'Low', 'Yes'],
            ['15', 'High', 'Senior', 'Large', 'Low', 'Yes'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'col2526-p9a',
          label: '(a)',
          prompt: 'Construct the decision tree using the greedy classification-error algorithm studied in class, showing all split calculations.',
          steps: [
            {
              title: 'Root Node Split (N = 15: 6 Yes, 9 No)',
              methodUsed: 'ConstructTree — Classification Error (Unit 10, Slides 23–34)',
              unitRef: 'unit-10',
              formula: '\\text{Error}(T, A) = \\frac{1}{|T|} \\sum_{v \\in \\text{Val}(A)} \\Big(|T_v| - \\max_{c} |T_{v,c}|\\Big)',
              explanation:
                'Evaluate all four candidate attributes on the full set $T$ ($|T| = 15$, $6$ Yes, $9$ No):',
              table: {
                caption: 'Root Split Evaluation (N = 15)',
                headers: ['Attribute', 'Branch Breakdown (Yes, No) → Majority (Errors)', 'Total Errors', 'Error Rate'],
                rows: [
                  ['Funding', 'High (3,3)→No (3); Medium (3,2)→Yes (2); Low (0,4)→No (0)', '5 / 15', '33.33%'],
                  ['Experience', 'Senior (5,4)→Yes (4); Junior (1,5)→No (1)', '5 / 15', '33.33%'],
                  ['Market', 'Large (4,5)→No (4); Medium (2,1)→Yes (1); Small (0,3)→No (0)', '5 / 15', '33.33%'],
                  ['Competence', 'High (0,6)→No (0); Low (6,3)→Yes (3)', '3 / 15', '20.00% (BEST)'],
                ],
                highlightLastRow: true,
              },
              result:
                'Select Competence (Error = 3/15 = 20%). Branch Competence = High is pure → Leaf No (0, 6).',
            },
            {
              title: 'Split on Branch Competence = Low (N = 9: 6 Yes, 3 No)',
              methodUsed: 'Recursive ConstructTree Step',
              unitRef: 'unit-10',
              explanation:
                'The remaining 9 instances (`#2, 5, 6` = No; `#10–15` = Yes) are tested on the remaining attributes $\\{\\text{Funding, Experience, Market}\\}$:',
              table: {
                caption: 'Split Evaluation at Competence = Low (N = 9)',
                headers: ['Attribute', 'Branch Breakdown (Yes, No) → Majority (Errors)', 'Total Errors', 'Error Rate'],
                rows: [
                  ['Funding', 'High (3,1)→Yes (1); Medium (3,0)→Yes (0); Low (0,2)→No (0)', '1 / 9', '11.11%'],
                  ['Experience', 'Senior (5,1)→Yes (1); Junior (1,2)→No (1)', '2 / 9', '22.22%'],
                  ['Market', 'Large (4,0)→Yes (0); Medium (2,0)→Yes (0); Small (0,3)→No (0)', '0 / 9', '0.00% (BEST)'],
                ],
                highlightLastRow: true,
              },
              diagram: `[Competence]
├── High ──► No (0, 6)
└── Low  ──► [Market]
             ├── Large  ──► Yes (4, 0)
             ├── Medium ──► Yes (2, 0)
             └── Small  ──► No (0, 3)`,
              result:
                'Select Market (Error = 0/9 = 0%). All three child branches are pure leaves — tree construction completes with 0% training error!',
            },
          ],
          finalAnswer:
            'Root splits on **Competence**: `High` $\\to$ `No (0, 6)`; `Low` splits on **Market**: `Large` $\\to$ `Yes (4, 0)`, `Medium` $\\to$ `Yes (2, 0)`, `Small` $\\to$ `No (0, 3)` (4 leaves, 0% training error).',
        },
        {
          id: 'col2526-p9b',
          label: '(b)',
          prompt: 'Apply in detail the bottom-up Laplace pruning process to the learned tree.',
          steps: [
            {
              title: 'Bottom-Up Sub-Tree Replacement with Laplace Error (k = 2)',
              methodUsed: 'Laplace Error Post-Pruning (Unit 10, Slides 38–41)',
              unitRef: 'unit-10',
              formula: 'E_{\\text{leaf}}(\\text{Node}) = \\frac{N - n + k - 1}{N + k}, \\qquad E_{\\text{sub-tree}}(u) = \\sum_{j} \\frac{N_j}{N_u}\\, E(j), \\qquad \\text{Prune iff } E_{\\text{leaf}} \\le E_{\\text{sub-tree}}',
              explanation:
                'With $k = 2$ classes (`Yes`, `No`), we evaluate internal nodes bottom-up (deepest first):\n' +
                '1. **Subtree `[Market]` under `Competence = Low`** ($N = 9$: $6$ Yes, $3$ No):\n' +
                '   - Leaf `Large` `(4, 0)`: $E = \\frac{4 - 4 + 2 - 1}{4 + 2} = \\frac{1}{6} \\approx 0.1667$.\n' +
                '   - Leaf `Medium` `(2, 0)`: $E = \\frac{2 - 2 + 2 - 1}{2 + 2} = \\frac{1}{4} = 0.2500$.\n' +
                '   - Leaf `Small` `(0, 3)`: $E = \\frac{3 - 3 + 2 - 1}{3 + 2} = \\frac{1}{5} = 0.2000$.\n' +
                '   - Backed-up error: $E_{\\text{sub}}(\\text{Market}) = \\frac{4}{9}\\left(\\frac{1}{6}\\right) + \\frac{2}{9}\\left(\\frac{1}{4}\\right) + \\frac{3}{9}\\left(\\frac{1}{5}\\right) = \\frac{53}{270} \\approx 0.1963$.\n' +
                '   - Collapsed leaf `Yes (6, 3)`: $E_{\\text{leaf}}(\\text{Market}) = \\frac{9 - 6 + 2 - 1}{9 + 2} = \\frac{4}{11} \\approx 0.3636$.\n' +
                '   - Since $0.3636 > 0.1963$, **DO NOT PRUNE `[Market]`**.\n' +
                '2. **Root `[Competence]`** ($N = 15$: $6$ Yes, $9$ No):\n' +
                '   - Leaf `High` `(0, 6)`: $E = \\frac{6 - 6 + 2 - 1}{6 + 2} = \\frac{1}{8} = 0.1250$.\n' +
                '   - Unpruned subtree `Low` ($N = 9$): uses $E_{\\text{sub}}(\\text{Market}) = \\frac{53}{270} \\approx 0.1963$.\n' +
                '   - Backed-up error: $E_{\\text{sub}}(\\text{Root}) = \\frac{6}{15}(0.1250) + \\frac{9}{15}(0.1963) = 0.0500 + 0.1178 = \\frac{151}{900} \\approx 0.1678$.\n' +
                '   - Collapsed root leaf `No (6, 9)`: $E_{\\text{leaf}}(\\text{Root}) = \\frac{15 - 9 + 2 - 1}{15 + 2} = \\frac{7}{17} \\approx 0.4118$.\n' +
                '   - Since $0.4118 > 0.1678$, **DO NOT PRUNE `[Competence]`**.',
              table: {
                caption: 'Bottom-Up Laplace Pruning Summary (Problem 9b, k = 2)',
                headers: ['Internal Node', 'N (Yes, No)', 'E_sub-tree', 'E_leaf (if pruned)', 'Decision'],
                rows: [
                  ['1. Market (Competence=Low)', '9 (6, 3)', '53/270 ≈ 0.1963', '4/11 ≈ 0.3636', 'KEEP (0.3636 > 0.1963)'],
                  ['2. Competence (Root)', '15 (6, 9)', '151/900 ≈ 0.1678', '7/17 ≈ 0.4118', 'KEEP (0.4118 > 0.1678)'],
                ],
              },
              result: 'No subtree is pruned; the tree remains unchanged (overall Laplace error ≈ 0.1678).',
            },
          ],
          finalAnswer:
            '**No node is pruned**: at `[Market]` $E_{\\text{leaf}} = 0.3636 > E_{\\text{sub}} = 0.1963$ (keep), and at root `[Competence]` $E_{\\text{leaf}} = 0.4118 > E_{\\text{sub}} = 0.1678$ (keep). The final tree is identical to part (a).',
        },
        {
          id: 'col2526-p9c',
          label: '(c)',
          prompt: 'Classify the three new test startups using the learned decision tree.',
          steps: [
            {
              title: 'Trace Each Test Startup from Root to Leaf',
              methodUsed: 'Decision Tree Classification (Unit 10, Slide 16)',
              unitRef: 'unit-10',
              explanation: 'Follow the unique path matching each startup\'s `Competence` (and `Market`, if `Competence = Low`):',
              table: {
                caption: 'Classification of Test Startups (Problem 9c)',
                headers: ['#', '(F, E, M, C)', 'Decision Path Traversed', 'Leaf Reached', 'Predicted Success'],
                rows: [
                  ['1', '(High, Senior, Large, Low)', 'Competence = Low → Market = Large', 'Yes (4, 0)', 'Yes'],
                  ['2', '(Low, Senior, Large, High)', 'Competence = High', 'No (0, 6)', 'No'],
                  ['3', '(Medium, Junior, Small, Low)', 'Competence = Low → Market = Small', 'No (0, 3)', 'No'],
                ],
              },
              result: 'Predictions: Startup 1 → Yes; Startup 2 → No; Startup 3 → No.',
            },
          ],
          finalAnswer:
            'Startup 1: **Yes** (`Competence=Low → Market=Large`); Startup 2: **No** (`Competence=High`); Startup 3: **No** (`Competence=Low → Market=Small`).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 10 (L10) — Decision Tree & Laplace Pruning: University Admission
    // =========================================================================
    {
      id: 'col2526-p10',
      number: '10',
      title: 'Decision Tree Learning & Laplace Pruning — University Admission',
      topics: ['Decision Trees', 'Classification Error', 'Tie-Breaking', 'Laplace Error Pruning'],
      unitIds: ['unit-10'],
      statement:
        'Build a decision tree to predict `Admission` $\\in \\{\\text{Yes}, \\text{No}\\}$ from 14 training instances with variables `Grades` $\\in \\{\\text{High, Medium, Low}\\}$, `Preparation` $\\in \\{\\text{Yes, No}\\}$, `English` $\\in \\{\\text{Advanced, Intermediate, Basic}\\}$, and `Activities` $\\in \\{\\text{Strong, Weak}\\}$. Use **classification error**, label leaves `(a, b) = (#Yes, #No)`, break attribute ties via `Grades > Preparation > English > Activities`, and break prediction ties in favour of **`Yes`**.',
      dataTables: [
        {
          caption: 'Training Dataset — University Admission (N = 14: 7 Yes, 7 No)',
          headers: ['#', 'Grades', 'Preparation', 'English', 'Activities', 'Admission'],
          rows: [
            ['1', 'Low', 'No', 'Basic', 'Weak', 'No'],
            ['2', 'Medium', 'No', 'Intermediate', 'Weak', 'No'],
            ['3', 'Low', 'Yes', 'Basic', 'Strong', 'No'],
            ['4', 'Medium', 'Yes', 'Basic', 'Weak', 'No'],
            ['5', 'Low', 'No', 'Intermediate', 'Weak', 'No'],
            ['6', 'Medium', 'Yes', 'Advanced', 'Strong', 'No'],
            ['7', 'Low', 'No', 'Intermediate', 'Strong', 'No'],
            ['8', 'High', 'Yes', 'Intermediate', 'Strong', 'Yes'],
            ['9', 'Medium', 'Yes', 'Intermediate', 'Strong', 'Yes'],
            ['10', 'High', 'No', 'Advanced', 'Weak', 'Yes'],
            ['11', 'High', 'Yes', 'Advanced', 'Strong', 'Yes'],
            ['12', 'High', 'No', 'Intermediate', 'Strong', 'Yes'],
            ['13', 'Medium', 'Yes', 'Advanced', 'Weak', 'Yes'],
            ['14', 'High', 'Yes', 'Advanced', 'Weak', 'Yes'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'col2526-p10a',
          label: '(a)',
          prompt: 'Build the decision tree using the greedy classification-error algorithm with the specified tie-breaking rules.',
          steps: [
            {
              title: 'Step 1 — Root Split (N = 14: 7 Yes, 7 No)',
              methodUsed: 'ConstructTree — Classification Error (Unit 10)',
              unitRef: 'unit-10',
              explanation: 'Evaluate all four attributes on all 14 instances:',
              table: {
                caption: 'Root Split Evaluation (N = 14)',
                headers: ['Attribute', 'Branch Breakdown (Yes, No) → Majority (Errors)', 'Total Errors', 'Error Rate'],
                rows: [
                  ['Grades', 'High (5,0)→Yes (0); Medium (2,3)→No (2); Low (0,4)→No (0)', '2 / 14', '14.29% (BEST)'],
                  ['Preparation', 'Yes (5,3)→Yes (3); No (2,4)→No (2)', '5 / 14', '35.71%'],
                  ['English', 'Adv (4,1)→Yes (1); Int (3,3)→Yes (3); Basic (0,3)→No (0)', '4 / 14', '28.57%'],
                  ['Activities', 'Strong (4,3)→Yes (3); Weak (3,4)→No (3)', '6 / 14', '42.86%'],
                ],
                highlightLastRow: false,
              },
              result:
                'Select Grades (2/14). Pure leaves: Grades = High → Yes (5, 0) and Grades = Low → No (0, 4). Recurse on Grades = Medium (5 instances).',
            },
            {
              title: 'Step 2 — Branch Grades = Medium (N = 5: 2 Yes, 3 No)',
              methodUsed: 'Classification Error + Priority Tie-Breaking',
              unitRef: 'unit-10',
              explanation:
                'Subset at `Grades = Medium` consists of instances `#2, 4, 6` (`No`) and `#9, 13` (`Yes`). All three remaining attributes tie at $2/5 = 40\\%$ error:',
              table: {
                caption: 'Split Evaluation at Grades = Medium (N = 5)',
                headers: ['Attribute', 'Branch Breakdown (Yes, No) → Majority (Errors)', 'Total Errors', 'Tie-Break'],
                rows: [
                  ['Preparation', 'Yes (2,2)→Yes (2); No (0,1)→No (0)', '2 / 5 (40%)', 'WINNER (Priority 1)'],
                  ['English', 'Adv (1,1)→Yes (1); Int (1,1)→Yes (1); Basic (0,1)→No (0)', '2 / 5 (40%)', 'Priority 2'],
                  ['Activities', 'Strong (1,1)→Yes (1); Weak (1,2)→No (1)', '2 / 5 (40%)', 'Priority 3'],
                ],
                highlightLastRow: false,
              },
              result:
                'By priority Preparation > English > Activities, select Preparation. Branch Preparation = No is pure → Leaf No (0, 1).',
            },
            {
              title: 'Steps 3 & 4 — Branches Preparation = Yes (N = 4) and English = Advanced (N = 2)',
              methodUsed: 'Recursive ConstructTree Completion',
              unitRef: 'unit-10',
              explanation:
                '- **At `Grades = Medium, Preparation = Yes`** ($N = 4$: `#4, 6` = No; `#9, 13` = Yes):\n' +
                '  - `English`: `Advanced (1,1)` $\\to$ `Yes` (1 err); `Intermediate (1,0)` $\\to$ `Yes` (0 err); `Basic (0,1)` $\\to$ `No` (0 err) $\\implies$ Error $= \\mathbf{1/4 = 25\\%}$.\n' +
                '  - `Activities`: `Strong (1,1)` $\\to$ `Yes` (1 err); `Weak (1,1)` $\\to$ `Yes` (1 err) $\\implies$ Error $= 2/4 = 50\\%$.\n' +
                '  - Select **`English`**. Pure leaves: `Intermediate` $\\to$ `Yes (1, 0)` and `Basic` $\\to$ `No (0, 1)`.\n' +
                '- **At `Grades = Medium, Preparation = Yes, English = Advanced`** ($N = 2$: `#6` = No, `#13` = Yes):\n' +
                '  - Remaining attribute **`Activities`** separates them perfectly ($0/2 = 0\\%$ error): `Strong` $\\to$ `No (0, 1)`, `Weak` $\\to$ `Yes (1, 0)`.',
              diagram: `[Grades]
├── High   ──► Yes (5, 0)
├── Medium ──► [Preparation]
│              ├── Yes ──► [English]
│              │           ├── Advanced     ──► [Activities]
│              │           │                    ├── Strong ──► No  (0, 1)
│              │           │                    └── Weak   ──► Yes (1, 0)
│              │           ├── Intermediate ──► Yes (1, 0)
│              │           └── Basic        ──► No  (0, 1)
│              └── No  ──► No (0, 1)
└── Low    ──► No (0, 4)`,
              result: 'Complete 4-level decision tree with 7 leaves and 0% training error.',
            },
          ],
          finalAnswer:
            'Tree splits on `Grades` $\\to$ `High: Yes (5,0)`, `Low: No (0,4)`, `Medium` $\\to$ `Preparation` (`No: No (0,1)`, `Yes` $\\to$ `English` (`Intermediate: Yes (1,0)`, `Basic: No (0,1)`, `Advanced` $\\to$ `Activities` (`Strong: No (0,1)`, `Weak: Yes (1,0)`))).',
        },
        {
          id: 'col2526-p10b',
          label: '(b)',
          prompt: 'Apply bottom-up Laplace error pruning and display the final pruned tree.',
          steps: [
            {
              title: 'Bottom-Up Laplace Error Pruning (k = 2)',
              methodUsed: 'Laplace Sub-Tree Replacement (Unit 10, Slides 38–41)',
              unitRef: 'unit-10',
              formula: 'E_{\\text{leaf}} = \\frac{N - n + 1}{N + 2}, \\qquad \\text{Prune iff } E_{\\text{leaf}} \\le E_{\\text{sub-tree}}',
              explanation:
                'Every 1-instance pure leaf `(1, 0)` or `(0, 1)` has Laplace error $E = \\frac{1 - 1 + 1}{1 + 2} = \\frac{1}{3} \\approx 0.3333$. Evaluating all four internal nodes from deepest to root:\n' +
                '1. **`[Activities]`** ($N = 2$: $1$ Yes, $1$ No):\n' +
                '   - $E_{\\text{sub}} = \\frac{1}{2}(\\frac{1}{3}) + \\frac{1}{2}(\\frac{1}{3}) = \\frac{1}{3} \\approx 0.3333$.\n' +
                '   - Collapsed leaf `Yes (1, 1)`: $E_{\\text{leaf}} = \\frac{2 - 1 + 1}{2 + 2} = \\frac{2}{4} = 0.5000 > 0.3333 \\implies$ **KEEP**.\n' +
                '2. **`[English]`** ($N = 4$: $2$ Yes, $2$ No):\n' +
                '   - $E_{\\text{sub}} = \\frac{2}{4}(\\frac{1}{3}) + \\frac{1}{4}(\\frac{1}{3}) + \\frac{1}{4}(\\frac{1}{3}) = \\frac{1}{3} \\approx 0.3333$.\n' +
                '   - Collapsed leaf `Yes (2, 2)`: $E_{\\text{leaf}} = \\frac{4 - 2 + 1}{4 + 2} = \\frac{3}{6} = 0.5000 > 0.3333 \\implies$ **KEEP**.\n' +
                '3. **`[Preparation]`** ($N = 5$: $2$ Yes, $3$ No):\n' +
                '   - $E_{\\text{sub}} = \\frac{4}{5}(\\frac{1}{3}) + \\frac{1}{5}(\\frac{1}{3}) = \\frac{1}{3} \\approx 0.3333$.\n' +
                '   - Collapsed leaf `No (2, 3)`: $E_{\\text{leaf}} = \\frac{5 - 3 + 1}{5 + 2} = \\frac{3}{7} \\approx 0.4286 > 0.3333 \\implies$ **KEEP**.\n' +
                '4. **Root `[Grades]`** ($N = 14$: $7$ Yes, $7$ No):\n' +
                '   - `High (5, 0)`: $E = \\frac{1}{7} \\approx 0.1429$; `Medium (2, 3)`: $E_{\\text{sub}} = \\frac{1}{3} \\approx 0.3333$; `Low (0, 4)`: $E = \\frac{1}{6} \\approx 0.1667$.\n' +
                '   - $E_{\\text{sub}} = \\frac{5}{14}(\\frac{1}{7}) + \\frac{5}{14}(\\frac{1}{3}) + \\frac{4}{14}(\\frac{1}{6}) = \\frac{32}{147} \\approx 0.2177$.\n' +
                '   - Collapsed leaf `Yes (7, 7)`: $E_{\\text{leaf}} = \\frac{14 - 7 + 1}{14 + 2} = \\frac{8}{16} = 0.5000 > 0.2177 \\implies$ **KEEP**.\n\n' +
                '**Key insight**: Why does no subtree prune despite tiny 1-instance leaves? Because every parent node in the `Grades = Medium` branch is heavily balanced (`(1,1)`, `(2,2)`, `(2,3)`), so collapsing gives Laplace error $0.43\\text{–}0.50$, whereas pure 1-instance leaves have Laplace error $1/3 \\approx 0.3333$.',
              table: {
                caption: 'Bottom-Up Laplace Pruning Table (Problem 10b, k = 2)',
                headers: ['Step & Internal Node', 'N (Yes, No)', 'E_sub-tree', 'E_leaf (if pruned)', 'Decision'],
                rows: [
                  ['1. Activities', '2 (1, 1)', '1/3 ≈ 0.3333', '2/4 = 0.5000', 'KEEP (0.5000 > 0.3333)'],
                  ['2. English', '4 (2, 2)', '1/3 ≈ 0.3333', '3/6 = 0.5000', 'KEEP (0.5000 > 0.3333)'],
                  ['3. Preparation', '5 (2, 3)', '1/3 ≈ 0.3333', '3/7 ≈ 0.4286', 'KEEP (0.4286 > 0.3333)'],
                  ['4. Grades (Root)', '14 (7, 7)', '32/147 ≈ 0.2177', '8/16 = 0.5000', 'KEEP (0.5000 > 0.2177)'],
                ],
              },
              result:
                'No subtree is pruned — the final pruned tree is identical to the unpruned tree from part (a) (root Laplace error = 32/147 ≈ 0.2177).',
            },
          ],
          finalAnswer:
            '**No subtree is pruned** because $E_{\\text{leaf}} > E_{\\text{sub-tree}}$ at every internal node (`Activities`: $0.500 > 0.333$, `English`: $0.500 > 0.333$, `Preparation`: $0.429 > 0.333$, `Grades`: $0.500 > 0.218$). The final pruned tree is identical to the full tree shown in part (a).',
        },
      ],
    },
  ],
};

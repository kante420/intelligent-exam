import type { ProblemCollection } from '../../types';

export const EXAM_JAN_2026: ProblemCollection = {
  id: 'exam-jan-2026',
  kind: 'exam',
  title: 'January 2026 Official Exam',
  subtitle: 'Intelligent Systems (2025/2026) — 13 January 2026',
  year: '2026',
  sourceFile: 'January2026.pdf',
  description:
    'Complete official exam covering mixed directed/undirected state-space search (BFS, DFS, GBFS, A*, consistency), MDP Value Iteration for a delivery driver (γ = 1 vs γ = 0.5), deceptive Trap-function Hill Climbing & Tournament Selection, WindMillMaint Decision Tree induction & Laplace pruning, and 3-ply Alpha-Beta pruning.',
  problems: [
    // =========================================================================
    // QUESTION 1: STATE-SPACE SEARCH
    // =========================================================================
    {
      id: 'jan2026-q1',
      number: 'Question 1',
      title: 'State-Space Search on Mixed Directed/Undirected Graph (A → J)',
      points: '2.75 pts',
      topics: [
        'BFS (Graph-Search)',
        'DFS (Tree-Search)',
        'Greedy Best-First Search',
        'A* (Graph-Search)',
        'Heuristic Admissibility & Consistency',
      ],
      unitIds: ['unit-2', 'unit-3'],
      statement:
        'We are given the graph in Figure 1, with some directed links ($A \\rightarrow D$, $D \\rightarrow G$, $H \\rightarrow J$) and others undirected (traversable in both directions). Each node is a state, arcs are actions labeled with their cost, and dashed boxes show heuristic values $h(n)$. We want to find a path from $A$ to $J$. Successors are generated in alphabetical order; ties in the open list are broken by choosing the oldest node (smallest generation number).',
      figures: [
        {
          src: '/figures/exams/jan2026_q1_graph.png',
          caption:
            'Figure 1: Mixed directed/undirected search graph from Initial state A to Goal state J with step costs and heuristic values h(n).',
        },
      ],
      dataTables: [
        {
          caption: 'Graph Adjacency List (alphabetical order) & Heuristic Values h(n)',
          headers: ['State', 'h(n)', 'Outgoing Successors (state: cost)'],
          rows: [
            ['A (Initial)', '7', 'B: 2, C: 5, D: 4 (directed)'],
            ['B', '15', 'A: 2, E: 6, H: 14'],
            ['C', '1', 'A: 5, H: 1'],
            ['D', '3', 'G: 2 (directed)'],
            ['E', '9', 'B: 6, F: 8'],
            ['F', '1', 'E: 8, H: 1, J: 3'],
            ['G', '1', 'I: 2'],
            ['H', '2', 'B: 14, C: 1, F: 1, J: 2 (directed)'],
            ['I', '1', 'G: 2, J: 2'],
            ['J (Goal)', '0', 'F: 3, I: 2'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jan2026-q1a',
          label: '(a)',
          prompt: 'Apply the breadth-first search (BFS) algorithm with graph search.',
          steps: [
            {
              title: 'Algorithm Setup & UCLM Graph-Search Rules',
              methodUsed: 'Breadth-First Search (FIFO Queue, Graph-Search)',
              unitRef: 'unit-2',
              explanation:
                'BFS manages `open` as a **FIFO queue** (extract from the front, append newly generated successors at the rear in alphabetical order). Following UCLM conventions: both the **goal test** and the **`explored` repeated-state check** occur upon **extraction**, not generation. Nodes whose state is already in `explored` are counted as **explored** (extracted) and discarded without expanding.',
              result: 'Initial open = [A1], explored = ∅',
            },
            {
              title: 'Step-by-Step Execution Trace',
              methodUsed: 'BFS Graph-Search Extraction Loop',
              unitRef: 'unit-2',
              explanation:
                'Expand nodes level by level. Note that although `J16` is generated at step 7 when expanding `H7`, BFS does **not** stop until `J16` reaches the front of the FIFO queue at step 16.',
              table: {
                caption: 'BFS Graph-Search Complete Execution Trace',
                headers: ['Step', 'Extracted', 'Depth', 'g(n)', 'Action', 'Generated Successors', 'Explored Set (after)'],
                rows: [
                  ['1', 'A1', '0', '0', 'Expand', 'B2(2), C3(5), D4(4)', '{A}'],
                  ['2', 'B2', '1', '2', 'Expand', 'A5(4), E6(8), H7(16)', '{A, B}'],
                  ['3', 'C3', '1', '5', 'Expand', 'A8(10), H9(6)', '{A, B, C}'],
                  ['4', 'D4', '1', '4', 'Expand', 'G10(6)', '{A, B, C, D}'],
                  ['5', 'A5', '2', '4', 'Discard (in explored)', '—', '{A, B, C, D}'],
                  ['6', 'E6', '2', '8', 'Expand', 'B11(14), F12(16)', '{A, B, C, D, E}'],
                  ['7', 'H7', '2', '16', 'Expand', 'B13(30), C14(17), F15(17), J16(18)', '{A, B, C, D, E, H}'],
                  ['8', 'A8', '2', '10', 'Discard (in explored)', '—', '{A, B, C, D, E, H}'],
                  ['9', 'H9', '2', '6', 'Discard (in explored)', '—', '{A, B, C, D, E, H}'],
                  ['10', 'G10', '2', '6', 'Expand', 'I17(8)', '{A, B, C, D, E, H, G}'],
                  ['11', 'B11', '3', '14', 'Discard (in explored)', '—', '{A, B, C, D, E, H, G}'],
                  ['12', 'F12', '3', '16', 'Expand', 'E18(24), H19(17), J20(19)', '{A, B, C, D, E, H, G, F}'],
                  ['13', 'B13', '3', '30', 'Discard (in explored)', '—', '{A, B, C, D, E, H, G, F}'],
                  ['14', 'C14', '3', '17', 'Discard (in explored)', '—', '{A, B, C, D, E, H, G, F}'],
                  ['15', 'F15', '3', '17', 'Discard (in explored)', '—', '{A, B, C, D, E, H, G, F}'],
                  ['16', 'J16', '3', '18', 'GOAL FOUND', '—', 'Terminates'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated BFS Graph-Search Tree (O=expanded, [ ]=goal, ==discarded, plain=open):\n' +
                '(A1)\n' +
                ' ├── (B2, g=2)\n' +
                ' │    ├── ==A5==\n' +
                ' │    ├── (E6, g=8)\n' +
                ' │    │    ├── ==B11==\n' +
                ' │    │    └── (F12, g=16)\n' +
                ' │    │         ├── E18  (open)\n' +
                ' │    │         ├── H19  (open)\n' +
                ' │    │         └── J20  (open)\n' +
                ' │    └── (H7, g=16)\n' +
                ' │         ├── ==B13==\n' +
                ' │         ├── ==C14==\n' +
                ' │         ├── ==F15==\n' +
                ' │         └── [J16, g=18]  <-- GOAL\n' +
                ' ├── (C3, g=5)\n' +
                ' │    ├── ==A8==\n' +
                ' │    └── ==H9==\n' +
                ' └── (D4, g=4)\n' +
                '      └── (G10, g=6)\n' +
                '           └── I17  (open)',
              result: 'Path: A → B → H → J | Depth = 3 | Cost = 18 | Generated = 20, Explored = 16, Expanded = 8',
            },
          ],
          finalAnswer:
            'Solution: **A → B → H → J** (via `J16`), **Depth = 3**, **Cost = 18** ($2 + 14 + 2$). **Generated = 20**, **Explored = 16**, **Expanded = 8** (`A1, B2, C3, D4, E6, H7, G10, F12`). Note that BFS finds a shallowest path (depth 3) which is suboptimal in cost because `H7` is reached before `H9`.',
        },
        {
          id: 'jan2026-q1b',
          label: '(b)',
          prompt: 'Apply the depth-first search (DFS) algorithm with tree search.',
          steps: [
            {
              title: 'Algorithm Setup & Behavior on Undirected Edges',
              methodUsed: 'Depth-First Search (LIFO Stack, Tree-Search)',
              unitRef: 'unit-2',
              explanation:
                'DFS with **Tree-Search** maintains **no `explored` set**, so previously visited states are never pruned. Successors are generated in alphabetical order and prepended to the front of `open` preserving alphabetical order (so the alphabetically first child is always extracted next). Because edge $A - B$ is **undirected**, $A$ generates $B$ first, and $B$ generates $A$ first!',
              result: 'Undirected cycle A ↔ B triggers an infinite descent.',
            },
            {
              title: 'Trace Demonstrating the Infinite Loop',
              methodUsed: 'DFS Tree-Search Trace',
              unitRef: 'unit-2',
              explanation:
                'At every odd depth, `B` is expanded and its alphabetically first child is `A`; at every even depth, `A` is expanded and its alphabetically first child is `B`. The algorithm enters an **infinite loop** `A → B → A → B → ...` and never backtracks to `E`, `H`, `C`, or `D`.',
              table: {
                caption: 'First 6 Steps of DFS Tree-Search (Non-Terminating)',
                headers: ['Step', 'Extracted', 'Depth', 'g(n)', 'Generated Successors', 'Open (front → rear)'],
                rows: [
                  ['1', 'A1', '0', '0', 'B2(2), C3(5), D4(4)', '[B2, C3, D4]'],
                  ['2', 'B2', '1', '2', 'A5(4), E6(8), H7(16)', '[A5, E6, H7, C3, D4]'],
                  ['3', 'A5', '2', '4', 'B8(6), C9(9), D10(8)', '[B8, C9, D10, E6, H7, C3, D4]'],
                  ['4', 'B8', '3', '6', 'A11(8), E12(12), H13(20)', '[A11, E12, H13, C9, D10, ...]'],
                  ['5', 'A11', '4', '8', 'B14(10), C15(13), D16(12)', '[B14, C15, D16, E12, H13, ...]'],
                  ['6', 'B14', '5', '10', 'A17(12), E18(16), H19(24)', '[A17, E18, H19, C15, D16, ...]'],
                ],
              },
              diagram:
                'DFS Tree-Search Infinite Branch:\n' +
                '(A1)\n' +
                ' ├── (B2)\n' +
                ' │    ├── (A5)\n' +
                ' │    │    ├── (B8)\n' +
                ' │    │    │    ├── (A11)\n' +
                ' │    │    │    │    ├── (B14) -> ... ∞\n' +
                ' │    │    │    │    ├── C15\n' +
                ' │    │    │    │    └── D16\n' +
                ' │    │    │    ├── E12\n' +
                ' │    │    │    └── H13\n' +
                ' │    │    ├── C9\n' +
                ' │    │    └── D10\n' +
                ' │    ├── E6\n' +
                ' │    └── H7\n' +
                ' ├── C3\n' +
                ' └── D4',
              result: 'No solution found — DFS Tree-Search is incomplete on cyclic graphs.',
            },
          ],
          finalAnswer:
            '**Does not terminate (no solution found).** Because DFS uses **Tree-Search** (no `explored` set) and link $A - B$ is undirected, it falls into an **infinite loop** `A1 → B2 → A5 → B8 → A11 → ...` (Depth, Cost, Generated, Explored, Expanded $\\rightarrow \\infty$). This directly illustrates why DFS Tree-Search is **not complete** in state spaces containing cycles.',
        },
        {
          id: 'jan2026-q1c',
          label: '(c)',
          prompt: 'Apply the best-first search (Greedy Best-First Search) algorithm with tree search using the given heuristic.',
          steps: [
            {
              title: 'Algorithm Setup',
              methodUsed: 'Greedy Best-First Search (Tree-Search, f(n) = h(n))',
              unitRef: 'unit-3',
              formula: 'f(n) = h(n)',
              explanation:
                'Greedy Best-First Search orders `open` by ascending heuristic value $h(n)$, breaking ties by the oldest node. Because Tree-Search is requested, no `explored` set is used; however, $h(J) = 0$ guides the search straight to the goal before any cycle can trap it.',
              result: 'Priority queue ordered by ascending h(n).',
            },
            {
              title: 'Step-by-Step Execution Trace',
              methodUsed: 'GBFS Tree-Search Extraction Loop',
              unitRef: 'unit-3',
              explanation:
                'From `A1`, `C3` has the lowest heuristic ($h = 1$). Expanding `C3` yields `A5(h=7)` and `H6(h=2)`. Among open nodes `{H6(2), D4(3), A5(7), B2(15)}`, `H6` is chosen, generating `J10(h=0)` which is immediately extracted next!',
              table: {
                caption: 'GBFS Tree-Search Complete Execution Trace',
                headers: ['Step', 'Extracted', 'Depth', 'g(n)', 'h(n)', 'Action', 'Generated Successors', 'Open (sorted by h, id)'],
                rows: [
                  ['1', 'A1', '0', '0', '7', 'Expand', 'B2(g=2,h=15), C3(g=5,h=1), D4(g=4,h=3)', '[C3(1), D4(3), B2(15)]'],
                  ['2', 'C3', '1', '5', '1', 'Expand', 'A5(g=10,h=7), H6(g=6,h=2)', '[H6(2), D4(3), A5(7), B2(15)]'],
                  ['3', 'H6', '2', '6', '2', 'Expand', 'B7(20,h=15), C8(7,h=1), F9(7,h=1), J10(8,h=0)', '[J10(0), C8(1), F9(1), D4(3), A5(7), B2(15), B7(15)]'],
                  ['4', 'J10', '3', '8', '0', 'GOAL FOUND', '—', 'Terminates'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated GBFS Tree-Search Tree:\n' +
                '(A1, h=7)\n' +
                ' ├── B2 (h=15)\n' +
                ' ├── (C3, h=1, g=5)\n' +
                ' │    ├── A5 (h=7)\n' +
                ' │    └── (H6, h=2, g=6)\n' +
                ' │         ├── B7 (h=15)\n' +
                ' │         ├── C8 (h=1)\n' +
                ' │         ├── F9 (h=1)\n' +
                ' │         └── [J10, h=0, g=8]  <-- GOAL\n' +
                ' └── D4 (h=3)',
              result: 'Path: A → C → H → J | Depth = 3 | Cost = 8 | Generated = 10, Explored = 4, Expanded = 3',
            },
          ],
          finalAnswer:
            'Solution: **A → C → H → J** (via `J10`), **Depth = 3**, **Cost = 8** ($5 + 1 + 2$). **Generated = 10**, **Explored = 4**, **Expanded = 3** (`A1, C3, H6`).',
        },
        {
          id: 'jan2026-q1d',
          label: '(d)',
          prompt: 'Apply the A* algorithm with graph search using the given heuristic.',
          steps: [
            {
              title: 'Algorithm Setup',
              methodUsed: 'A* Graph-Search (f(n) = g(n) + h(n))',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n)',
              explanation:
                'A* orders `open` by ascending $f(n) = g(n) + h(n)$, breaking ties by oldest generation number. In Graph-Search, states are added to `explored` upon expansion, and duplicate extractions are discarded without expanding.',
              result: 'Start with open = [A1(f=7)], explored = ∅',
            },
            {
              title: 'Step-by-Step Execution Trace',
              methodUsed: 'A* Graph-Search Extraction Loop',
              unitRef: 'unit-3',
              explanation:
                'Notice the tie-breaking at $f = 8$: after expanding `H6(f=8)`, open contains `C10(f=8)`, `F11(f=8)`, `J12(f=8)`, `I8(f=9)`, `A5(f=17)`, `B2(f=17)`, `B9(f=35)`. Because ties go to the **oldest node**, `C10` (discarded) and `F11` (expanded) are extracted **before** `J12`!',
              table: {
                caption: 'A* Graph-Search Complete Execution Trace',
                headers: ['Step', 'Extracted', 'd', 'g+h=f', 'Action', 'Generated Successors (g+h=f)', 'Explored Set'],
                rows: [
                  ['1', 'A1', '0', '0+7=7', 'Expand', 'B2(2+15=17), C3(5+1=6), D4(4+3=7)', '{A}'],
                  ['2', 'C3', '1', '5+1=6', 'Expand', 'A5(10+7=17), H6(6+2=8)', '{A, C}'],
                  ['3', 'D4', '1', '4+3=7', 'Expand', 'G7(6+1=7)', '{A, C, D}'],
                  ['4', 'G7', '2', '6+1=7', 'Expand', 'I8(8+1=9)', '{A, C, D, G}'],
                  ['5', 'H6', '2', '6+2=8', 'Expand', 'B9(20+15=35), C10(7+1=8), F11(7+1=8), J12(8+0=8)', '{A, C, D, G, H}'],
                  ['6', 'C10', '3', '7+1=8', 'Discard (in explored)', '—', '{A, C, D, G, H}'],
                  ['7', 'F11', '3', '7+1=8', 'Expand', 'E13(15+9=24), H14(8+2=10), J15(10+0=10)', '{A, C, D, G, H, F}'],
                  ['8', 'J12', '3', '8+0=8', 'GOAL FOUND', '—', 'Terminates'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated A* Graph-Search Tree:\n' +
                '(A1, f=7)\n' +
                ' ├── B2 (f=17)\n' +
                ' ├── (C3, f=6)\n' +
                ' │    ├── A5 (f=17)\n' +
                ' │    └── (H6, f=8)\n' +
                ' │         ├── B9 (f=35)\n' +
                ' │         ├── ==C10== (f=8)\n' +
                ' │         ├── (F11, f=8)\n' +
                ' │         │    ├── E13 (f=24)\n' +
                ' │         │    ├── H14 (f=10)\n' +
                ' │         │    └── J15 (f=10)\n' +
                ' │         └── [J12, f=8, g=8]  <-- GOAL\n' +
                ' └── (D4, f=7)\n' +
                '      └── (G7, f=7)\n' +
                '           └── I8 (f=9)',
              result: 'Path: A → C → H → J | Depth = 3 | Cost = 8 (Optimal) | Generated = 15, Explored = 8, Expanded = 6',
            },
          ],
          finalAnswer:
            'Solution: **A → C → H → J** (via `J12`), **Depth = 3**, **Cost = 8** (optimal!). **Generated = 15**, **Explored = 8**, **Expanded = 6** (`A1, C3, D4, G7, H6, F11`).',
        },
        {
          id: 'jan2026-q1e',
          label: '(e)',
          prompt:
            'The given heuristic is admissible, but is it consistent? If it is not, indicate at least one value that would need to be modified for it to be consistent, indicating the new value to repair that violation of consistency. Justify your answer appropriately.',
          steps: [
            {
              title: 'Recall Consistency Condition (Triangle Inequality)',
              methodUsed: 'Heuristic Consistency Verification',
              unitRef: 'unit-3',
              formula: 'h(u) \\le c(u, v) + h(v) \\quad \\forall (u, v) \\in E',
              explanation:
                'A heuristic $h$ is **consistent (monotonic)** iff for every traversable edge $(u, v)$ of cost $c(u, v)$, the inequality $h(u) \\le c(u, v) + h(v)$ holds (and $h(J) = 0$). Remember that undirected links must be checked in **both** directions!',
            },
            {
              title: 'Audit All Edges & Identify Violations',
              methodUsed: 'Exhaustive Edge Audit',
              unitRef: 'unit-3',
              explanation:
                'Checking every directed and undirected transition reveals **two** consistency violations (and notice also a subtle graph detail: because $A - B$ is undirected, $h^*(B) = 10$ via $B \\rightarrow A \\rightarrow C \\rightarrow H \\rightarrow J$, so $h(B) = 15$ actually violates both consistency on $B \\rightarrow A$ and admissibility at $B$, even though the problem statement assumed admissibility considering only forward paths $B \\rightarrow H \\rightarrow J = 16$ and $B \\rightarrow E \\rightarrow F \\rightarrow J = 17$):',
              table: {
                caption: 'Consistency Check on Key Edges (Violations Highlighted)',
                headers: ['Edge u → v', 'Cost c(u,v)', 'h(u)', 'c(u,v) + h(v)', 'Consistent?'],
                rows: [
                  ['A → C', '5', '7', '5 + 1 = 6', 'NO (7 > 6 — VIOLATION!)'],
                  ['B → A (undirected)', '2', '15', '2 + 7 = 9', 'NO (15 > 9 — VIOLATION!)'],
                  ['A → B', '2', '7', '2 + 15 = 17', 'Yes (7 ≤ 17)'],
                  ['A → D', '4', '7', '4 + 3 = 7', 'Yes (7 ≤ 7)'],
                  ['B → E', '6', '15', '6 + 9 = 15', 'Yes (15 ≤ 15)'],
                  ['B → H', '14', '15', '14 + 2 = 16', 'Yes (15 ≤ 16)'],
                  ['C → H / H → C', '1', '1 / 2', '1+2=3 / 1+1=2', 'Yes (1 ≤ 3, 2 ≤ 2)'],
                  ['D → G', '2', '3', '2 + 1 = 3', 'Yes (3 ≤ 3)'],
                  ['E → F / F → E', '8', '9 / 1', '8+1=9 / 8+9=17', 'Yes (9 ≤ 9, 1 ≤ 17)'],
                  ['F → H / H → F', '1', '1 / 2', '1+2=3 / 1+1=2', 'Yes (1 ≤ 3, 2 ≤ 2)'],
                  ['F → J / H → J / G → I / I → J', '3 / 2 / 2 / 2', '1 / 2 / 1 / 1', '3 / 2 / 3 / 2', 'All Yes'],
                ],
              },
              result: 'Not consistent! Violations at A → C (7 > 6) and B → A (15 > 9).',
            },
            {
              title: 'Repairs to Restore Consistency',
              methodUsed: 'Consistent Heuristic Repair',
              unitRef: 'unit-3',
              explanation:
                '1. **Repairing $A \\rightarrow C$** ($h(A) = 7 > 5 + h(C) = 6$): either **increase $h(C)$ from $1$ to $2$** (since $h^*(C) = 3$, $h(C) = 2$ remains admissible and satisfies $C \\rightarrow H$: $2 \\le 1 + 2 = 3$ and $H \\rightarrow C$: $2 \\le 1 + 2 = 3$), OR **decrease $h(A)$ from $7$ to $6$** (keeping $A \\rightarrow C$: $6 \\le 5 + 1 = 6$).\n' +
                '2. **Repairing $B \\rightarrow A$** ($h(B) = 15 > 2 + h(A) = 9$): **decrease $h(B)$ from $15$ to $9$** (if $h(A) = 7$, or to $8$ if $h(A) = 6$). Check all incident edges of $B$: $B \\rightarrow A$: $9 \\le 2 + 7 = 9$; $A \\rightarrow B$: $7 \\le 2 + 9 = 11$; $B \\rightarrow E$: $9 \\le 6 + 9 = 15$; $E \\rightarrow B$: $9 \\le 6 + 9 = 15$; $B \\rightarrow H$: $9 \\le 14 + 2 = 16$.\n' +
                'Setting **$h(C) = 2$ and $h(B) = 9$** (or **$h(A) = 6$ and $h(B) = 8$**) makes the heuristic globally **both admissible and consistent** on every single edge.',
              result: 'Set h(C) = 2 (fixes A → C) and h(B) = 9 (fixes undirected B → A).',
            },
          ],
          finalAnswer:
            '**No, the heuristic is NOT consistent.** Specifically, on edge $A \\rightarrow C$ ($c = 5$), $h(A) = 7 > 5 + h(C) = 6$ (also seen during A* when $f(A_1) = 7$ dropped to $f(C_3) = 6$!). Additionally, because $A - B$ is undirected ($c = 2$), $B \\rightarrow A$ violates consistency since $h(B) = 15 > 2 + h(A) = 9$ (and even exceeds $h^*(B) = 10$ via $B \\rightarrow A \\rightarrow C \\rightarrow H \\rightarrow J$). To repair $A \\rightarrow C$, set **$h(C) = 2$** (or **$h(A) = 6$**); to repair $B \\rightarrow A$ as well and guarantee full consistency across the entire graph, set **$h(C) = 2$ and $h(B) = 9$** (all edges then satisfy $h(u) \\le c(u,v) + h(v)$).',
        },
      ],
    },

    // =========================================================================
    // QUESTION 2: MDP VALUE ITERATION
    // =========================================================================
    {
      id: 'jan2026-q2',
      number: 'Question 2',
      title: 'Markov Decision Process & Value Iteration (Fast-Food Delivery Driver)',
      points: '2.00 pts',
      topics: ['MDP Modeling', 'Bellman Optimality Equations', 'Value Iteration (γ = 1 vs γ = 0.5)', 'Policy Extraction'],
      unitIds: ['unit-5'],
      statement:
        'A fast-food delivery driver leaves the base restaurant ($B$) and goes with probability $0.5$ to a narrow street ($N$) and $0.5$ to an avenue ($A$). From $N$: `fast` ($R = -2$) reaches destination ($+10$) w.p. $0.5$, accident ($-6$) w.p. $0.3$, stays in $N$ w.p. $0.2$; `slow` ($R = -1$) reaches destination ($+10$) w.p. $0.3$, accident ($-6$) w.p. $0.2$, returns to $B$ w.p. $0.5$. From $A$: `fast` ($R = -2$) reaches destination ($+8$) w.p. $0.5$, accident ($-6$) w.p. $0.5$; `slow` ($R = -1$) reaches destination ($+6$) w.p. $0.7$, accident ($-6$) w.p. $0.1$, stays in $A$ w.p. $0.2$. Leaving $B$ costs $-1$.',
      subQuestions: [
        {
          id: 'jan2026-q2a',
          label: '(a)',
          prompt: 'Draw the fully annotated Markov Decision Process graph (using terminal states +10, -6, +6, and +8).',
          steps: [
            {
              title: 'Formal MDP Specification ⟨S ∪ F, A, T, R, γ⟩',
              methodUsed: 'MDP Formulation',
              unitRef: 'unit-5',
              explanation:
                'Separate non-terminal states $S = \\{B, N, A\\}$ from terminal states $F = \\{T_{+10}, T_{+8}, T_{+6}, T_{-6}\\}$. Under the UCLM convention, immediate action rewards are $R(B, \\text{leave}) = -1$, $R(N, \\text{slow}) = R(A, \\text{slow}) = -1$, and $R(N, \\text{fast}) = R(A, \\text{fast}) = -2$, while terminal states have fixed utilities $U(f) = R(f)$.',
              table: {
                caption: 'Complete MDP Transition & Reward Model',
                headers: ['State s', 'Action a', 'R(s, a)', 'Transitions T(s, a, s′)'],
                rows: [
                  ['B (Base)', 'leave', '−1', '0.5 → N,  0.5 → A'],
                  ['N (Narrow)', 'fast', '−2', '0.5 → T(+10),  0.3 → T(−6),  0.2 → N'],
                  ['N (Narrow)', 'slow', '−1', '0.3 → T(+10),  0.2 → T(−6),  0.5 → B'],
                  ['A (Avenue)', 'fast', '−2', '0.5 → T(+8),  0.5 → T(−6)'],
                  ['A (Avenue)', 'slow', '−1', '0.7 → T(+6),  0.1 → T(−6),  0.2 → A'],
                ],
              },
              diagram:
                '                    ┌───────────────────────────────┐\n' +
                '                    │      (B) Base Restaurant      │\n' +
                '                    │        leave: R = -1          │\n' +
                '                    └───────┬───────────────┬───────┘\n' +
                '              leave / 0.5   │    slow / 0.5 │   leave / 0.5\n' +
                '                            ▼       ▲       ▼\n' +
                '     ┌──────────────────────────┐   │   ┌──────────────────────────┐\n' +
                ' ┌──►│    (N) Narrow Street     ├───┘   │       (A) Avenue         │◄──┐\n' +
                ' │   │ fast: R=-2 | slow: R=-1  │       │ fast: R=-2 | slow: R=-1  │   │\n' +
                ' └───┴────┬────────────────┬────┘       └────┬────────┬───────┬────┴───┘\n' +
                ' fast/0.2 │                │                 │        │       │ slow/0.2\n' +
                '          │ fast/0.5       │ fast/0.3        │fast/0.5│       │ slow/0.7\n' +
                '          │ slow/0.3       │ slow/0.2        │slow/0.1│fast/0.5        │\n' +
                '          ▼                ▼                 ▼        ▼                ▼\n' +
                '    ╔══════════╗     ╔═══════════╗     ╔══════════╗   ╔══════════╗\n' +
                '    ║  T(+10)  ║     ║   T(-6)   ║     ║  T(+8)   ║   ║  T(+6)   ║\n' +
                '    ║  R = +10 ║     ║  R = -6   ║     ║  R = +8  ║   ║  R = +6  ║\n' +
                '    ╚══════════╝     ╚═══════════╝     ╚══════════╝   ╚══════════╝\n' +
                '  (Note: fast/0.5 & slow/0.1 from A also lead into T(-6); double boxes = terminal states.)',
              result: '3 non-terminal states (B, N, A) and 4 terminal states (+10, +8, +6, -6); all action probabilities sum to 1.0.',
            },
          ],
          finalAnswer:
            'The MDP consists of non-terminal states $S = \\{B, N, A\\}$ and terminal states $F = \\{T_{+10}, T_{+8}, T_{+6}, T_{-6}\\}$ with action costs $R(\\cdot, \\text{leave/slow}) = -1$ and $R(\\cdot, \\text{fast}) = -2$, and transition probabilities as shown in the table and graph above.',
        },
        {
          id: 'jan2026-q2b',
          label: '(b)',
          prompt: 'Complete three iterations (in addition to the initial one) of the Value Iteration algorithm, using γ = 1. Obtain the resulting policy.',
          steps: [
            {
              title: 'Bellman Update Equations for γ = 1',
              methodUsed: 'Synchronous Value Iteration (Bellman Optimality)',
              unitRef: 'unit-5',
              formula: 'U_{k+1}(s) = \\max_{a} \\left[ R(s, a) + \\gamma \\sum_{s\'} T(s, a, s\') U_k(s\') \\right]',
              explanation:
                'Initialize $U_0(B) = U_0(N) = U_0(A) = 0$ and keep terminal utilities fixed: $U(T_{+10}) = 10$, $U(T_{+8}) = 8$, $U(T_{+6}) = 6$, $U(T_{-6}) = -6$. Substituting $\\gamma = 1$ gives:\n' +
                '- $U_{k+1}(B) = -1 + 0.5 U_k(N) + 0.5 U_k(A)$\n' +
                '- $Q_{k+1}(N, \\text{fast}) = -2 + [0.5(10) + 0.3(-6) + 0.2 U_k(N)] = 1.2 + 0.2 U_k(N)$\n' +
                '- $Q_{k+1}(N, \\text{slow}) = -1 + [0.3(10) + 0.2(-6) + 0.5 U_k(B)] = 0.8 + 0.5 U_k(B)$\n' +
                '- $Q_{k+1}(A, \\text{fast}) = -2 + [0.5(8) + 0.5(-6)] = -1.0$ (constant)\n' +
                '- $Q_{k+1}(A, \\text{slow}) = -1 + [0.7(6) + 0.1(-6) + 0.2 U_k(A)] = 2.6 + 0.2 U_k(A)$',
            },
            {
              title: 'Iterations 1, 2, and 3 (Synchronous Updates)',
              methodUsed: 'Value Iteration Arithmetic',
              unitRef: 'unit-5',
              explanation: 'Compute each iteration strictly from the previous iteration\'s utility vector $U_k$:',
              calculation:
                'Iteration 1 (from U_0 = [0, 0, 0]):\n' +
                '  U_1(B) = -1 + 0.5(0) + 0.5(0) = -1.000\n' +
                '  U_1(N) = max(fast: 1.2 + 0.2(0) = 1.200,  slow: 0.8 + 0.5(0) = 0.800) = 1.200  [fast]\n' +
                '  U_1(A) = max(fast: -1.000,  slow: 2.6 + 0.2(0) = 2.600) = 2.600  [slow]\n\n' +
                'Iteration 2 (from U_1 = [-1.0, 1.2, 2.6]):\n' +
                '  U_2(B) = -1 + 0.5(1.2) + 0.5(2.6) = -1 + 1.9 = 0.900\n' +
                '  U_2(N) = max(fast: 1.2 + 0.2(1.2) = 1.440,  slow: 0.8 + 0.5(-1.0) = 0.300) = 1.440  [fast]\n' +
                '  U_2(A) = max(fast: -1.000,  slow: 2.6 + 0.2(2.6) = 3.120) = 3.120  [slow]\n\n' +
                'Iteration 3 (from U_2 = [0.9, 1.44, 3.12]):\n' +
                '  U_3(B) = -1 + 0.5(1.44) + 0.5(3.12) = -1 + 2.28 = 1.280\n' +
                '  U_3(N) = max(fast: 1.2 + 0.2(1.44) = 1.488,  slow: 0.8 + 0.5(0.9) = 1.250) = 1.488  [fast]\n' +
                '  U_3(A) = max(fast: -1.000,  slow: 2.6 + 0.2(3.12) = 3.224) = 3.224  [slow]',
              table: {
                caption: 'Value Iteration Summary Table (γ = 1.0)',
                headers: ['Iter k', 'U_k(B)', 'Q(N,fast)', 'Q(N,slow)', 'U_k(N)', 'Q(A,fast)', 'Q(A,slow)', 'U_k(A)'],
                rows: [
                  ['0', '0.000', '—', '—', '0.000', '—', '—', '0.000'],
                  ['1', '−1.000', '1.200', '0.800', '1.200 (fast)', '−1.000', '2.600', '2.600 (slow)'],
                  ['2', '0.900', '1.440', '0.300', '1.440 (fast)', '−1.000', '3.120', '3.120 (slow)'],
                  ['3', '1.280', '1.488', '1.250', '1.488 (fast)', '−1.000', '3.224', '3.224 (slow)'],
                ],
                highlightLastRow: true,
              },
              result: 'U_3 = (B: 1.280, N: 1.488, A: 3.224); Policy: π(B)=leave, π(N)=fast, π(A)=slow.',
            },
          ],
          finalAnswer:
            'For $\\gamma = 1$: **$U_3(B) = 1.280$**, **$U_3(N) = 1.488$**, **$U_3(A) = 3.224$**. Resulting policy: **$\\pi(B) = \\text{leave}$, $\\pi(N) = \\text{fast}$, $\\pi(A) = \\text{slow}$**.',
        },
        {
          id: 'jan2026-q2c',
          label: '(c)',
          prompt: 'Complete three iterations (in addition to the initial one) of the Value Iteration algorithm, using γ = 0.5. Obtain the resulting policy.',
          steps: [
            {
              title: 'Bellman Update Equations for γ = 0.5',
              methodUsed: 'Synchronous Value Iteration (γ = 0.5)',
              unitRef: 'unit-5',
              explanation:
                'With $\\gamma = 0.5$, future rewards (including terminal rewards reached on the next step!) are halved:\n' +
                '- $U_{k+1}(B) = -1 + 0.5[0.5 U_k(N) + 0.5 U_k(A)] = -1 + 0.25 U_k(N) + 0.25 U_k(A)$\n' +
                '- $Q_{k+1}(N, \\text{fast}) = -2 + 0.5[0.5(10) + 0.3(-6) + 0.2 U_k(N)] = -2 + 1.6 + 0.1 U_k(N) = -0.4 + 0.1 U_k(N)$\n' +
                '- $Q_{k+1}(N, \\text{slow}) = -1 + 0.5[0.3(10) + 0.2(-6) + 0.5 U_k(B)] = -1 + 0.9 + 0.25 U_k(B) = -0.1 + 0.25 U_k(B)$\n' +
                '- $Q_{k+1}(A, \\text{fast}) = -2 + 0.5[0.5(8) + 0.5(-6)] = -2 + 0.5 = -1.5$ (constant)\n' +
                '- $Q_{k+1}(A, \\text{slow}) = -1 + 0.5[0.7(6) + 0.1(-6) + 0.2 U_k(A)] = -1 + 1.8 + 0.1 U_k(A) = 0.8 + 0.1 U_k(A)$',
            },
            {
              title: 'Iterations 1, 2, and 3 (Synchronous Updates)',
              methodUsed: 'Value Iteration Arithmetic',
              unitRef: 'unit-5',
              explanation: 'Execute three synchronous sweeps starting from $U_0 = (0, 0, 0)$:',
              calculation:
                'Iteration 1 (from U_0 = [0, 0, 0]):\n' +
                '  U_1(B) = -1 + 0.25(0) + 0.25(0) = -1.000\n' +
                '  U_1(N) = max(fast: -0.4 + 0.1(0) = -0.400,  slow: -0.1 + 0.25(0) = -0.100) = -0.100  [slow]\n' +
                '  U_1(A) = max(fast: -1.500,  slow: 0.8 + 0.1(0) = 0.800) = 0.800  [slow]\n\n' +
                'Iteration 2 (from U_1 = [-1.0, -0.1, 0.8]):\n' +
                '  U_2(B) = -1 + 0.25(-0.1) + 0.25(0.8) = -1 + 0.175 = -0.825\n' +
                '  U_2(N) = max(fast: -0.4 + 0.1(-0.1) = -0.410,  slow: -0.1 + 0.25(-1.0) = -0.350) = -0.350  [slow]\n' +
                '  U_2(A) = max(fast: -1.500,  slow: 0.8 + 0.1(0.8) = 0.880) = 0.880  [slow]\n\n' +
                'Iteration 3 (from U_2 = [-0.825, -0.35, 0.88]):\n' +
                '  U_3(B) = -1 + 0.25(-0.35) + 0.25(0.88) = -1 + 0.1325 = -0.8675\n' +
                '  U_3(N) = max(fast: -0.4 + 0.1(-0.35) = -0.435,  slow: -0.1 + 0.25(-0.825) = -0.30625) = -0.30625  [slow]\n' +
                '  U_3(A) = max(fast: -1.500,  slow: 0.8 + 0.1(0.88) = 0.888) = 0.888  [slow]',
              table: {
                caption: 'Value Iteration Summary Table (γ = 0.5)',
                headers: ['Iter k', 'U_k(B)', 'Q(N,fast)', 'Q(N,slow)', 'U_k(N)', 'Q(A,fast)', 'Q(A,slow)', 'U_k(A)'],
                rows: [
                  ['0', '0.0000', '—', '—', '0.0000', '—', '—', '0.0000'],
                  ['1', '−1.0000', '−0.4000', '−0.1000', '−0.1000 (slow)', '−1.5000', '0.8000', '0.8000 (slow)'],
                  ['2', '−0.8250', '−0.4100', '−0.3500', '−0.3500 (slow)', '−1.5000', '0.8800', '0.8800 (slow)'],
                  ['3', '−0.8675', '−0.4350', '−0.30625', '−0.30625 (slow)', '−1.5000', '0.8880', '0.8880 (slow)'],
                ],
                highlightLastRow: true,
              },
              result: 'U_3 = (B: −0.8675, N: −0.30625, A: 0.8880); Policy: π(B)=leave, π(N)=slow, π(A)=slow.',
            },
          ],
          finalAnswer:
            'For $\\gamma = 0.5$: **$U_3(B) = -0.8675$**, **$U_3(N) = -0.30625$**, **$U_3(A) = 0.8880$**. Resulting policy: **$\\pi(B) = \\text{leave}$, $\\pi(N) = \\text{slow}$, $\\pi(A) = \\text{slow}$**.',
        },
        {
          id: 'jan2026-q2d',
          label: '(d)',
          prompt: 'Compare (with justification) the results obtained.',
          steps: [
            {
              title: 'Economic & Behavioral Comparison (γ = 1 vs γ = 0.5)',
              methodUsed: 'Discount Factor Analysis',
              unitRef: 'unit-5',
              explanation:
                '1. **Policy shift in Narrow Street ($N$)**: Under $\\gamma = 1$, the agent is **far-sighted** and values future terminal payments at full weight; paying the extra $-1$ fuel cost for `fast` ($R = -2$ vs $-1$) pays off because `fast` has higher net expected delivery reward ($0.5(10) + 0.3(-6) = +3.2$ vs $+1.8$ for `slow`), yielding $\\pi(N) = \\text{fast}$. Under $\\gamma = 0.5$, the agent is **short-sighted**: discounting cuts future expected rewards in half ($+1.6$ vs $+0.9$, a difference of only $+0.7$), which is **no longer enough** to compensate for the immediate extra fuel cost of $-1$! Thus the agent switches to **$\\pi(N) = \\text{slow}$** to save immediate fuel cost.\n' +
                '2. **Stability in Avenue ($A$)**: In $A$, `slow` dominates `fast` in *both* immediate cost ($-1 > -2$) and expected next-state reward ($+3.6 > +1.0$), so $\\pi(A) = \\text{slow}$ regardless of $\\gamma$.\n' +
                '3. **Utility magnitudes & convergence**: All utilities drop sharply under $\\gamma = 0.5$ (in fact $U_3(B)$ and $U_3(N)$ become negative because discounted future gains no longer outweigh immediate driving costs), and Value Iteration converges faster for smaller $\\gamma$ (contraction factor $\\gamma = 0.5$).',
              result: 'Lower γ makes the agent myopic, flipping π(N) from fast to slow and reducing all state utilities.',
            },
          ],
          finalAnswer:
            'With $\\gamma = 1$ (far-sighted), the driver chooses **`fast` in Narrow Street ($N$)** because the higher expected terminal payout outweighs the $-2$ fuel cost, yielding positive utilities everywhere ($U_3(B) = 1.280$). With $\\gamma = 0.5$ (short-sighted), future terminal rewards are halved so the extra $-1$ fuel cost of `fast` is no longer justified, flipping **$\\pi(N)$ to `slow`** and driving $U_3(B) = -0.8675$ and $U_3(N) = -0.30625$ negative. On the Avenue ($A$), `slow` is strictly better in both immediate cost and expected outcome, so $\\pi(A) = \\text{slow}$ in both cases.',
        },
      ],
    },

    // =========================================================================
    // QUESTION 3: LOCAL SEARCH & GENETIC ALGORITHMS
    // =========================================================================
    {
      id: 'jan2026-q3',
      number: 'Question 3',
      title: 'Deceptive Trap Function: Hill Climbing & Tournament Selection (n = 5)',
      points: '2.25 pts',
      topics: ['Binary Representation', 'Bit-Flip Neighborhood', 'Steepest-Ascent Hill Climbing', 'Local vs Global Optimum', 'Tournament Selection'],
      unitIds: ['unit-6', 'unit-7', 'unit-8'],
      statement:
        'Solutions are represented by bit strings $x \\in \\{0, 1\\}^5$ ($n = 5$). We want to **maximize** $f(x)$, defined as $f(x) = \\#\\text{ones}(x)$ if $1 \\le \\#\\text{ones}(x) \\le n - 1$, $f(x) = n = 5$ if $\\#\\text{ones}(x) = 0$, and $f(x) = 0$ if $\\#\\text{ones}(x) = n$.',
      subQuestions: [
        {
          id: 'jan2026-q3a',
          label: '(a)',
          prompt:
            'Apply Hill Climbing from x₀ = (10100) using the standard binary neighborhood. Show the process and result in detail. What conditions should hold for x₀ to guarantee Hill Climbing finds the global optimum?',
          steps: [
            {
              title: 'Landscape Analysis & Standard Binary Neighborhood',
              methodUsed: 'Fitness Landscape & 1-Bit-Flip Neighborhood',
              unitRef: 'unit-7',
              explanation:
                'For binary strings of length $n = 5$, the standard neighborhood $N(x)$ consists of all **5 configurations obtained by flipping 1 bit** (Hamming distance 1). The function $f(x)$ depends only on $k = \\#\\text{ones}(x)$: $f(k=0) = 5$ (**unique global maximum** at `00000`), $f(1) = 1$, $f(2) = 2$, $f(3) = 3$, $f(4) = 4$ (5 **local maxima**), and $f(5) = 0$ (global minimum at `11111`). Standard UCLM Hill Climbing is **best-improvement (steepest ascent)**: evaluate all 5 neighbors and move to a strictly better highest-scoring neighbor.',
              result: 'Global optimum is (00000) with f = 5; all 5 strings with four 1s are local optima with f = 4.',
            },
            {
              title: 'Hill Climbing Trace Starting from x₀ = (10100)',
              methodUsed: 'Steepest-Ascent Hill Climbing',
              unitRef: 'unit-7',
              explanation:
                'Starting at $x_0 = (10100)$ ($\\#\\text{ones} = 2$, $f = 2$), each iteration evaluates all 5 single-bit flips. Any tied best neighbor with $f = 3$ (then $f = 4$) leads to the same trapped outcome (we break ties by picking the leftmost flipped bit):',
              table: {
                caption: 'Steepest-Ascent Hill Climbing Trace from x₀ = (10100)',
                headers: ['Iter', 'Current x', 'f(x)', 'All 5 Neighbors N(x) & Scores', 'Best Neighbor Selected'],
                rows: [
                  ['0', '(10100)', '2', '(00100):1, (11100):3, (10000):1, (10110):3, (10101):3', '(11100) with f = 3 > 2'],
                  ['1', '(11100)', '3', '(01100):2, (10100):2, (11000):2, (11110):4, (11101):4', '(11110) with f = 4 > 3'],
                  ['2', '(11110)', '4', '(01110):3, (10110):3, (11010):3, (11100):3, (11111):0', 'None improves (max = 3 < 4) → STOP'],
                ],
                highlightLastRow: true,
              },
              result: 'Terminates at local optimum (11110) (or any 4-one configuration) with f = 4 < 5.',
            },
            {
              title: 'Necessary & Sufficient Condition on x₀ for Global Optimality',
              methodUsed: 'Basin of Attraction Analysis',
              unitRef: 'unit-7',
              explanation:
                'Analyze every possible initial number of ones $k = \\#\\text{ones}(x_0)$:\n' +
                '- **$k = 0$ (`00000`)**: Already at global optimum ($f = 5$); all 5 neighbors have $f = 1 < 5$ → stops immediately at `00000`.\n' +
                '- **$k = 1$** (e.g., `10000`, $f = 1$): Has **1 neighbor** with $k = 0$ (`00000`, $f = 5$) and 4 neighbors with $k = 2$ ($f = 2$). Best-improvement HC strictly prefers $f = 5 > 2$ → jumps straight to `00000`!\n' +
                '- **$k = 2, 3, 4$**: All neighbors have $k - 1$ or $k + 1$, so steepest ascent climbs uphill toward $k = 4$ ($f = 4$) and gets trapped.\n' +
                '- **$k = 5$ (`11111`, $f = 0$)**: All 5 neighbors have $k = 4$ ($f = 4$) → moves to a $k = 4$ local optimum and gets trapped.\n' +
                'Therefore, steepest-ascent Hill Climbing is guaranteed to reach the global optimum `00000` iff **$\\#\\text{ones}(x_0) \\le 1$** (i.e., $x_0$ has 0 or 1 ones — 6 out of $2^5 = 32$ configurations). *(Note: under First-Improvement HC, even $k = 1$ is not guaranteed unless the `1`-bit is flipped first, so only $x_0 = (00000)$ would be guaranteed.)*',
              result: 'Guaranteed iff #ones(x₀) ≤ 1 (0 or 1 ones) under standard steepest-ascent HC.',
            },
          ],
          finalAnswer:
            'Starting from $x_0 = (10100)$ ($f = 2$), steepest-ascent Hill Climbing moves $(10100) \\rightarrow (11100)$ ($f = 3$) $\\rightarrow (11110)$ ($f = 4$) and **stops at a local optimum** with $f = 4$ (all neighbors have score $3$ or $0$). To **guarantee** reaching the global optimum $(00000)$ ($f = 5$), the initial configuration must satisfy **$\\#\\text{ones}(x_0) \\le 1$** (at most one bit set to `1`).',
        },
        {
          id: 'jan2026-q3b',
          label: '(b)',
          prompt:
            'For population Pᵢ = {i₁=(10000), i₂=(11000), i₃=(11100), i₄=(11110)}, determine the exact selection probability of each individual under tournament selection with tournament size k = 2.',
          steps: [
            {
              title: 'Evaluate Fitness of Each Individual',
              methodUsed: 'Fitness Evaluation',
              unitRef: 'unit-8',
              explanation:
                'All four individuals have strictly increasing fitness values (no ties): $f(i_1) = 1 < f(i_2) = 2 < f(i_3) = 3 < f(i_4) = 4$. Thus in any tournament pair, the individual with the larger index always wins.',
              result: 'f(i₁)=1, f(i₂)=2, f(i₃)=3, f(i₄)=4.',
            },
            {
              title: 'Exact Probabilities (With Replacement vs. Without Replacement)',
              methodUsed: 'Combinatorial Probability for Tournament Selection (k = 2)',
              unitRef: 'unit-8',
              formula:
                'P_{\\text{with repl.}}(i_r) = \\frac{2r - 1}{N^2}, \\qquad P_{\\text{without repl.}}(i_r) = \\frac{r - 1}{\\binom{N}{2}}',
              explanation:
                'In **standard tournament selection with replacement** (each of the $k = 2$ slots is drawn independently and uniformly from the $N = 4$ individuals, giving $N^2 = 16$ equally likely ordered pairs $(a, b)$): individual $i_r$ (rank $r \\in \\{1, 2, 3, 4\\}$ from worst to best) wins whenever the pair consists of $(i_r, i_r)$ or $i_r$ paired with any strictly worse individual in either order, giving $1 + 2(r - 1) = 2r - 1$ winning pairs out of 16.\n' +
                'If the $k = 2$ tournament participants are drawn **without replacement** ($\\binom{4}{2} = 6$ distinct pairs), $i_r$ wins only against the $r - 1$ strictly worse individuals (so the worst individual $i_1$ can never win, $P(i_1) = 0$). Both cases are detailed below:',
              table: {
                caption: 'Exact Tournament Selection Probabilities (N = 4, k = 2)',
                headers: ['Individual', 'Fitness f', 'Winning Ordered Pairs (With Replacement, /16)', 'P (With Repl.)', 'Winning Distinct Pairs (Without Repl., /6)', 'P (Without Repl.)'],
                rows: [
                  ['i₁ = (10000)', '1', '(i₁, i₁)  [1 pair]', '1/16 = 0.0625 (6.25%)', 'None  [0 pairs]', '0/6 = 0.0000 (0.00%)'],
                  ['i₂ = (11000)', '2', '(i₂, i₁), (i₁, i₂), (i₂, i₂)  [3 pairs]', '3/16 = 0.1875 (18.75%)', '{i₂, i₁}  [1 pair]', '1/6 ≈ 0.1667 (16.67%)'],
                  ['i₃ = (11100)', '3', '(i₃, i₁), (i₁, i₃), (i₃, i₂), (i₂, i₃), (i₃, i₃)  [5 pairs]', '5/16 = 0.3125 (31.25%)', '{i₃, i₁}, {i₃, i₂}  [2 pairs]', '2/6 ≈ 0.3333 (33.33%)'],
                  ['i₄ = (11110)', '4', 'All pairs containing i₄  [7 pairs]', '7/16 = 0.4375 (43.75%)', '{i₄, i₁}, {i₄, i₂}, {i₄, i₃}  [3 pairs]', '3/6 = 0.5000 (50.00%)'],
                ],
              },
              result: 'With replacement: (1/16, 3/16, 5/16, 7/16). Without replacement: (0, 1/6, 2/6, 3/6).',
            },
          ],
          finalAnswer:
            'With $f(i_1) = 1, f(i_2) = 2, f(i_3) = 3, f(i_4) = 4$ and $k = 2$:\n' +
            '- **Sampling with replacement (standard, 16 ordered pairs):** $P(i_1) = \\frac{1}{16} = 0.0625$, $P(i_2) = \\frac{3}{16} = 0.1875$, $P(i_3) = \\frac{5}{16} = 0.3125$, $P(i_4) = \\frac{7}{16} = 0.4375$ (sum $= 1$).\n' +
            '- *(If sampling without replacement within each tournament, 6 pairs: $P(i_1) = 0$, $P(i_2) = \\frac{1}{6}$, $P(i_3) = \\frac{2}{6} = \\frac{1}{3}$, $P(i_4) = \\frac{3}{6} = \\frac{1}{2}$.)*',
        },
      ],
    },

    // =========================================================================
    // QUESTION 4: DECISION TREE & PRUNING
    // =========================================================================
    {
      id: 'jan2026-q4',
      number: 'Question 4',
      title: 'Decision Tree Learning & Laplace Pruning (WindMillMaint)',
      points: '2.00 pts',
      topics: ['ConstructTree (Classification Error)', 'Tie-Breaking Rules', 'Bottom-Up Laplace Post-Pruning', 'Instance Classification'],
      unitIds: ['unit-10'],
      statement:
        'WindMillMaint provides 16 training instances with predictor attributes `Temperature` ∈ {Normal, High}, `Vibration` ∈ {Low, Medium, High}, `Sound` ∈ {Normal, Abnormal}, and `Maintenance` ∈ {Yes, No} to predict `Failure` ∈ {Yes, No}. Leaf notation must be $(a, b)$ where $a$ = Yes count and $b$ = No count. Attribute ties prefer fewer values (fewer rules) and different consequents, then alphabetical order (`Maintenance, Sound, Temperature, Vibration`). Leaf `(Yes, No)` ties break in favor of **No**.',
      dataTables: [
        {
          caption: 'WindMillMaint Training Dataset (N = 16: 8 Yes, 8 No)',
          headers: ['ID', 'Temperature', 'Vibration', 'Sound', 'Maintenance', 'Failure'],
          rows: [
            ['1', 'Normal', 'Low', 'Abnormal', 'Yes', 'No'],
            ['2', 'Normal', 'Low', 'Abnormal', 'No', 'No'],
            ['3', 'Normal', 'Low', 'Normal', 'Yes', 'No'],
            ['4', 'Normal', 'Low', 'Normal', 'No', 'No'],
            ['5', 'Normal', 'Medium', 'Abnormal', 'Yes', 'No'],
            ['6', 'Normal', 'Medium', 'Normal', 'Yes', 'No'],
            ['7', 'High', 'Low', 'Normal', 'Yes', 'No'],
            ['8', 'High', 'Low', 'Normal', 'No', 'No'],
            ['9', 'Normal', 'High', 'Normal', 'No', 'Yes'],
            ['10', 'Normal', 'Medium', 'Normal', 'No', 'Yes'],
            ['11', 'High', 'Low', 'Abnormal', 'Yes', 'Yes'],
            ['12', 'High', 'Low', 'Abnormal', 'No', 'Yes'],
            ['13', 'High', 'Medium', 'Abnormal', 'Yes', 'Yes'],
            ['14', 'High', 'Medium', 'Abnormal', 'No', 'Yes'],
            ['15', 'High', 'High', 'Abnormal', 'Yes', 'Yes'],
            ['16', 'High', 'High', 'Abnormal', 'No', 'Yes'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jan2026-q4a',
          label: '(a)',
          prompt: 'Build the decision tree using the recursive algorithm studied in class (Classification Error), with full calculations and leaf annotations (a, b).',
          steps: [
            {
              title: 'Root Node Split Evaluation (N = 16: 8 Yes, 8 No)',
              methodUsed: 'Greedy Top-Down Split by Classification Error',
              unitRef: 'unit-10',
              formula: '\\text{Error}(T, A) = \\frac{1}{|T|} \\sum_{v \\in \\text{Val}(A)} \\text{err}(T_v)',
              explanation:
                'Evaluate every attribute on all 16 examples. `Temperature` and `Vibration` both achieve the minimum error of **4/16 (25.0%)**. Applying the tie-breaking rule: both produce rules with different consequents, but **`Temperature` has only 2 values (2 rules)** vs. `Vibration` with 3 values (3 rules), so **`Temperature`** is selected as the root!',
              table: {
                caption: 'Root Node Attribute Evaluation (N = 16)',
                headers: ['Attribute', 'Branch Breakdown (Yes, No) → Pred [err]', 'Total Error', '# Values'],
                rows: [
                  ['Temperature ★', 'Normal: (2,6)→No [2]; High: (6,2)→Yes [2]', '4/16 (25.0%)', '2 (wins tie!)'],
                  ['Vibration', 'Low: (2,6)→No [2]; Medium: (3,2)→Yes [2]; High: (3,0)→Yes [0]', '4/16 (25.0%)', '3'],
                  ['Sound', 'Normal: (2,5)→No [2]; Abnormal: (6,3)→Yes [3]', '5/16 (31.25%)', '2'],
                  ['Maintenance', 'Yes: (3,5)→No [3]; No: (5,3)→Yes [3]', '6/16 (37.5%)', '2'],
                ],
                highlightLastRow: false,
              },
              result: 'Root = Temperature. Recurse on Temperature = Normal (8 ex.) and Temperature = High (8 ex.).',
            },
            {
              title: 'Branch Temperature = Normal (IDs 1–6, 9, 10 → 2 Yes, 6 No)',
              methodUsed: 'Recursive Split Evaluation',
              unitRef: 'unit-10',
              explanation:
                'Remaining attributes: `{Vibration, Sound, Maintenance}`. Evaluate each on the 8 examples with `Temperature = Normal`:',
              table: {
                caption: 'Attribute Evaluation for Temperature = Normal (N = 8)',
                headers: ['Attribute', 'Branch Breakdown (Yes, No) → Pred [err]', 'Total Error'],
                rows: [
                  ['Vibration ★', 'Low: (0,4)→No [0]; Medium: (1,2)→No [1]; High: (1,0)→Yes [0]', '1/8 (12.5%)'],
                  ['Maintenance', 'Yes: (0,4)→No [0]; No: (2,2)→No [2]', '2/8 (25.0%)'],
                  ['Sound', 'Normal: (2,3)→No [2]; Abnormal: (0,3)→No [0]', '2/8 (25.0%)'],
                ],
              },
              result: 'Select Vibration. Low → Leaf No (0, 4); High → Leaf Yes (1, 0); Medium → recurse on IDs {5, 6, 10}.',
            },
            {
              title: 'Sub-branch Temperature = Normal ∧ Vibration = Medium (IDs 5, 6, 10 → 1 Yes, 2 No)',
              methodUsed: 'Recursive Split Evaluation',
              unitRef: 'unit-10',
              explanation:
                'Remaining attributes: `{Sound, Maintenance}` on IDs `{5 (Abnormal, Yes, No), 6 (Normal, Yes, No), 10 (Normal, No, Yes)}`:\n' +
                '- **`Maintenance`**: `Yes` → `(0, 2) → No [0]`; `No` → `(1, 0) → Yes [0]` ⇒ **Error = 0/3 (0%)**.\n' +
                '- `Sound`: `Normal` → `(1, 1) → No [1]` (tie favors No); `Abnormal` → `(0, 1) → No [0]` ⇒ Error = 1/3 (33.3%).\n' +
                'Select **`Maintenance`**: both branches are pure leaves!',
              result: 'Select Maintenance: Yes → Leaf No (0, 2); No → Leaf Yes (1, 0).',
            },
            {
              title: 'Branch Temperature = High (IDs 7, 8, 11–16 → 6 Yes, 2 No)',
              methodUsed: 'Recursive Split Evaluation',
              unitRef: 'unit-10',
              explanation:
                'Remaining attributes: `{Vibration, Sound, Maintenance}` on the 8 examples with `Temperature = High`:',
              table: {
                caption: 'Attribute Evaluation for Temperature = High (N = 8)',
                headers: ['Attribute', 'Branch Breakdown (Yes, No) → Pred [err]', 'Total Error'],
                rows: [
                  ['Sound ★', 'Normal: (0,2)→No [0]; Abnormal: (6,0)→Yes [0]', '0/8 (0.0%)'],
                  ['Maintenance', 'Yes: (3,1)→Yes [1]; No: (3,1)→Yes [1]', '2/8 (25.0%)'],
                  ['Vibration', 'Low: (2,2)→No [2]; Medium: (2,0)→Yes [0]; High: (2,0)→Yes [0]', '2/8 (25.0%)'],
                ],
              },
              diagram:
                'Complete Induced Decision Tree (leaf counts = (Yes, No)):\n' +
                '                [Temperature]\n' +
                '               /             \\\n' +
                '         Normal               High\n' +
                '           /                     \\\n' +
                '     [Vibration]                [Sound]\n' +
                '     /    |     \\               /      \\\n' +
                '  Low  Medium   High        Normal   Abnormal\n' +
                '  /      |        \\           /          \\\n' +
                'No     [Maint.]   Yes       No          Yes\n' +
                '(0,4)   /   \\    (1,0)     (0,2)       (6,0)\n' +
                '      Yes    No\n' +
                '      /       \\\n' +
                '    No        Yes\n' +
                '   (0,2)     (1,0)',
              result: 'Select Sound: Normal → Leaf No (0, 2); Abnormal → Leaf Yes (6, 0). Training accuracy = 16/16 (100%).',
            },
          ],
          finalAnswer:
            'The learned tree has root **`Temperature`**: under `Normal`, split on **`Vibration`** (`Low → No (0,4)`, `High → Yes (1,0)`, `Medium → Maintenance` with `Yes → No (0,2)` and `No → Yes (1,0)`); under `High`, split on **`Sound`** (`Normal → No (0,2)`, `Abnormal → Yes (6,0)`). Total: 4 internal nodes, 6 pure leaves, 0% training error.',
        },
        {
          id: 'jan2026-q4b',
          label: '(b)',
          prompt: 'Apply in detail the pruning process to the tree obtained in the previous section.',
          steps: [
            {
              title: 'Bottom-Up Laplace Error Formula',
              methodUsed: 'Sub-Tree Replacement with Laplace Error Estimate',
              unitRef: 'unit-10',
              formula:
                'E_{\\text{leaf}}(\\text{Node}) = \\frac{N - n + k - 1}{N + k} = \\frac{N - n + 1}{N + 2} \\quad (k = 2), \\qquad E_{\\text{sub}}(u) = \\sum_{j} \\frac{N_j}{N_u} E(j)',
              explanation:
                'Traverse internal nodes **bottom-up** (deepest sub-trees first). A sub-tree $u$ is pruned (replaced by a single majority-class leaf) iff $E_{\\text{leaf}}(u) \\le E_{\\text{sub}}(u)$. Here $k = 2$ classes (`Yes`, `No`).',
            },
            {
              title: 'Step 1 (Depth 2): Sub-tree Maintenance under (Temp=Normal, Vib=Medium)',
              methodUsed: 'Laplace Pruning Check',
              unitRef: 'unit-10',
              calculation:
                'Leaf Yes (0, 2): N=2, n=2 => E = (2 - 2 + 1)/(2 + 2) = 1/4 = 0.2500\n' +
                'Leaf No  (1, 0): N=1, n=1 => E = (1 - 1 + 1)/(1 + 2) = 1/3 ≈ 0.3333\n' +
                'E_sub(Maintenance) = (2/3)(1/4) + (1/3)(1/3) = 1/6 + 1/9 = 5/18 ≈ 0.2778\n' +
                'Collapsed leaf No (1, 2): N=3, n=2 => E_leaf = (3 - 2 + 1)/(3 + 2) = 2/5 = 0.4000',
              explanation:
                'Since $E_{\\text{leaf}} = 0.4000 > E_{\\text{sub}} = 0.2778$, we **DO NOT PRUNE** `Maintenance`. Its backed-up error $E = 5/18 \\approx 0.2778$ propagates upward.',
              result: 'DO NOT PRUNE Maintenance (0.4000 > 0.2778).',
            },
            {
              title: 'Step 2 (Depth 1): Sub-tree Vibration (Temp=Normal) & Sub-tree Sound (Temp=High)',
              methodUsed: 'Laplace Pruning Check',
              unitRef: 'unit-10',
              calculation:
                '--- Sub-tree Vibration (N = 8, counts (2, 6)) ---\n' +
                '  Low (0, 4):     N=4, n=4 => E = 1/6 ≈ 0.1667\n' +
                '  Medium (1, 2):  N=3, unpruned => E = 5/18 ≈ 0.2778\n' +
                '  High (1, 0):    N=1, n=1 => E = 1/3 ≈ 0.3333\n' +
                '  E_sub(Vibration) = (4/8)(1/6) + (3/8)(5/18) + (1/8)(1/3)\n' +
                '                   = 1/12 + 5/48 + 1/24 = 11/48 ≈ 0.2292\n' +
                '  Collapsed leaf No (2, 6): N=8, n=6 => E_leaf = (8 - 6 + 1)/(8 + 2) = 3/10 = 0.3000\n\n' +
                '--- Sub-tree Sound (N = 8, counts (6, 2)) ---\n' +
                '  Normal (0, 2):   N=2, n=2 => E = 1/4 = 0.2500\n' +
                '  Abnormal (6, 0): N=6, n=6 => E = 1/8 = 0.1250\n' +
                '  E_sub(Sound) = (2/8)(1/4) + (6/8)(1/8) = 1/16 + 3/32 = 5/32 = 0.15625\n' +
                '  Collapsed leaf Yes (6, 2): N=8, n=6 => E_leaf = (8 - 6 + 1)/(8 + 2) = 3/10 = 0.3000',
              explanation:
                'For `Vibration`: $E_{\\text{leaf}} = 0.3000 > 0.2292 \\implies$ **DO NOT PRUNE**.\n' +
                'For `Sound`: $E_{\\text{leaf}} = 0.3000 > 0.15625 \\implies$ **DO NOT PRUNE**.',
              result: 'DO NOT PRUNE Vibration (0.3000 > 0.2292) or Sound (0.3000 > 0.15625).',
            },
            {
              title: 'Step 3 (Depth 0): Root Sub-tree Temperature',
              methodUsed: 'Laplace Pruning Check',
              unitRef: 'unit-10',
              calculation:
                'Normal (2, 6): N=8, unpruned => E = 11/48 ≈ 0.2292\n' +
                'High   (6, 2): N=8, unpruned => E = 5/32  = 0.15625\n' +
                'E_sub(Temperature) = (8/16)(11/48) + (8/16)(5/32) = 11/96 + 5/64 = 37/192 ≈ 0.1927\n' +
                'Collapsed leaf No (8, 8): N=16, n=8 => E_leaf = (16 - 8 + 1)/(16 + 2) = 9/18 = 0.5000',
              explanation:
                'Since $E_{\\text{leaf}} = 0.5000 > E_{\\text{sub}} = 0.1927$, the root is **NOT pruned**.',
              table: {
                caption: 'Summary of Bottom-Up Laplace Pruning Decisions',
                headers: ['Sub-tree (Path)', 'Counts (Y, N)', 'E_sub-tree', 'E_leaf', 'E_leaf ≤ E_sub?', 'Decision'],
                rows: [
                  ['Maintenance (Norm → Med)', '(1, 2)', '5/18 ≈ 0.2778', '2/5 = 0.4000', 'No', 'Keep'],
                  ['Vibration (Norm)', '(2, 6)', '11/48 ≈ 0.2292', '3/10 = 0.3000', 'No', 'Keep'],
                  ['Sound (High)', '(6, 2)', '5/32 = 0.1563', '3/10 = 0.3000', 'No', 'Keep'],
                  ['Temperature (Root)', '(8, 8)', '37/192 ≈ 0.1927', '9/18 = 0.5000', 'No', 'Keep'],
                ],
              },
              result: 'No sub-tree is pruned; the final pruned tree is identical to the tree from part (a).',
            },
          ],
          finalAnswer:
            'After evaluating every internal node bottom-up using Laplace error estimation ($k = 2$), $E_{\\text{leaf}} > E_{\\text{sub-tree}}$ at every single node (`Maintenance`: $0.4000 > 0.2778$; `Vibration`: $0.3000 > 0.2292$; `Sound`: $0.3000 > 0.1563$; `Temperature`: $0.5000 > 0.1927$). Therefore, **no node is pruned** and the tree remains unchanged.',
        },
        {
          id: 'jan2026-q4c',
          label: '(c)',
          prompt: 'Apply the decision tree to the three new situations; show their classification and the path followed.',
          steps: [
            {
              title: 'Trace Each New Situation Root-to-Leaf',
              methodUsed: 'Decision Tree Inference',
              unitRef: 'unit-10',
              explanation:
                'Follow the unique branch matching each instance\'s attribute values from the root (`Temperature`) to a leaf:',
              table: {
                caption: 'Classification of the Three Test Situations',
                headers: ['#', 'Temp', 'Vib', 'Sound', 'Maint', 'Decision Path Followed', 'Leaf Reached', 'Predicted Failure'],
                rows: [
                  ['1', 'High', 'Medium', 'Normal', 'No', 'Temperature=High → Sound=Normal', 'No (0, 2)', 'No'],
                  ['2', 'Normal', 'High', 'Abnormal', 'Yes', 'Temperature=Normal → Vibration=High', 'Yes (1, 0)', 'Yes'],
                  ['3', 'Normal', 'Medium', 'Normal', 'No', 'Temperature=Normal → Vibration=Medium → Maintenance=No', 'Yes (1, 0)', 'Yes'],
                ],
              },
              result: 'Predictions: 1 → No, 2 → Yes, 3 → Yes.',
            },
          ],
          finalAnswer:
            '1. `(High, Medium, Normal, No)` → **Failure = No** (via `Temperature=High → Sound=Normal`).\n' +
            '2. `(Normal, High, Abnormal, Yes)` → **Failure = Yes** (via `Temperature=Normal → Vibration=High`).\n' +
            '3. `(Normal, Medium, Normal, No)` → **Failure = Yes** (via `Temperature=Normal → Vibration=Medium → Maintenance=No`).',
        },
      ],
    },

    // =========================================================================
    // QUESTION 5: ALPHA-BETA PRUNING
    // =========================================================================
    {
      id: 'jan2026-q5',
      number: 'Question 5',
      title: 'Minimax with Alpha-Beta Pruning (3-Ply Ternary Game Tree)',
      points: '1.00 pt',
      topics: ['Minimax', 'Alpha-Beta Pruning', 'Non-Strict Cutoff (α ≥ β)', 'Ungenerated Node Count'],
      unitIds: ['unit-4'],
      statement:
        'Consider the 3-ply game tree between MAX (square) and MIN (circle) in Figure 2, with 27 terminal leaf utilities (total of $1 + 3 + 9 + 27 = 40$ nodes). Apply Minimax with alpha-beta pruning, detail the process and result, and indicate how many nodes are not generated thanks to pruning.',
      figures: [
        {
          src: '/figures/exams/jan2026_q5_gametree.png',
          caption:
            'Figure 2 (rotated upright for readability): 3-ply ternary game tree with Root MAX (square), Level-1 MIN (M1–M3), Level-2 MAX (X1–X9), and 27 leaf utilities.',
        },
      ],
      subQuestions: [
        {
          id: 'jan2026-q5a',
          label: 'Solution',
          prompt: 'Apply Alpha-Beta pruning left-to-right, show the minimax value and chosen move, and count all ungenerated nodes.',
          steps: [
            {
              title: 'UCLM Alpha-Beta Pruning Convention',
              methodUsed: 'Alpha-Beta Search (Non-Strict Cutoff)',
              unitRef: 'unit-4',
              formula: '\\text{MAX: } \\alpha \\leftarrow \\max(\\alpha, v),\\; \\text{prune if } \\alpha \\ge \\beta \\qquad | \\qquad \\text{MIN: } \\beta \\leftarrow \\min(\\beta, v),\\; \\text{prune if } \\alpha \\ge \\beta',
              explanation:
                'Label the 3 Level-1 MIN nodes `M1, M2, M3`, the 9 Level-2 MAX nodes `X1..X9`, and the 27 leaves `L1..L27` left-to-right. Start at Root MAX with $(\\alpha, \\beta) = (-\\infty, +\\infty)$. Crucially, UCLM Lesson 4 uses the **non-strict pruning condition $\\alpha \\ge \\beta$** (equal bounds DO prune!).',
            },
            {
              title: 'Subtree M1 (Left Branch) → Value = 2',
              methodUsed: 'Depth-First Alpha-Beta Trace',
              unitRef: 'unit-4',
              explanation:
                '- **`X1` ($\\alpha=-\\infty, \\beta=+\\infty$)**: visits `2`, `-7`, `-10` ⇒ $v(X_1) = 2$. Back to `M1`: $v(M_1) = 2$, $\\beta = 2$.\n' +
                '- **`X2` ($\\alpha=-\\infty, \\beta=2$)**: visits `14` ⇒ $v = 14$, $\\alpha = 14 \\ge \\beta = 2$ ⇒ **β-PRUNE!** Skips 2 leaves: **`19, 13`**.\n' +
                '- **`X3` ($\\alpha=-\\infty, \\beta=2$)**: visits `-7`, `-14`, `3` ⇒ $v(X_3) = 3$. Back to `M1`: $v(M_1) = \\min(2, 14, 3) = 2$.\n' +
                '- Back to **Root MAX**: $v(\\text{Root}) = 2$, **$\\alpha = 2$**.',
              result: 'M1 = 2; Root α updated to 2; 2 leaves pruned (19, 13).',
            },
            {
              title: 'Subtree M2 (Middle Branch) → Value = −5 (α-Prunes Entire Subtree X6!)',
              methodUsed: 'Depth-First Alpha-Beta Trace',
              unitRef: 'unit-4',
              explanation:
                'Enter `M2` with $(\\alpha = 2, \\beta = +\\infty)$:\n' +
                '- **`X4` ($\\alpha=2, \\beta=+\\infty$)**: visits `11`, `-4`, `17` ⇒ $v(X_4) = 17$. Back to `M2`: $v(M_2) = 17$, $\\beta = 17$.\n' +
                '- **`X5` ($\\alpha=2, \\beta=17$)**: visits `-5`, `-10`, `-12` ⇒ $v(X_5) = -5$. Back to `M2`: $v(M_2) = -5$, $\\beta = -5$. Now **$\\alpha = 2 \\ge \\beta = -5$** ⇒ **α-PRUNE at `M2`!**\n' +
                '- Entire subtree **`X6`** (1 internal MAX node + 3 leaves `-15, -12, 10` = **4 nodes**) is **NOT generated**!\n' +
                '- Back to **Root MAX**: $v(\\text{Root}) = \\max(2, -5) = 2$, $\\alpha = 2$.',
              result: 'M2 = −5; α-prunes X6 + 3 leaves (4 ungenerated nodes).',
            },
            {
              title: 'Subtree M3 (Right Branch) → Value = 3 (Optimal Move!)',
              methodUsed: 'Depth-First Alpha-Beta Trace',
              unitRef: 'unit-4',
              explanation:
                'Enter `M3` with $(\\alpha = 2, \\beta = +\\infty)$:\n' +
                '- **`X7` ($\\alpha=2, \\beta=+\\infty$)**: visits `-19`, `3`, `-12` ⇒ $v(X_7) = 3$. Back to `M3`: $v(M_3) = 3$, $\\beta = 3$.\n' +
                '- **`X8` ($\\alpha=2, \\beta=3$)**: visits `-20`, `5` ⇒ $v = 5$, $\\alpha = 5 \\ge \\beta = 3$ ⇒ **β-PRUNE!** Skips 1 leaf: **`6`**.\n' +
                '- **`X9` ($\\alpha=2, \\beta=3$)**: visits `-8`, `3` ⇒ $v = 3$, $\\alpha = 3 \\ge \\beta = 3$ (**non-strict equality!**) ⇒ **β-PRUNE!** Skips 1 leaf: **`8`**.\n' +
                '- Back to `M3`: $v(M_3) = \\min(3, 5, 3) = 3$. Back to **Root MAX**: $v(\\text{Root}) = \\max(2, -5, 3) = \\mathbf{3}$ (chooses right branch **`M3`**).',
              diagram:
                'Annotated Alpha-Beta Game Tree (✂ = pruned / not generated):\n' +
                '                              [ROOT MAX: v=3, α=3]\n' +
                '               /                       |                        \\\n' +
                '         (M1 MIN: v=2)           (M2 MIN: v=-5)            (M3 MIN: v=3) ★\n' +
                '        /      |      \\          /      |      \\           /      |      \\\n' +
                '    [X1:2] [X2:≥14] [X3:3]   [X4:17] [X5:-5]  ✂[X6]    [X7:3] [X8:≥5] [X9:≥3]\n' +
                '    / | \\   /  |  \\  / | \\    / | \\   / | \\   / | \\    / | \\   / | \\   / | \\\n' +
                '   2 -7 -10 14 ✂19 ✂13 -7 -14 3 11 -4 17 -5 -10 -12 ✂-15 ✂-12 ✂10 -19 3 -12 -20 5 ✂6 -8 3 ✂8\n' +
                '\n' +
                'Pruned nodes: 1 internal MAX node (X6) + 7 leaf nodes (19, 13, -15, -12, 10, 6, 8) = 8 nodes NOT generated.',
              table: {
                caption: 'Summary of Pruned (Ungenerated) Nodes',
                headers: ['Pruning Site', 'Condition Triggered', 'Internal Nodes Skipped', 'Leaf Nodes Skipped', 'Total Skipped'],
                rows: [
                  ['MAX X2', 'α = 14 ≥ β = 2', '0', '2 (19, 13)', '2'],
                  ['MIN M2', 'α = 2 ≥ β = −5', '1 (X6)', '3 (−15, −12, 10)', '4'],
                  ['MAX X8', 'α = 5 ≥ β = 3', '0', '1 (6)', '1'],
                  ['MAX X9', 'α = 3 ≥ β = 3', '0', '1 (8)', '1'],
                  ['TOTAL', '—', '1 internal node', '7 leaf nodes', '8 nodes (32/40 generated)'],
                ],
                highlightLastRow: true,
              },
              result: 'Root Minimax value = 3 (Right branch M3); 8 nodes not generated (1 internal + 7 leaves).',
            },
          ],
          finalAnswer:
            'The root MAX minimax value is **3**, achieved by selecting the **right branch ($M_3$)** (branch values: $M_1 = 2$, $M_2 = -5$, $M_3 = 3$). Thanks to alpha-beta pruning (using the course\'s $\\alpha \\ge \\beta$ rule), **8 nodes are not generated** out of 40 total nodes: **1 internal MAX node (`X6`)** and **7 leaf nodes** (`19, 13, -15, -12, 10, 6, 8`), so only 32 nodes are generated.',
        },
      ],
    },
  ],
};

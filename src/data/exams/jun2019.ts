import { ProblemCollection } from '../../types';

export const EXAM_JUN_2019: ProblemCollection = {
  id: 'exam-jun-2019',
  kind: 'exam',
  title: 'Official Exam — June 2019',
  subtitle: 'Intelligent Systems (2018/2019) · 14 June 2019',
  year: '2019',
  sourceFile: 'junio2019.pdf',
  languageNote:
    'Original exam in Spanish (junio2019.pdf) — translated & solved in English',
  description:
    'Five-question final exam covering Tree-Search (DFS infinite-loop trap, BFS, A*, heuristic scaling), Alpha-Beta pruning on a 27-leaf game tree, deterministic maze MDP Value Iteration, Multiple Knapsack GA formulation, and crop-irrigation decision tree induction.',
  problems: [
    // =========================================================================
    // PROBLEM 1 — Undirected Graph Tree-Search
    // =========================================================================
    {
      id: 'jun2019-q1',
      number: 'Q1',
      title: 'Undirected Graph Tree-Search: DFS, BFS, A* & Heuristic Scaling',
      points: '2.5 points',
      topics: ['Tree-Search', 'DFS', 'BFS', 'A*', 'Admissibility'],
      unitIds: ['unit-2', 'unit-3'],
      statement:
        'Consider the **undirected** graph given in the table below, where `S` is the initial state and `G` is the goal state, along with heuristic values $h(n)$ for each node. Successors are generated in **alphabetical order** and standard class conventions apply (goal test at extraction, ties broken by the **oldest** node). Notice that parts (a), (b), and (c) specifically request **Tree-Search** (*en árboles*, with NO closed/explored set!).',
      dataTables: [
        {
          caption: 'Undirected Edge Costs & Node Heuristic Values h(n)',
          headers: ['Undirected Edge', 'Cost', 'Node', 'h(node)'],
          rows: [
            ['S – A', '2', 'S', '6'],
            ['S – B', '1', 'A', '3'],
            ['S – D', '4', 'B', '4'],
            ['A – C', '4', 'C', '1'],
            ['B – D', '5', 'D', '2'],
            ['C – D', '1', 'G', '0'],
            ['C – G', '2', '—', '—'],
            ['D – G', '5', '—', '—'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jun2019-q1a',
          label: 'Part (a)',
          prompt:
            'Apply Depth-First Search **Tree-Search** (*en árboles*). Report the solution, cost, and number of expanded, generated, and explored nodes with an annotated search tree.',
          steps: [
            {
              title: 'Trace DFS Tree-Search and identify the infinite loop',
              methodUsed: 'DFS Tree-Search (No Explored Set)',
              unitRef: 'unit-2',
              explanation:
                'Because the graph is **undirected** and the algorithm is **Tree-Search** (no `explored` list!), expanding any node regenerates its parent as a valid successor. Following UCLM\'s standard alphabetical-first DFS order:\n1. Expand `S1` ($d=0$) $\\to$ `A2`, `B3`, `D4`.\n2. Extract deepest/oldest `A2` ($d=1$) $\\to$ `C5`, `S6`.\n3. Extract `C5` ($d=2$) $\\to$ `A7`, `D8`, `G9`. (Note: goal `G9` is generated, **not** yet extracted!)\n4. Extract `A7` ($d=3$, alphabetically before `D8` and `G9`!) $\\to$ `C10`, `S11`.\n5. Extract `C10` ($d=4$) $\\to$ `A12`, `D13`, `G14`.\n6. Extract `A12` ($d=5$) $\\to$ `C15`, `S16` $\\dots$\n\nDFS Tree-Search is trapped forever in the infinite cycle **`S → A → C → A → C → A → ...`** and **never extracts `G`**! This illustrates the classic theoretical property from Unit 2: **Tree-Search DFS is NOT complete** on graphs with cycles.',
              diagram:
                'Annotated DFS Tree-Search (infinite cycle S-A-C-A-C-...):\n(S1)\n ├── (A2)\n │    ├── (C5)\n │    │    ├── (A7)\n │    │    │    ├── (C10)\n │    │    │    │    ├── (A12) ──► (C15) ──► (A17) ──► ... ∞\n │    │    │    │    ├── D13\n │    │    │    │    └── G14\n │    │    │    └── S11\n │    │    ├── D8\n │    │    └── G9   (never extracted!)\n │    └── S6\n ├── B3\n └── D4',
              result:
                'No solution found — **infinite loop** (`S → A → C → A → C → ...`); Generated = Explored = Expanded $= \\infty$.',
            },
          ],
          finalAnswer:
            '**DFS Tree-Search does NOT terminate (no solution found)** because the undirected graph contains cycles and Tree-Search keeps no `explored` set. Under alphabetical successor ordering, DFS loops infinitely along **`S1 → A2 → C5 → A7 → C10 → A12 → ...`**, never extracting `G9` (Generated, Explored, Expanded $= \\infty$). This demonstrates that Tree-Search DFS is **incomplete** on cyclic state spaces.',
        },
        {
          id: 'jun2019-q1b',
          label: 'Part (b)',
          prompt:
            'Apply Breadth-First Search **Tree-Search** (*en árboles*). Report the solution, cost, and number of expanded, generated, and explored nodes with an annotated search tree.',
          steps: [
            {
              title: 'Execute FIFO level-by-level BFS Tree-Search',
              methodUsed: 'BFS Tree-Search (FIFO Queue)',
              unitRef: 'unit-2',
              explanation:
                'Even without an `explored` set, BFS is **complete** because it expands all nodes at depth $0$, then all nodes at depth $1$, then depth $2$ in strict FIFO order until extracting the shallowest goal node **`G11`** (at depth $2$ via `S → D → G`, cost $4 + 5 = 9$). Remember that the goal test occurs upon **extraction**, so `C5, S6, D7, S8, B9, C10` at depth $2$ are all expanded before `G11` is extracted!',
              table: {
                caption: 'BFS Tree-Search Trace (FIFO Extraction)',
                headers: ['Step', 'Extracted', 'Depth', 'g(n)', 'Action', 'Generated Successors (with g)'],
                rows: [
                  ['1', 'S1', '0', '0', 'Expand', 'A2(2), B3(1), D4(4)'],
                  ['2', 'A2', '1', '2', 'Expand', 'C5(6), S6(4)'],
                  ['3', 'B3', '1', '1', 'Expand', 'D7(6), S8(2)'],
                  ['4', 'D4', '1', '4', 'Expand', 'B9(9), C10(5), G11(9), S12(8)'],
                  ['5', 'C5', '2', '6', 'Expand', 'A13(10), D14(7), G15(8)'],
                  ['6', 'S6', '2', '4', 'Expand', 'A16(6), B17(5), D18(8)'],
                  ['7', 'D7', '2', '6', 'Expand', 'B19(11), C20(7), G21(11), S22(10)'],
                  ['8', 'S8', '2', '2', 'Expand', 'A23(4), B24(3), D25(6)'],
                  ['9', 'B9', '2', '9', 'Expand', 'D26(14), S27(10)'],
                  ['10', 'C10', '2', '5', 'Expand', 'A28(9), D29(6), G30(7)'],
                  ['11', 'G11', '2', '9', 'GOAL', 'Goal extracted! Stop.'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated BFS Tree-Search (( ) = Expanded, [ ] = Goal):\n(S1, g=0)\n ├── (A2, g=2)\n │    ├── (C5, g=6) ──► A13, D14, G15\n │    └── (S6, g=4) ──► A16, B17, D18\n ├── (B3, g=1)\n │    ├── (D7, g=6) ──► B19, C20, G21, S22\n │    └── (S8, g=2) ──► A23, B24, D25\n └── (D4, g=4)\n      ├── (B9, g=9)  ──► D26, S27\n      ├── (C10, g=5) ──► A28, D29, G30\n      ├── [G11, g=9] <== GOAL (depth 2, cost 9)\n      └── S12 (open)',
              result:
                'Solution `S1 → D4 → G11` (cost $9$, depth $2$). Generated = 30, Explored = 11, Expanded = 10.',
            },
          ],
          finalAnswer:
            '- **Solution:** `S → D → G` (`S1 → D4 → G11`), **Cost = 9**, Depth = 2 (suboptimal because BFS minimizes depth, not path cost).\n- **Node counts:** **Generated = 30**, **Explored = 11**, **Expanded = 10**.',
        },
        {
          id: 'jun2019-q1c',
          label: 'Part (c)',
          prompt:
            'Apply A* **Tree-Search** (*en árboles*). Report the solution, cost, and number of expanded, generated, and explored nodes with an annotated search tree.',
          steps: [
            {
              title: 'Check admissibility of h(n) and execute A* Tree-Search',
              methodUsed: 'A* Tree-Search ($f = g + h$, Oldest Tie-Break)',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n)',
              explanation:
                'First observe that $h$ is **admissible** ($h(S)=6 \\le h^*(S)=7$, $h(A)=3 \\le 6$, $h(B)=4 \\le 8$, $h(C)=1 \\le 2$, $h(D)=2 \\le 3$, $h(G)=0$), though **not consistent** (e.g., $h(S)=6 > 2 + h(A)=5$, so $f$ drops from $6$ at `S1` to $5$ at `A2` and `B3`). Because $h$ is admissible, **A* Tree-Search is guaranteed optimal** (Unit 3, Slide 37).\n\nTie-breaking picks the **oldest** node (smallest node ID): `A2 (f=5)` before `B3 (f=5)`; `C5 (f=7)` before `G15 (f=7)`!',
              table: {
                caption: 'A* Tree-Search Trace (Ordered by Ascending f, Ties by Oldest ID)',
                headers: ['Step', 'Extracted', '(g, h, f)', 'Action', 'Generated Successors (g+h=f)'],
                rows: [
                  ['1', 'S1', '(0, 6, 6)', 'Expand', 'A2(2+3=5), B3(1+4=5), D4(4+2=6)'],
                  ['2', 'A2', '(2, 3, 5)', 'Expand', 'C5(6+1=7), S6(4+6=10)'],
                  ['3', 'B3', '(1, 4, 5)', 'Expand', 'D7(6+2=8), S8(2+6=8)'],
                  ['4', 'D4', '(4, 2, 6)', 'Expand', 'B9(9+4=13), C10(5+1=6), G11(9+0=9), S12(8+6=14)'],
                  ['5', 'C10', '(5, 1, 6)', 'Expand', 'A13(9+3=12), D14(6+2=8), G15(7+0=7)'],
                  ['6', 'C5', '(6, 1, 7)', 'Expand', 'A16(10+3=13), D17(7+2=9), G18(8+0=8)'],
                  ['7', 'G15', '(7, 0, 7)', 'GOAL', 'Goal extracted! Optimal cost = 7.'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated A* Tree-Search (( ) = Expanded, [ ] = Goal):\n(S1: 0+6=6)\n ├── (A2: 2+3=5)\n │    ├── (C5: 6+1=7) ──► A16(13), D17(9), G18(8)\n │    └── S6(10)\n ├── (B3: 1+4=5)\n │    ├── D7(8)\n │    └── S8(8)\n └── (D4: 4+2=6)\n      ├── B9(13)\n      ├── (C10: 5+1=6)\n      │    ├── A13(12)\n      │    ├── D14(8)\n      │    └── [G15: 7+0=7]  <== GOAL (optimal cost 7!)\n      ├── G11(9)\n      └── S12(14)',
              result:
                'Optimal path `S1 → D4 → C10 → G15` (cost $7$, depth $3$). Generated = 18, Explored = 7, Expanded = 6.',
            },
          ],
          finalAnswer:
            '- **Optimal solution:** `S → D → C → G` (`S1 → D4 → C10 → G15`), **Cost = 7**, Depth = 3.\n- **Node counts:** **Generated = 18**, **Explored = 7**, **Expanded = 6**.',
        },
        {
          id: 'jun2019-q1d',
          label: 'Part (d)',
          prompt:
            'If $h()$ is any admissible heuristic, are $\\frac{h()}{2}$ and $k \\cdot h()$ (where $k$ is a constant) also admissible? Reason your answer.',
          steps: [
            {
              title: 'Analyze h(n)/2',
              methodUsed: 'Admissibility Definition',
              unitRef: 'unit-3',
              formula: '0 \\le h(n) \\le h^*(n) \\implies 0 \\le \\frac{h(n)}{2} \\le h(n) \\le h^*(n)',
              explanation:
                'Since $h$ is admissible (and non-negative), $0 \\le h(n) \\le h^*(n)$ for every node $n$, with $h(G) = 0$ for every goal $G$. Dividing by $2$ preserves both non-negativity and the upper bound: $0 \\le \\frac{h(n)}{2} \\le h^*(n)$ and $\\frac{h(G)}{2} = 0$. Therefore **$\\frac{h()}{2}$ is ALWAYS admissible** (although it is less informed than $h$, since $h$ dominates $h/2$, so A* will generally expand more nodes).',
              result: '$\\frac{h()}{2}$ is **always admissible**.',
            },
            {
              title: 'Analyze k · h(n) depending on the constant k',
              methodUsed: 'Case Analysis on Scaling Factor k',
              unitRef: 'unit-3',
              formula: 'k \\cdot h(n) \\le h^*(n) \\quad \\text{guaranteed } \\forall h, n \\iff 0 \\le k \\le 1',
              explanation:
                'In general, **$k \\cdot h()$ is NOT always admissible** — it depends on the value of $k$:\n- **If $0 \\le k \\le 1$:** **Admissible**, because $0 \\le k \\cdot h(n) \\le h(n) \\le h^*(n)$ for all $n$ (and $k \\cdot h(G) = 0$).\n- **If $k > 1$:** **NOT admissible in general!** Whenever $h(n) > 0$, multiplying by $k > 1$ can make $k \\cdot h(n) > h^*(n)$, overestimating the true optimal cost. *Counterexample from this very graph:* $h(S) = 6$ and $h^*(S) = 7$; with $k = 2$, $2 \\cdot h(S) = 12 > 7 = h^*(S)$ (inadmissible).\n- **If $k < 0$:** Although mathematically $k \\cdot h(n) \\le 0 \\le h^*(n)$, heuristics represent estimated path costs and are conventionally required to be non-negative ($h(n) \\ge 0$), so $k < 0$ is not a valid heuristic.',
              result: '$k \\cdot h()$ is admissible **only when $0 \\le k \\le 1$** (not for $k > 1$).',
            },
          ],
          finalAnswer:
            '- **$\\frac{h()}{2}$: YES, always admissible**, because $0 \\le \\frac{h(n)}{2} \\le h(n) \\le h^*(n)$ for all $n$ (and $0$ at goals), though less informed than $h$.\n- **$k \\cdot h()$: NO in general** — it is guaranteed admissible **if and only if $0 \\le k \\le 1$**. For $k > 1$ it can overestimate $h^*(n)$ (e.g., $k=2$ here gives $2h(S)=12 > h^*(S)=7$); for $k < 0$ it violates non-negativity.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 2 — Alpha-Beta Pruning
    // =========================================================================
    {
      id: 'jun2019-q2',
      number: 'Q2',
      title: 'Minimax with Alpha-Beta Pruning (27-Leaf Game Tree)',
      points: '1 point',
      topics: ['Adversarial Search', 'Minimax', 'Alpha-Beta Pruning'],
      unitIds: ['unit-4'],
      statement:
        'Consider the adversarial search tree in Figure 3, where the root node is **MAX** (depth 0), level 1 is **MIN**, level 2 is **MAX**, and level 3 contains $27$ terminal utility values (read left-to-right). Apply the Minimax algorithm with **Alpha-Beta pruning** using the course convention (prune whenever $\\alpha \\ge \\beta$ / $\\beta \\le \\alpha$). Clearly show the selected move, expected utility, and every pruned branch.',
      figures: [
        {
          src: '/figures/exams/jun2019_q2_gametree.png',
          caption:
            'Figure 3 (oriented upright): 3-ply adversarial search tree with root MAX and 27 leaf utilities.',
        },
      ],
      subQuestions: [
        {
          id: 'jun2019-q2a',
          label: 'Complete Alpha-Beta Execution',
          prompt:
            'Trace Alpha-Beta left-to-right, identify all cutoffs, and determine the optimal root move and minimax value.',
          steps: [
            {
              title: 'Label nodes and trace Subtree 1 (MIN node M1)',
              methodUsed: 'Alpha-Beta Pruning (Lesson 4 Slide 33: α ≥ β)',
              unitRef: 'unit-4',
              formula: '\\text{MAX: } \\alpha \\leftarrow \\max(\\alpha, v),\\; \\text{prune if } \\alpha \\ge \\beta \\qquad \\text{MIN: } \\beta \\leftarrow \\min(\\beta, v),\\; \\text{prune if } \\alpha \\ge \\beta',
              explanation:
                'Label the root `R`, its 3 MIN children `M1, M2, M3`, and their 9 MAX children `X1..X9` from left to right. Start at `R` with $(\\alpha = -\\infty, \\beta = +\\infty)$:\n1. **`M1` (MIN, $\\alpha=-\\infty, \\beta=+\\infty$):**\n   - **`X1` (MAX):** evaluates `-38, -16, 35` $\\implies v = 35$. Backed up to `M1`: `M1` updates $v = 35, \\beta = 35$.\n   - **`X2` (MAX, inherits $\\alpha=-\\infty, \\beta=35$):** evaluates first leaf `39` $\\implies v = 39, \\alpha = 39$. Since **$\\alpha (39) \\ge \\beta (35)$**, **$\\beta$-PRUNE leaves `-16` and `9`!** Returns $39$ to `M1` (`M1` stays at $v=35, \\beta=35$).\n   - **`X3` (MAX, inherits $\\alpha=-\\infty, \\beta=35$):** evaluates `17, -31, 34` ($34 < 35$, no cutoff) $\\implies v = 34$. Backed up to `M1`: `M1` updates $v = 34, \\beta = 34$.\n2. **`R` (MAX)** receives $34$ from `M1` $\\implies$ updates **$v = 34, \\alpha = 34$**.',
              result: '`M1 = 34` (leaves `-16, 9` under `X2` pruned); root `R` sets $\\alpha = 34$.',
            },
            {
              title: 'Trace Subtree 2 (MIN node M2) — Full Subtree Pruning',
              methodUsed: 'Alpha Cutoff at MIN Node',
              unitRef: 'unit-4',
              explanation:
                '3. **`M2` (MIN, inherits $\\alpha = 34, \\beta = +\\infty$):**\n   - **`X4` (MAX, inherits $\\alpha = 34, \\beta = +\\infty$):** evaluates `8, 14, 19` $\\implies v = 19$ (never exceeds $\\alpha = 34$). Returns $19$ to `M2`.\n   - `M2` updates $v = 19, \\beta = 19$. Now **$\\alpha (34) \\ge \\beta (19)$** $\\implies$ **$\\alpha$-PRUNE the entire remaining subtrees `X5` (`-29, 27, 20`) and `X6` (`-22, -15, -24`)!** (6 leaves skipped in one cutoff!)\n4. **`R` (MAX)** receives $19$ from `M2` $\\implies$ stays at $v = 34, \\alpha = 34$.',
              result: '`M2` returns $19$ and prunes ALL of `X5` and `X6` ($6$ leaves skipped); `R` stays at $\\alpha = 34$.',
            },
            {
              title: 'Trace Subtree 3 (MIN node M3) & Final Decision',
              methodUsed: 'Beta Cutoff & Optimal Root Move',
              unitRef: 'unit-4',
              explanation:
                '5. **`M3` (MIN, inherits $\\alpha = 34, \\beta = +\\infty$):**\n   - **`X7` (MAX, $\\alpha=34, \\beta=+\\infty$):** evaluates `20, 30, 50` $\\implies v = 50$. Backed up to `M3`: updates $v = 50, \\beta = 50$.\n   - **`X8` (MAX, $\\alpha=34, \\beta=50$):** evaluates `-41, 45, -5` ($45 < 50$, no cutoff) $\\implies v = 45$. Backed up to `M3`: updates $v = 45, \\beta = 45$.\n   - **`X9` (MAX, $\\alpha=34, \\beta=45$):** evaluates `-11` ($v=-11$), then `48` ($v=48, \\alpha=48$). Since **$\\alpha (48) \\ge \\beta (45)$**, **$\\beta$-PRUNE leaf `3`!** Returns $48$ to `M3` (`M3` stays at $v = 45$).\n6. **`R` (MAX)** receives $45$ from `M3` ($45 > 34$) $\\implies$ updates **$v = 45, \\alpha = 45$**.\n\n**Summary:** Root MAX chooses the **3rd branch (`M3`, rightmost)** with expected minimax utility **$45$**. In total, **$18$ of $27$ leaves** are evaluated and **$9$ leaves** are pruned across $3$ cutoffs.',
              table: {
                caption: 'Summary of All Alpha-Beta Cutoffs (June 2019 Q2)',
                headers: ['Cutoff #', 'Node (Type)', 'Condition', 'Pruned Branches / Leaves', '# Leaves Pruned'],
                rows: [
                  ['1', 'X2 (MAX under M1)', 'α = 39 ≥ β = 35', 'Leaves −16 and 9', '2'],
                  ['2', 'M2 (MIN, middle)', 'α = 34 ≥ β = 19', 'Entire MAX subtrees X5 (−29, 27, 20) & X6 (−22, −15, −24)', '6'],
                  ['3', 'X9 (MAX under M3)', 'α = 48 ≥ β = 45', 'Leaf 3', '1'],
                ],
                highlightLastRow: false,
              },
              diagram:
                'Annotated Alpha-Beta Tree (XX = Pruned):\n                         [R: MAX = 45]  (choose Branch 3 -> M3)\n             ┌─────────────────┼──────────────────┐\n       [M1: MIN=34]       [M2: MIN≤19]       [M3: MIN=45]\n     ┌──────┼──────┐     ┌─────┼─────┐      ┌─────┼──────┐\n   X1=35  X2≥39  X3=34 X4=19  X5:XX X6:XX X7=50 X8=45  X9≥48\n  -38,-16, 39,XX, 17,-31, 8,14,19          20,30, -41,45, -11,48,XX\n    35     (-16,9)  34                      50     -5       (3)',
              result: 'Expected minimax utility = **45** via **3rd (rightmost) branch**; **9 leaves pruned** (18/27 visited).',
            },
          ],
          finalAnswer:
            '- **Optimal move for MAX:** **3rd (rightmost) branch (`M3`)**.\n- **Expected Minimax utility:** **$45$**.\n- **Pruned branches ($9$ leaves total; $18/27$ evaluated):**\n  1. At `X2` (2nd child of `M1`): pruned leaves **`-16` and `9`** ($\\alpha = 39 \\ge \\beta = 35$).\n  2. At `M2` (middle MIN node): pruned entire subtrees **`X5` (`-29, 27, 20`) and `X6` (`-22, -15, -24`)** ($\\alpha = 34 \\ge \\beta = 19$).\n  3. At `X9` (3rd child of `M3`): pruned leaf **`3`** ($\\alpha = 48 \\ge \\beta = 45$).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 3 — 2x3 Deterministic Maze MDP Value Iteration
    // =========================================================================
    {
      id: 'jun2019-q3',
      number: 'Q3',
      title: 'Deterministic 2×3 Maze MDP: Transition Model & Value Iteration',
      points: '2 points',
      topics: ['MDP', 'Transition Matrix', 'Value Iteration', 'Optimal Policy'],
      unitIds: ['unit-5'],
      statement:
        'Consider the $2 \\times 3$ maze in Figure 1. Interior lines connect adjacent cells (states), whereas exterior borders are impassable walls (attempting to move into a wall leaves the agent in the same state). In every non-terminal state, the agent can execute actions `Up`, `Right`, `Down`, `Left` (breaking ties in that exact order). Terminal states are $s_4$ ($R = -1$) and $s_5$ ($R = +1$). Every action executed in a non-terminal state gives step reward $R(s, a) = -0.1$. The environment is **deterministic** (with $\\gamma = 1$).',
      figures: [
        {
          src: '/figures/exams/jun2019_q3_maze.png',
          caption:
            'Figure 1: Deterministic 2×3 maze with non-terminal states s0, s1, s2, s3 and terminal states s4 (−1) and s5 (+1).',
        },
      ],
      subQuestions: [
        {
          id: 'jun2019-q3a',
          label: 'Part (a)',
          prompt:
            'Obtain the state transition diagram corresponding to the maze, or alternatively show the transition matrix.',
          steps: [
            {
              title: 'Build the deterministic transition table and state diagram',
              methodUsed: 'MDP Transition Model $T(s, a, s\')$',
              unitRef: 'unit-5',
              explanation:
                'Since the environment is deterministic, $T(s, a, s\') = 1$ for the unique resulting state $s\'$ and $0$ for all others. Moving against an outer boundary produces a self-loop ($s\' = s$). Terminal states $s_4$ and $s_5$ are absorbing (no outgoing actions).',
              table: {
                caption: 'Deterministic Transition Table (Next State s\' with Probability 1)',
                headers: ['State s', 'Up', 'Right', 'Down', 'Left', 'Reward'],
                rows: [
                  ['s0 (bottom-left)', 's1', 's2', 's0 (wall)', 's0 (wall)', 'R(s0, a) = −0.1'],
                  ['s1 (top-left)', 's1 (wall)', 's3', 's0', 's1 (wall)', 'R(s1, a) = −0.1'],
                  ['s2 (bottom-mid)', 's3', 's4 (term)', 's2 (wall)', 's0', 'R(s2, a) = −0.1'],
                  ['s3 (top-mid)', 's3 (wall)', 's5 (term)', 's2', 's1', 'R(s3, a) = −0.1'],
                  ['s4 (terminal)', '—', '—', '—', '—', 'R(s4) = −1.0'],
                  ['s5 (terminal)', '—', '—', '—', '—', 'R(s5) = +1.0'],
                ],
              },
              diagram:
                'State Transition Diagram (all transitions probability 1; self-loops on walls):\n   (U,L)                   (U)\n    ╭─╮                    ╭─╮\n   [s1] ─── Right ───►    [s3] ─── Right ───► [s5: +1]\n    │ ▲     ◄── Left ──    │ ▲\n    D U                    D U\n    ▼ │                    ▼ │\n   [s0] ─── Right ───►    [s2] ─── Right ───► [s4: -1]\n    ╰─╯     ◄── Left ──    ╰─╯\n   (D,L)                   (D)',
              result: 'Complete deterministic transition model specified for all 6 states.',
            },
          ],
          finalAnswer:
            'Deterministic transitions (probability $1$): $s_0$: `(U→s1, R→s2, D→s0, L→s0)`; $s_1$: `(U→s1, R→s3, D→s0, L→s1)`; $s_2$: `(U→s3, R→s4, D→s2, L→s0)`; $s_3$: `(U→s3, R→s5, D→s2, L→s1)`; $s_4 (-1)$ and $s_5 (+1)$ are terminal.',
        },
        {
          id: 'jun2019-q3b',
          label: 'Part (b)',
          prompt: 'Execute 4 iterations of the Value Iteration algorithm.',
          steps: [
            {
              title: 'Compute Iterations 1 through 4 synchronously',
              methodUsed: 'Value Iteration (Unit 5 Slide 28)',
              unitRef: 'unit-5',
              formula: 'U_{i+1}(s) = \\max_{a \\in \\{U, R, D, L\\}} \\bigl[ -0.1 + U_i(s\'(s, a)) \\bigr]',
              explanation:
                'Initialize $U_0(s_0)=U_0(s_1)=U_0(s_2)=U_0(s_3)=0$, $U(s_4)=-1$, $U(s_5)=+1$.\n- **Iteration 1:**\n  - $s_0$: $\\max(-0.1+0, -0.1+0, -0.1+0, -0.1+0) = -0.1$\n  - $s_1$: $\\max(-0.1+0, -0.1+0, -0.1+0, -0.1+0) = -0.1$\n  - $s_2$: $\\max(U:-0.1, R:-1.1, D:-0.1, L:-0.1) = -0.1$\n  - $s_3$: $\\max(U:-0.1, R:-0.1+1=0.9, D:-0.1, L:-0.1) = \\mathbf{0.9}$\n- **Iteration 2:**\n  - $s_0$: $\\max(-0.2, -0.2, -0.2, -0.2) = -0.2$\n  - $s_1$: $\\max(U:-0.2, R:-0.1+0.9=\\mathbf{0.8}, D:-0.2, L:-0.2) = 0.8$\n  - $s_2$: $\\max(U:-0.1+0.9=\\mathbf{0.8}, R:-1.1, D:-0.2, L:-0.2) = 0.8$\n  - $s_3$: $\\max(U:0.8, R:\\mathbf{0.9}, D:-0.2, L:-0.2) = 0.9$\n- **Iteration 3:**\n  - $s_0$: $\\max(U:-0.1+0.8=\\mathbf{0.7}, R:-0.1+0.8=\\mathbf{0.7}, D:-0.3, L:-0.3) = 0.7$\n  - $s_1$: $\\max(U:0.7, R:\\mathbf{0.8}, D:-0.3, L:0.7) = 0.8$\n  - $s_2$: $\\max(U:\\mathbf{0.8}, R:-1.1, D:0.7, L:-0.3) = 0.8$\n  - $s_3$: $\\max(U:0.8, R:\\mathbf{0.9}, D:0.7, L:0.7) = 0.9$\n- **Iteration 4:**\n  - $s_0$: $\\max(U:0.7, R:0.7, D:0.6, L:0.6) = 0.7$\n  - $s_1$: $\\max(U:0.7, R:0.8, D:0.6, L:0.7) = 0.8$\n  - $s_2$: $\\max(U:0.8, R:-1.1, D:0.7, L:0.6) = 0.8$\n  - $s_3$: $\\max(U:0.8, R:0.9, D:0.7, L:0.7) = 0.9$\n  - $\\delta = 0.0$ (exact convergence!).',
              table: {
                caption: 'Value Iteration Table Across 4 Iterations (γ = 1)',
                headers: ['Iteration', 'U(s0)', 'U(s1)', 'U(s2)', 'U(s3)', 'U(s4)', 'U(s5)', 'δ'],
                rows: [
                  ['0 (Init)', '0.0', '0.0', '0.0', '0.0', '−1.0', '+1.0', '—'],
                  ['1', '−0.1', '−0.1', '−0.1', '0.9', '−1.0', '+1.0', '0.9'],
                  ['2', '−0.2', '0.8', '0.8', '0.9', '−1.0', '+1.0', '0.9'],
                  ['3', '0.7', '0.8', '0.8', '0.9', '−1.0', '+1.0', '0.9'],
                  ['4', '0.7', '0.8', '0.8', '0.9', '−1.0', '+1.0', '0.0'],
                ],
                highlightLastRow: true,
              },
              result: 'After 4 iterations: $U(s_0)=0.7, U(s_1)=0.8, U(s_2)=0.8, U(s_3)=0.9$ ($\\delta = 0$).',
            },
          ],
          finalAnswer:
            'After 4 iterations: **$U_4(s_0) = 0.7$, $U_4(s_1) = 0.8$, $U_4(s_2) = 0.8$, $U_4(s_3) = 0.9$** (with fixed $U(s_4) = -1.0$, $U(s_5) = +1.0$ and $\\delta = 0.0$).',
        },
        {
          id: 'jun2019-q3c',
          label: 'Part (c)',
          prompt: 'Obtain the policy associated with the obtained values.',
          steps: [
            {
              title: 'Apply greedy extraction with tie-breaking order Up > Right > Down > Left',
              methodUsed: 'Policy Extraction',
              unitRef: 'unit-5',
              formula: '\\pi(s) = \\arg\\max_{a} \\bigl[-0.1 + U_4(s\'(s, a))\\bigr]',
              explanation:
                '- **$s_0$:** `Up` gives $-0.1 + 0.8 = 0.7$, `Right` gives $-0.1 + 0.8 = 0.7$ (tied! `Down` and `Left` give $0.6$). By tie-breaking order `Up, Right, Down, Left`, choose **`Up`** (note `Right` is also an equally optimal action).\n- **$s_1$:** `Right` gives $-0.1 + 0.9 = 0.8$ (strictly best) $\\implies$ **`Right`**.\n- **$s_2$:** `Up` gives $-0.1 + 0.9 = 0.8$ (strictly best) $\\implies$ **`Up`**.\n- **$s_3$:** `Right` gives $-0.1 + 1.0 = 0.9$ (strictly best) $\\implies$ **`Right`**.',
              result: '$\\pi^*(s_0) = \\text{Up}$ (tie with Right), $\\pi^*(s_1) = \\text{Right}$, $\\pi^*(s_2) = \\text{Up}$, $\\pi^*(s_3) = \\text{Right}$.',
            },
          ],
          finalAnswer:
            '**$\\pi^*(s_0) = \\text{Up}$** (tied with `Right` at $0.7$; `Up` selected by tie-break rule), **$\\pi^*(s_1) = \\text{Right}$**, **$\\pi^*(s_2) = \\text{Up}$**, **$\\pi^*(s_3) = \\text{Right}$**.',
        },
        {
          id: 'jun2019-q3d',
          label: 'Part (d)',
          prompt:
            'Answer and justify:\n1) Would it be necessary to run more iterations?\n2) What is the expected utility for this problem?\n3) Execute the obtained policy starting in $s_0$. What utility do you get? Compare with (2) and reason the result.',
          steps: [
            {
              title: 'Answer all three conceptual & execution questions',
              methodUsed: 'Convergence & Deterministic Return Verification',
              unitRef: 'unit-5',
              explanation:
                '1. **More iterations needed?** **No.** Between Iteration 3 and Iteration 4, every state\'s utility remained unchanged ($U_4(s) = U_3(s)$ for all $s$), so $\\delta = \\max_s |U_4(s) - U_3(s)| = 0 < \\varepsilon$ for every $\\varepsilon > 0$. Value Iteration has reached its **exact fixed point** $U^*$.\n2. **Expected utility:** For an agent starting in $s_0$, the optimal expected utility is **$U^*(s_0) = 0.7$** (and in general across starting states: $U^*(s_0)=0.7$, $U^*(s_1)=0.8$, $U^*(s_2)=0.8$, $U^*(s_3)=0.9$).\n3. **Execution starting at $s_0$:** Following $\\pi^*$:\n   $$s_0 \\xrightarrow{\\text{Up}\\;(-0.1)} s_1 \\xrightarrow{\\text{Right}\\;(-0.1)} s_3 \\xrightarrow{\\text{Right}\\;(-0.1)} s_5\\;(+1.0)$$\n   Total realized utility (return): $U_h = -0.1 + (-0.1) + (-0.1) + 1.0 = \\mathbf{0.7}$.\n   **Comparison & reasoning:** The realized utility ($0.7$) matches the expected utility $U^*(s_0) = 0.7$ **exactly** because the environment is **deterministic** (there is only a single trajectory with probability $1$, so the expectation equals the trajectory\'s exact return) and the extracted policy $\\pi^*$ is optimal.',
              result:
                '(1) No ($\\delta = 0$); (2) $U^*(s_0) = 0.7$; (3) Trajectory $s_0 \\to s_1 \\to s_3 \\to s_5$ yields exact return $0.7 = U^*(s_0)$ due to determinism.',
            },
          ],
          finalAnswer:
            '1. **No** — Value Iteration has already converged exactly at Iteration 4 ($\\delta = 0$, $U_4 = U_3 = U^*$).\n2. **Expected utility from $s_0$:** **$0.7$** ($U^*(s_1)=0.8$, $U^*(s_2)=0.8$, $U^*(s_3)=0.9$).\n3. **Execution from $s_0$:** $s_0 \\xrightarrow{\\text{Up}} s_1 \\xrightarrow{\\text{Right}} s_3 \\xrightarrow{\\text{Right}} s_5$, yielding realized utility $-0.1 - 0.1 - 0.1 + 1.0 = \\mathbf{0.7}$, which matches $U^*(s_0)$ **exactly** because the environment is deterministic and $\\pi^*$ is optimal.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 4 — Multiple Knapsack Problem (Metaheuristics & GA)
    // =========================================================================
    {
      id: 'jun2019-q4',
      number: 'Q4',
      title: 'Multiple Knapsack Problem: Representation, Fitness & GA Operators',
      points: '2.5 points',
      topics: ['Combinatorial Optimization', 'Multiple Knapsack', 'Constraint Penalization', 'Genetic Algorithms'],
      unitIds: ['unit-6', 'unit-8'],
      statement:
        'In the Multiple Knapsack Problem (Figure 2), we are given $n$ items with weight vector $P = (p_1, \\dots, p_n)$ ($i \\in \\{1..n\\}$) and $m$ knapsacks $M_1, \\dots, M_m$ with capacity vector $W = (w_1, \\dots, w_m)$ ($j \\in \\{1..m\\}$). The objective is to pack the **maximum number of items** into the $m$ knapsacks without exceeding the capacity $w_j$ of any knapsack $M_j$.',
      figures: [
        {
          src: '/figures/exams/jun2019_q4_knapsacks.png',
          caption:
            'Figure 2: Multiple Knapsack Problem — assigning items with weights p_i to knapsacks with capacities w_j.',
        },
      ],
      subQuestions: [
        {
          id: 'jun2019-q4a',
          label: 'Part (a)',
          prompt:
            'Propose a representation of potential solutions for efficient handling by metaheuristics. Justify why it is suitable and provide an example individual.',
          steps: [
            {
              title: 'Define integer-vector assignment encoding',
              methodUsed: 'Constrained Integer-Vector Encoding (Unit 6)',
              unitRef: 'unit-6',
              formula: 'c = (c_1, c_2, \\dots, c_n), \\qquad c_i \\in \\{0, 1, \\dots, m\\}, \\quad |C| = (m+1)^n',
              explanation:
                'Represent each candidate solution as an **integer vector of length $n$**, where gene $c_i$ indicates the assignment of item $i$:\n- $c_i = 0$: item $i$ is **not** packed in any knapsack.\n- $c_i = j \\in \\{1, \\dots, m\\}$: item $i$ is placed inside knapsack $M_j$.\n\n**Justification:**\n1. **Built-in exclusivity constraint:** Every item automatically belongs to **at most one** knapsack (impossible to duplicate an item across two knapsacks, unlike an $m \\times n$ binary matrix of size $2^{mn}$).\n2. **Compact search space:** $(m+1)^n \\ll 2^{mn}$ (for $m=4, n=20$: $5^{20} \\approx 9.5 \\times 10^{13}$ vs. $2^{80} \\approx 1.2 \\times 10^{24}$).\n3. **Closed standard operators:** Standard one-point, two-point, and uniform crossovers and single-gene mutation always produce syntactically valid vectors in $\\{0, \\dots, m\\}^n$.\n\n**Concrete example ($n = 6$ items, $m = 3$ knapsacks):**\n`c = (2, 0, 1, 3, 1, 0)` $\\implies$ items `{3, 5}` in $M_1$, item `{1}` in $M_2$, item `{4}` in $M_3$, items `{2, 6}` left unpacked ($4$ items packed).',
              result: 'Integer vector $c \\in \\{0, \\dots, m\\}^n$ eliminates item duplication and shrinks $|C|$ dramatically.',
            },
          ],
          finalAnswer:
            'Use an **integer vector of length $n$**, $c = (c_1, \\dots, c_n)$ with $c_i \\in \\{0, 1, \\dots, m\\}$ ($0$ = unpacked; $j \\ge 1$ = placed in knapsack $M_j$). It enforces at-most-one knapsack per item automatically, reduces $|C|$ from $2^{mn}$ to $(m+1)^n$, and supports standard closed GA operators. **Example ($n=6, m=3$):** `c = (2, 0, 1, 3, 1, 0)`.',
        },
        {
          id: 'jun2019-q4b',
          label: 'Part (b)',
          prompt:
            'Mathematically formalize the evaluation (fitness) function (or provide pseudocode). Clearly state whether it is a maximization or minimization problem.',
          steps: [
            {
              title: 'Define gradual penalized fitness for capacity constraints',
              methodUsed: 'Fitness Design & Constraint Penalization (Units 6 & 8)',
              unitRef: 'unit-8',
              formula:
                'L_j(c) = \\sum_{i : c_i = j} p_i, \\qquad E(c) = \\sum_{j=1}^{m} \\max\\bigl(0,\\; L_j(c) - w_j\\bigr)',
              explanation:
                'This is a **MAXIMIZATION** problem (maximize the number of packed items $K(c) = \\sum_{i=1}^{n} \\mathbb{I}[c_i \\neq 0]$). Because random initialization or crossover can overload a knapsack ($L_j(c) > w_j$), we must handle infeasible solutions without creating a flat $0$-plateau (which gives no gradient toward feasibility — Unit 6 SAT vs. MaxSAT principle).\n\n**Clean piecewise / gradual penalized fitness:**\n$$f(c) = \\begin{cases} \\displaystyle\\sum_{i=1}^{n} \\mathbb{I}[c_i \\neq 0], & \\text{if } E(c) = 0 \\;(\\text{feasible}) \\\\[6pt] -\\,E(c), & \\text{if } E(c) > 0 \\;(\\text{infeasible}) \\end{cases}$$\n*(Equivalently, a linear penalty $f(c) = K(c) - \\lambda E(c)$ with $\\lambda > n / p_{\\min}$ also guarantees every infeasible solution scores strictly below every feasible solution while rewarding smaller weight overflows.)*\n\nEvery feasible solution has $f(c) \\in [0, n]$ (exact item count), while every infeasible solution has $f(c) < 0$ and is guided smoothly toward $E(c) = 0$. *(Note: With Tournament or Rank selection, negative fitness values work directly with zero rescaling!)*',
              result: 'Maximization of $f(c)$: exact item count when feasible, $-E(c) < 0$ when overloaded.',
            },
          ],
          finalAnswer:
            '**Maximization problem:** Let $L_j(c) = \\sum_{i: c_i = j} p_i$ and total overflow $E(c) = \\sum_{j=1}^{m} \\max(0, L_j(c) - w_j)$. Define $f(c) = \\sum_{i=1}^{n} \\mathbb{I}[c_i \\neq 0]$ if $E(c) = 0$ (feasible), and $f(c) = -E(c)$ if $E(c) > 0$ (infeasible). This separates all feasible solutions ($\\ge 0$) from infeasible ones ($< 0$) while giving a gradual search landscape toward feasibility.',
        },
        {
          id: 'jun2019-q4c',
          label: 'Part (c)',
          prompt:
            'Propose the operators needed, with concrete examples of use, to solve the problem with Genetic Algorithms.',
          steps: [
            {
              title: 'Specify Selection, Crossover, Mutation, Repair & Replacement (Unit 8)',
              methodUsed: 'Genetic Algorithm Design (Unit 8)',
              unitRef: 'unit-8',
              explanation:
                '1. **Selection — Tournament selection ($k=2$ or $3$):** Works directly even when infeasible individuals have negative fitness $f(c) < 0$ (no normalization needed), unlike raw roulette-wheel selection.\n2. **Crossover — One-Point, Two-Point, or Uniform Crossover** (with $p_c \\approx 0.7$–$0.9$): Closed on $\\{0, \\dots, m\\}^n$.\n   - *One-point crossover example* ($n=6, m=3$, cut after gene 3):\n     - `P1 = (2, 0, 1 | 3, 1, 0)` and `P2 = (1, 3, 0 | 2, 0, 3)`\n     - `C1 = (2, 0, 1 | 2, 0, 3)`, `C2 = (1, 3, 0 | 3, 1, 0)`.\n3. **Mutation — Random Gene Reset** (with $p_m \\approx 1/n$ per gene): For each item $i$, with probability $p_m$, replace $c_i$ with a different value sampled uniformly from $\\{0, \\dots, m\\} \\setminus \\{c_i\\}$ (packs, unpacks, or moves item $i$ to another knapsack).\n   - *Example:* Mutating gene 2 of `(2, 0, 1, 2, 0, 3)` from `0` to `1` produces `(2, 1, 1, 2, 0, 3)`.\n   - *(Optional repair operator: if any knapsack $M_j$ is overloaded, iteratively set $c_i \\leftarrow 0$ for the heaviest item in $M_j$ until $L_j(c) \\le w_j$.)*\n4. **Replacement — Elitism:** Copy the best individual of $P_t$ into $P\'_t$ replacing its worst member, guaranteeing monotonic non-decreasing best fitness.',
              result: 'Tournament selection + One/Two-point/Uniform crossover + Random gene reset mutation + Elitism.',
            },
          ],
          finalAnswer:
            '- **Selection:** Tournament selection ($k=2$ or $3$, handles negative penalized fitness natively).\n- **Crossover:** One-point / Two-point / Uniform crossover on integer vectors (e.g., `(2,0,1|3,1,0)` × `(1,3,0|2,0,3)` $\\to$ `(2,0,1|2,0,3)` and `(1,3,0|3,1,0)`).\n- **Mutation:** Per-gene random reset $c_i \\leftarrow \\text{rand}(\\{0..m\\} \\setminus \\{c_i\\})$ with $p_m \\approx 1/n$ (optionally paired with a greedy overload-repair step).\n- **Replacement:** Elitism.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 5 — Irrigation Decision Tree
    // =========================================================================
    {
      id: 'jun2019-q5',
      number: 'Q5',
      title: 'Crop Irrigation Decision Tree: Root Evaluation & Forced-Root Induction',
      points: '2 points',
      topics: ['Decision Trees', 'Classification Error', 'ConstructTree'],
      unitIds: ['unit-10'],
      statement:
        'An irrigation company collected $16$ records (Table 1) on whether to irrigate a crop (`Regar`: `S` = Yes, `N` = No) based on time of day (`Horario`: `Mañana`, `Tarde`, `Noche`), cereal type (`Cereal`: `A`, `B`, `C`), and current plant height (`Altura`: `Baja`, `Media`, `Alta`, `Muy-Alta`). The company asks us to learn a decision tree, but insists that the root variable must be `Horario` because their domain specialists recommend it.',
      dataTables: [
        {
          caption: 'Table 1: Crop Irrigation Dataset (N = 16: 11 S, 5 N)',
          headers: ['#', 'Horario', 'Cereal', 'Altura', 'Regar'],
          rows: [
            ['1', 'Noche', 'B', 'Muy-Alta', 'S'],
            ['2', 'Noche', 'B', 'Muy-Alta', 'S'],
            ['3', 'Tarde', 'A', 'Baja', 'N'],
            ['4', 'Tarde', 'C', 'Muy-Alta', 'S'],
            ['5', 'Tarde', 'C', 'Muy-Alta', 'S'],
            ['6', 'Tarde', 'C', 'Baja', 'S'],
            ['7', 'Tarde', 'C', 'Baja', 'S'],
            ['8', 'Tarde', 'A', 'Alta', 'S'],
            ['9', 'Mañana', 'C', 'Baja', 'N'],
            ['10', 'Tarde', 'C', 'Muy-Alta', 'S'],
            ['11', 'Tarde', 'C', 'Alta', 'S'],
            ['12', 'Noche', 'A', 'Media', 'N'],
            ['13', 'Tarde', 'B', 'Media', 'N'],
            ['14', 'Mañana', 'A', 'Alta', 'S'],
            ['15', 'Mañana', 'A', 'Alta', 'S'],
            ['16', 'Tarde', 'A', 'Baja', 'N'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jun2019-q5a',
          label: 'Part (a)',
          prompt:
            'Are the specialists right to place `Horario` at the root, or would it be better to use another variable? Justify clearly using the techniques studied in class.',
          steps: [
            {
              title: 'Compute root Classification Error for all three attributes (N = 16)',
              methodUsed: 'Classification Error Splitting Criterion (Unit 10)',
              unitRef: 'unit-10',
              formula: '\\text{Error}(T, A_k) = \\frac{\\sum_{v} \\text{err}(T_v)}{16}',
              explanation:
                'Evaluate each candidate attribute on all $16$ examples ($11$ `S`, $5$ `N`):\n- **`Horario`:**\n  - `Mañana` (#9, #14, #15): 2 `S`, 1 `N` $\\to$ `S` (1 error)\n  - `Tarde` (#3–#8, #10, #11, #13, #16): 7 `S`, 3 `N` $\\to$ `S` (3 errors)\n  - `Noche` (#1, #2, #12): 2 `S`, 1 `N` $\\to$ `S` (1 error)\n  - $\\text{Error}(\\text{Horario}) = \\frac{1 + 3 + 1}{16} = \\frac{5}{16} = \\mathbf{31.25\\%}$ *(note: predicts `S` on EVERY branch — no better than ZeroR!)*\n- **`Cereal`:**\n  - `A` (#3, #8, #12, #14, #15, #16): 3 `S`, 3 `N` $\\to$ tie (3 errors)\n  - `B` (#1, #2, #13): 2 `S`, 1 `N` $\\to$ `S` (1 error)\n  - `C` (#4–#7, #9–#11): 6 `S`, 1 `N` $\\to$ `S` (1 error)\n  - $\\text{Error}(\\text{Cereal}) = \\frac{3 + 1 + 1}{16} = \\frac{5}{16} = \\mathbf{31.25\\%}$\n- **`Altura`:**\n  - `Baja` (#3, #6, #7, #9, #16): 2 `S`, 3 `N` $\\to$ `N` (2 errors)\n  - `Media` (#12, #13): 0 `S`, 2 `N` $\\to$ **pure `N`** (0 errors)\n  - `Alta` (#8, #11, #14, #15): 4 `S`, 0 `N` $\\to$ **pure `S`** (0 errors)\n  - `Muy-Alta` (#1, #2, #4, #5, #10): 5 `S`, 0 `N` $\\to$ **pure `S`** (0 errors)\n  - $\\text{Error}(\\text{Altura}) = \\frac{2 + 0 + 0 + 0}{16} = \\frac{2}{16} = \\mathbf{12.5\\%}$!',
              table: {
                caption: 'Root Attribute Comparison by Classification Error (N = 16)',
                headers: ['Attribute', 'Branch Counts (S, N)', 'Misclassified', 'Error Rate'],
                rows: [
                  ['Horario', 'Mañana (2,1), Tarde (7,3), Noche (2,1)', '5 / 16', '31.25%'],
                  ['Cereal', 'A (3,3), B (2,1), C (6,1)', '5 / 16', '31.25%'],
                  ['Altura', 'Baja (2,3), Media (0,2), Alta (4,0), Muy-Alta (5,0)', '2 / 16', '12.50% (BEST)'],
                ],
                highlightLastRow: true,
              },
              result: '`Altura` (12.5% error, 3 of 4 branches pure!) strictly outperforms `Horario` (31.25% error).',
            },
          ],
          finalAnswer:
            '**No, the specialists are wrong according to the greedy classification-error criterion.** **`Altura`** is strictly better as the root attribute with **Error $= 2/16 = 12.5\\%$** (immediately yielding $3$ pure leaves: `Media → N`, `Alta → S`, `Muy-Alta → S`), whereas `Horario` has **Error $= 5/16 = 31.25\\%$** (identical to ZeroR, with zero pure branches).',
        },
        {
          id: 'jun2019-q5b',
          label: 'Part (b)',
          prompt:
            'Regardless of your answer above, build a decision tree to predict `Regar` assuming `Horario` is placed at the root, applying `ConstructTree` and the class conventions.',
          steps: [
            {
              title: 'Expand branch Horario = Mañana (|T| = 3: #9, #14, #15)',
              methodUsed: 'ConstructTree Recursion',
              unitRef: 'unit-10',
              explanation:
                'Examples: #9 `(C, Baja → N)`, #14 `(A, Alta → S)`, #15 `(A, Alta → S)`. Parent majority class = **`S`** (2 `S`, 1 `N`). Remaining attributes: `Cereal`, `Altura`.\n- **`Cereal`:** `A → S (2/0)`, `B → empty`, `C → N (1/0)` $\\implies \\text{Error} = \\mathbf{0/3 = 0\\%}$.\n- **`Altura`:** `Baja → N (1/0)`, `Alta → S (2/0)`, `Media/Muy-Alta → empty` $\\implies \\text{Error} = \\mathbf{0/3 = 0\\%}$.\n\nBoth achieve $0\\%$ error. Choosing **`Cereal`** is preferred by Ockham\'s Razor (smaller branching factor: $3$ leaves with only $1$ empty branch `B → S (0/0)` using parent majority, instead of $4$ leaves with $2$ empty branches for `Altura`).',
              result: '`Horario = Mañana` $\\to$ **`Cereal`**: `A → S (2/0)`, `B → S (0/0)`, `C → N (1/0)`.',
            },
            {
              title: 'Expand branch Horario = Tarde (|T| = 10)',
              methodUsed: 'ConstructTree Recursion',
              unitRef: 'unit-10',
              explanation:
                'Examples ($7$ `S`, $3$ `N`): #3 `(A,Baja,N)`, #4 `(C,Muy-Alta,S)`, #5 `(C,Muy-Alta,S)`, #6 `(C,Baja,S)`, #7 `(C,Baja,S)`, #8 `(A,Alta,S)`, #10 `(C,Muy-Alta,S)`, #11 `(C,Alta,S)`, #13 `(B,Media,N)`, #16 `(A,Baja,N)`.\n- **`Cereal`:**\n  - `A` (#3, #8, #16): 1 `S`, 2 `N` $\\to$ `N` (1 error)\n  - `B` (#13): 0 `S`, 1 `N` $\\to$ **pure `N (1/0)`** (0 errors)\n  - `C` (#4–#7, #10, #11): 6 `S`, 0 `N` $\\to$ **pure `S (6/0)`** (0 errors)\n  - $\\text{Error}(\\text{Cereal}) = \\mathbf{1/10 = 10\\%}$!\n- **`Altura`:**\n  - `Baja` (#3, #6, #7, #16): 2 `S`, 2 `N` (2 errors)\n  - `Media` (#13): 1 `N` (0 errors); `Alta` (#8, #11): 2 `S` (0 errors); `Muy-Alta` (#4, #5, #10): 3 `S` (0 errors)\n  - $\\text{Error}(\\text{Altura}) = 2/10 = 20\\%$.\n\n**Select `Cereal`!** Recurse on impure branch `Cereal = A` ($|T|=3$: 2 `N`, 1 `S`; parent majority = **`N`**) with only remaining attribute **`Altura`**:\n- `Baja` (#3, #16) $\\to$ **`N (2/0)`**\n- `Alta` (#8) $\\to$ **`S (1/0)`**\n- `Media` (empty) $\\to$ **`N (0/0)`** (parent majority)\n- `Muy-Alta` (empty) $\\to$ **`N (0/0)`** (parent majority).',
              result: '`Horario = Tarde` $\\to$ **`Cereal`**: `B → N (1/0)`, `C → S (6/0)`, `A` $\\to$ **`Altura`** (`Baja:N`, `Media:N`, `Alta:S`, `Muy-Alta:N`).',
            },
            {
              title: 'Expand branch Horario = Noche (|T| = 3: #1, #2, #12) & Full Tree',
              methodUsed: 'ConstructTree Recursion',
              unitRef: 'unit-10',
              explanation:
                'Examples: #1 `(B, Muy-Alta → S)`, #2 `(B, Muy-Alta → S)`, #12 `(A, Media → N)`. Parent majority class = **`S`** (2 `S`, 1 `N`).\n- **`Cereal`:** `A → N (1/0)`, `B → S (2/0)`, `C → empty (S, 0/0)` $\\implies \\text{Error} = \\mathbf{0/3 = 0\\%}$.\n- **`Altura`:** `Media → N (1/0)`, `Muy-Alta → S (2/0)`, `Baja/Alta → empty` $\\implies \\text{Error} = \\mathbf{0/3 = 0\\%}$.\n\nAgain selecting **`Cereal`** yields the smaller $3$-leaf subtree (`A → N`, `B → S`, `C → S`). The resulting tree achieves **0% training error** ($16/16$ correct).',
              diagram:
                'Final Decision Tree (Forced Root = Horario, 0% training error):\nHorario\n ├── Mañana ──► Cereal\n │               ├── A ──► S (2/0)\n │               ├── B ──► S (0/0)  [empty -> parent majority S]\n │               └── C ──► N (1/0)\n ├── Tarde  ──► Cereal\n │               ├── A ──► Altura\n │               │          ├── Baja     ──► N (2/0)\n │               │          ├── Media    ──► N (0/0)  [empty -> parent majority N]\n │               │          ├── Alta     ──► S (1/0)\n │               │          └── Muy-Alta ──► N (0/0)  [empty -> parent majority N]\n │               ├── B ──► N (1/0)\n │               └── C ──► S (6/0)\n └── Noche  ──► Cereal\n                 ├── A ──► N (1/0)\n                 ├── B ──► S (2/0)\n                 └── C ──► S (0/0)  [empty -> parent majority S]',
              result: 'Complete consistent tree (12 leaves, 0% training error) with `Horario` at the root.',
            },
          ],
          finalAnswer:
            'With **`Horario`** forced at the root, every branch splits on **`Cereal`** (strictly best for `Tarde` at $1/10$ error; tied at $0/3$ with `Altura` for `Mañana` and `Noche` and preferred for fewer leaves):\n- `Horario = Mañana`: `Cereal = A → S (2/0)`, `B → S (0/0)`, `C → N (1/0)`.\n- `Horario = Tarde`: `Cereal = B → N (1/0)`, `C → S (6/0)`, `Cereal = A` $\\to$ `Altura`: `Baja → N (2/0)`, `Media → N (0/0)`, `Alta → S (1/0)`, `Muy-Alta → N (0/0)`.\n- `Horario = Noche`: `Cereal = A → N (1/0)`, `B → S (2/0)`, `C → S (0/0)`.',
        },
      ],
    },
  ],
};

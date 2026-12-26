import { ProblemCollection } from '../../types';

export const EXAM_JAN_2019: ProblemCollection = {
  id: 'exam-jan-2019',
  kind: 'exam',
  title: 'Official Exam — January 2019',
  subtitle: 'Intelligent Systems (2018/2019) · 21 January 2019',
  year: '2019',
  sourceFile: 'january2019.pdf',
  description:
    'Five-question final exam covering undirected Graph-Search (DFS, A* with admissible-but-inconsistent heuristic comparing without vs. with node reopening), Alpha-Beta pruning with equality cutoff (α = β), Q-Learning from a pre-populated Q-table on a 2×3 maze, streetlight placement metaheuristic design, and Federer vs. Nadal decision tree induction.',
  problems: [
    // =========================================================================
    // PROBLEM 1 — Undirected Graph Search (DFS & A* Graph-Search)
    // =========================================================================
    {
      id: 'jan2019-q1',
      number: 'Q1',
      title: 'Undirected Graph-Search: DFS, A* (Inconsistent Heuristic) & Admissibility',
      points: '2.5 points',
      topics: ['Graph-Search', 'DFS', 'A*', 'Node Reopening', 'Admissibility vs. Consistency'],
      unitIds: ['unit-2', 'unit-3'],
      statement:
        'Consider the **undirected** graph shown in Figure 1, where `S` is the initial state and `G` is the goal state. Each edge is labeled with its step cost, and each state is labeled in red with its heuristic value $h(n)$. Successors must be generated **alphabetically**, following standard class conventions (goal test and `explored` check upon extraction; tie-breaking by the **oldest** node).',
      dataTables: [
        {
          caption: 'Undirected Graph Edges & Heuristic Values h(n) (Figure 1)',
          headers: ['Node', 'h(n)', 'Incident Undirected Edges (Neighbor: Cost)'],
          rows: [
            ['S', '17', 'A: 6, B: 5, C: 10'],
            ['A', '10', 'E: 6, S: 6'],
            ['B', '13', 'D: 7, E: 6, S: 5'],
            ['C', '4', 'D: 6, S: 10'],
            ['D', '2', 'B: 7, C: 6, F: 6'],
            ['E', '4', 'A: 6, B: 6, F: 4'],
            ['F', '1', 'D: 6, E: 4, G: 3'],
            ['G', '0', 'F: 3'],
          ],
        },
      ],
      figures: [
        {
          src: '/figures/exams/jan2019_q1_graph.png',
          caption:
            'Figure 1: Undirected state-space graph with edge weights and red heuristic values h(n).',
        },
      ],
      subQuestions: [
        {
          id: 'jan2019-q1a',
          label: 'Part (a)',
          prompt:
            'Solve the problem applying Depth-First Search (**Graph-Search** version). Report the solution, cost, and number of nodes generated, explored, and expanded, with an annotated search tree.',
          steps: [
            {
              title: 'Trace DFS Graph-Search step-by-step',
              methodUsed: 'DFS Graph-Search (Alphabetical-First, Explored Checked at Extraction)',
              unitRef: 'unit-2',
              explanation:
                'Using UCLM\'s standard DFS Graph-Search convention (successors generated alphabetically and prepended to the front of `open` preserving alphabetical order, so the alphabetically-first/oldest deepest child is extracted next; `explored` checked upon extraction):',
              table: {
                caption: 'DFS Graph-Search Execution Trace',
                headers: ['Step', 'Extracted', 'Depth', 'g(n)', 'Status', 'Generated Successors (with g)'],
                rows: [
                  ['1', 'S1', '0', '0', 'Expand', 'A2(6), B3(5), C4(10)'],
                  ['2', 'A2', '1', '6', 'Expand', 'E5(12), S6(12)'],
                  ['3', 'E5', '2', '12', 'Expand', 'A7(18), B8(18), F9(16)'],
                  ['4', 'A7', '3', '18', 'Closed', 'A already in explored'],
                  ['5', 'B8', '3', '18', 'Expand', 'D10(25), E11(24), S12(23)'],
                  ['6', 'D10', '4', '25', 'Expand', 'B13(32), C14(31), F15(31)'],
                  ['7', 'B13', '5', '32', 'Closed', 'B already in explored'],
                  ['8', 'C14', '5', '31', 'Expand', 'D16(37), S17(41)'],
                  ['9', 'D16', '6', '37', 'Closed', 'D already in explored'],
                  ['10', 'S17', '6', '41', 'Closed', 'S already in explored'],
                  ['11', 'F15', '5', '31', 'Expand', 'D18(37), E19(35), G20(34)'],
                  ['12', 'D18', '6', '37', 'Closed', 'D already in explored'],
                  ['13', 'E19', '6', '35', 'Closed', 'E already in explored'],
                  ['14', 'G20', '6', '34', 'GOAL', 'Goal extracted! Stop.'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated DFS Graph-Search Tree (( ) = Expanded, == = Closed duplicate, [ ] = Goal):\n(S1, g=0)\n ├── (A2, g=6)\n │    ├── (E5, g=12)\n │    │    ├── A7==\n │    │    ├── (B8, g=18)\n │    │    │    ├── (D10, g=25)\n │    │    │    │    ├── B13==\n │    │    │    │    ├── (C14, g=31) ──► D16==, S17==\n │    │    │    │    └── (F15, g=31)\n │    │    │    │         ├── D18==\n │    │    │    │         ├── E19==\n │    │    │    │         └── [G20, g=34]  <== GOAL!\n │    │    │    ├── E11 (open)\n │    │    │    └── S12 (open)\n │    │    └── F9 (open)\n │    └── S6 (open)\n ├── B3 (open)\n └── C4 (open)',
              result:
                'Solution `S1 → A2 → E5 → B8 → D10 → F15 → G20` (cost $34$, depth $6$). Generated = 20, Explored = 14, Expanded = 7.',
            },
          ],
          finalAnswer:
            '- **Solution:** `S → A → E → B → D → F → G` (`S1 → A2 → E5 → B8 → D10 → F15 → G20`), **Cost = 34**, Depth = 6.\n- **Node counts:** **Generated = 20**, **Explored = 14**, **Expanded = 7**.',
        },
        {
          id: 'jan2019-q1b',
          label: 'Part (b)',
          prompt:
            'Solve the problem applying the A* algorithm (**Graph-Search** version). Report the solution, cost, and number of nodes generated, explored, and expanded, with an annotated search tree.',
          steps: [
            {
              title: 'Crucial subtlety: h(n) is admissible but NOT consistent!',
              methodUsed: 'Graph-Search Without Reopening vs. With Reopening (Unit 3 Slides 37, 42–44)',
              unitRef: 'unit-3',
              explanation:
                'Notice that $h(B) = 13 > c(B, E) + h(E) = 6 + 4 = 10$ (and $h(S)=17 > 6 + h(A)=16$), so $h$ is **admissible but inconsistent**! This is the exact textbook scenario from Unit 3 Slides 37 & 43–44:\n- **Standard Graph-Search WITHOUT node reopening (Lesson 2 scheme):** Once `E` is closed via `S → A → E` ($g=12$), the cheaper path `S → B → E` ($g=11$) is discarded, yielding a **suboptimal** solution of cost **19**!\n- **A* Graph-Search WITH node reopening (Lesson 3 Slide 44):** Reopens `E16` ($g=11 < 12$) and `F23` ($g=15 < 16$), finding the **true optimal** solution of cost **18**!\n\nWe show both complete traces below so you master both course versions.',
              result: 'Without reopening $\\implies$ cost 19 (`S-A-E-F-G`); with reopening $\\implies$ optimal cost 18 (`S-B-E-F-G`).',
            },
            {
              title: 'Version 1: Standard Graph-Search A* WITHOUT reopening (Lesson 2 scheme)',
              methodUsed: 'Graph-Search Without Reopening',
              unitRef: 'unit-3',
              explanation:
                'When `E16 (g=11, f=15)` is extracted at Step 8, state `E` is already in `explored` (from `E7` at $g=12$), so `E16` is closed without expanding. After `D5` is also closed, `G14 (g=19, f=19)` is extracted as the goal.',
              table: {
                caption: 'A* Graph-Search Trace — WITHOUT Node Reopening',
                headers: ['Step', 'Extracted', '(g, h, f)', 'Status', 'Generated Successors (g+h=f)'],
                rows: [
                  ['1', 'S1', '(0, 17, 17)', 'Expand', 'A2(6+10=16), B3(5+13=18), C4(10+4=14)'],
                  ['2', 'C4', '(10, 4, 14)', 'Expand', 'D5(16+2=18), S6(20+17=37)'],
                  ['3', 'A2', '(6, 10, 16)', 'Expand', 'E7(12+4=16), S8(12+17=29)'],
                  ['4', 'E7', '(12, 4, 16)', 'Expand', 'A9(18+10=28), B10(18+13=31), F11(16+1=17)'],
                  ['5', 'F11', '(16, 1, 17)', 'Expand', 'D12(22+2=24), E13(20+4=24), G14(19+0=19)'],
                  ['6', 'B3', '(5, 13, 18)', 'Expand', 'D15(12+2=14), E16(11+4=15), S17(10+17=27)'],
                  ['7', 'D15', '(12, 2, 14)', 'Expand', 'B18(19+13=32), C19(18+4=22), F20(18+1=19)'],
                  ['8', 'E16', '(11, 4, 15)', 'Closed', 'E already in explored (g_prev = 12) — NOT reopened'],
                  ['9', 'D5', '(16, 2, 18)', 'Closed', 'D already in explored'],
                  ['10', 'G14', '(19, 0, 19)', 'GOAL', 'Suboptimal goal extracted! (cost 19)'],
                ],
                highlightLastRow: true,
              },
              result:
                'Without reopening: `S1 → A2 → E7 → F11 → G14`, Cost = 19 (suboptimal!), Generated = 20, Explored = 10, Expanded = 7.',
            },
            {
              title: 'Version 2: A* Graph-Search WITH node reopening (Lesson 3 Slide 44)',
              methodUsed: 'A*-Graph-Search with BestCost Reopening',
              unitRef: 'unit-3',
              explanation:
                'Steps 1–7 are identical! At **Step 8**, `E16` has $g = 11 < \\text{BestCost}(E) = 12$, so **`E16` is reopened and expanded**, generating `F23 (g=15, f=16)`. At **Step 9**, `F23` has $g = 15 < \\text{BestCost}(F) = 16$, so **`F23` is reopened and expanded**, generating **`G26 (g=18, f=18)`**. After discarding `D5 (g=16 >= 12)`, **`G26 (f=18)`** is extracted before `G14 (f=19)` — recovering the **true optimal path**!',
              table: {
                caption: 'A* Graph-Search Trace — Continuation WITH Node Reopening (Steps 8–11)',
                headers: ['Step', 'Extracted', '(g, h, f)', 'Status', 'Generated Successors (g+h=f)'],
                rows: [
                  ['8', 'E16', '(11, 4, 15)', 'Reopen & Expand', 'A21(17+10=27), B22(17+13=30), F23(15+1=16)  [11 < 12]'],
                  ['9', 'F23', '(15, 1, 16)', 'Reopen & Expand', 'D24(21+2=23), E25(19+4=23), G26(18+0=18)  [15 < 16]'],
                  ['10', 'D5', '(16, 2, 18)', 'Closed', 'D already explored with BestCost(D) = 12 ≤ 16'],
                  ['11', 'G26', '(18, 0, 18)', 'GOAL', 'True optimal goal extracted! (cost 18)'],
                ],
                highlightLastRow: true,
              },
              diagram:
                'Annotated A* Graph-Search Tree (showing reopening branch in *...*):\n(S1: 0+17=17)\n ├── (A2: 6+10=16)\n │    ├── (E7: 12+4=16) ──► A9(28), B10(31), (F11: 16+1=17) ──► D12(24), E13(24), G14(19)\n │    └── S8(29)\n ├── (B3: 5+13=18)\n │    ├── (D15: 12+2=14) ──► B18(32), C19(22), F20(19)\n │    ├── *(E16: 11+4=15)* [closed w/o reopen; REOPENED w/ reopen!]\n │    │    └── A21(27), B22(30), *(F23: 15+1=16)* ──► D24(23), E25(23), *[G26: 18+0=18]*\n │    └── S17(27)\n └── (C4: 10+4=14) ──► D5==(18), S6(37)',
              result:
                'With reopening: `S1 → B3 → E16 → F23 → G26`, Optimal Cost = 18, Generated = 26, Explored = 11, Expanded = 9.',
            },
          ],
          finalAnswer:
            'Because $h$ is admissible but **inconsistent**, the result depends on whether node reopening is enabled:\n- **Without node reopening (standard Lesson 2 Graph-Search):** Solution **`S → A → E → F → G`** (`S1 → A2 → E7 → F11 → G14`), **Cost = 19** (suboptimal!), **Generated = 20, Explored = 10, Expanded = 7**.\n- **With node reopening (Lesson 3 Slide 44 `A*-Graph-Search`):** Reopens `E16` ($g=11<12$) and `F23` ($g=15<16$), finding optimal solution **`S → B → E → F → G`** (`S1 → B3 → E16 → F23 → G26`), **Cost = 18**, **Generated = 26, Explored = 11, Expanded = 9**.',
        },
        {
          id: 'jan2019-q1c',
          label: 'Part (c)',
          prompt: 'Is the heuristic provided in the example admissible? Justify your answer.',
          steps: [
            {
              title: 'Compare h(n) against true optimal cost h*(n) for every node',
              methodUsed: 'Exact Shortest-Path Comparison',
              unitRef: 'unit-3',
              formula: 'h \\text{ admissible} \\iff \\forall n,\\; h(n) \\le h^*(n)',
              explanation:
                'Compute the true shortest-path cost $h^*(n)$ from every node $n$ to `G` and compare against the given $h(n)$:',
              table: {
                caption: 'Admissibility Verification for All 8 Nodes',
                headers: ['Node n', 'Given h(n)', 'Optimal Path to G', 'True Cost h*(n)', 'h(n) ≤ h*(n)?'],
                rows: [
                  ['G', '0', 'G', '0', '0 ≤ 0 (Yes)'],
                  ['F', '1', 'F → G', '3', '1 ≤ 3 (Yes)'],
                  ['E', '4', 'E → F → G', '4 + 3 = 7', '4 ≤ 7 (Yes)'],
                  ['D', '2', 'D → F → G', '6 + 3 = 9', '2 ≤ 9 (Yes)'],
                  ['A', '10', 'A → E → F → G', '6 + 4 + 3 = 13', '10 ≤ 13 (Yes)'],
                  ['B', '13', 'B → E → F → G', '6 + 4 + 3 = 13', '13 ≤ 13 (Yes)'],
                  ['C', '4', 'C → D → F → G', '6 + 6 + 3 = 15', '4 ≤ 15 (Yes)'],
                  ['S', '17', 'S → B → E → F → G', '5 + 6 + 4 + 3 = 18', '17 ≤ 18 (Yes)'],
                ],
              },
              result:
                'Every node satisfies $h(n) \\le h^*(n)$ $\\implies$ **YES, $h$ is admissible** (though **not consistent**, e.g., $h(B) = 13 > 6 + h(E) = 10$).',
            },
          ],
          finalAnswer:
            '**Yes, the heuristic $h$ is admissible** because $h(n) \\le h^*(n)$ holds for **every** node in the graph (including $h(G)=0$ and $h(B)=13 = h^*(B)$, $h(S)=17 \\le h^*(S)=18$). *(Important extra remark: $h$ is **NOT consistent**, e.g., $h(B) = 13 > c(B,E)+h(E) = 6+4 = 10$, which explains why Graph-Search A* without reopening returned cost $19$ instead of $18$!)*',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 2 — Alpha-Beta Pruning
    // =========================================================================
    {
      id: 'jan2019-q2',
      number: 'Q2',
      title: 'Minimax with Alpha-Beta Pruning (Including α = β Equality Cutoff)',
      points: '1 point',
      topics: ['Adversarial Search', 'Minimax', 'Alpha-Beta Pruning'],
      unitIds: ['unit-4'],
      statement:
        'Consider the adversarial search tree shown in Figure 3, where the root node is **MAX**. Apply the Minimax algorithm with **Alpha-Beta pruning** using the UCLM course rule (prune whenever $\\alpha \\ge \\beta$ / $\\beta \\le \\alpha$). Clearly show the chosen move, expected minimax value, and all pruned branches.',
      figures: [
        {
          src: '/figures/exams/jan2019_q2_gametree.png',
          caption:
            'Figure 3 (oriented upright): 3-ply adversarial search tree with root MAX and 27 leaf utilities.',
        },
      ],
      subQuestions: [
        {
          id: 'jan2019-q2a',
          label: 'Complete Alpha-Beta Execution',
          prompt:
            'Trace Alpha-Beta left-to-right, identify every cutoff (including equality cutoffs), and determine the optimal root move and minimax value.',
          steps: [
            {
              title: 'Trace Subtree 1 (MIN node M1)',
              methodUsed: 'Alpha-Beta Pruning (Lesson 4 Slide 33: α ≥ β)',
              unitRef: 'unit-4',
              formula: '\\text{Prune whenever } \\alpha \\ge \\beta',
              explanation:
                'Label the root `R`, level-1 MIN nodes `M1, M2, M3`, and level-2 MAX nodes `X1..X9` from left to right. Start at `R` with $(\\alpha=-\\infty, \\beta=+\\infty)$:\n1. **`M1` (MIN, $\\alpha=-\\infty, \\beta=+\\infty$):**\n   - **`X1` (MAX):** evaluates `5, -19, 16` $\\implies v = 16$. `M1` updates $v = 16, \\beta = 16$.\n   - **`X2` (MAX, $\\alpha=-\\infty, \\beta=16$):** evaluates `-4, 11, -17` ($11 < 16$, no cutoff) $\\implies v = 11$. `M1` updates $v = 11, \\beta = 11$.\n   - **`X3` (MAX, $\\alpha=-\\infty, \\beta=11$):** evaluates `5` ($v=5, \\alpha=5$), then `16` ($v=16, \\alpha=16$). Since **$\\alpha (16) \\ge \\beta (11)$**, **$\\beta$-PRUNE leaf `-1`!** Returns $16$ to `M1` (`M1` stays at $11$).\n2. **`R` (MAX)** receives $11$ from `M1` $\\implies$ updates **$v = 11, \\alpha = 11$**.',
              result: '`M1 = 11` (leaf `-1` under `X3` pruned); root `R` sets $\\alpha = 11$.',
            },
            {
              title: 'Trace Subtree 2 (MIN node M2) — Entire Subtrees Pruned',
              methodUsed: 'Alpha Cutoff at MIN Node',
              unitRef: 'unit-4',
              explanation:
                '3. **`M2` (MIN, inherits $\\alpha = 11, \\beta = +\\infty$):**\n   - **`X4` (MAX, $\\alpha=11, \\beta=+\\infty$):** evaluates `-14, -4, -13` $\\implies v = -4$. Returns $-4$ to `M2`.\n   - `M2` updates $v = -4, \\beta = -4$. Since **$\\alpha (11) \\ge \\beta (-4)$**, **$\\alpha$-PRUNE entire subtrees `X5` (`14, 13, 10`) and `X6` (`4, 9, 3`)!** (6 leaves skipped!)\n4. **`R` (MAX)** receives $-4$ from `M2` $\\implies$ stays at $v = 11, \\alpha = 11$.',
              result: '`M2` returns $-4$ and prunes `X5` & `X6` ($6$ leaves skipped); `R` stays at $\\alpha = 11$.',
            },
            {
              title: 'Trace Subtree 3 (MIN node M3) — Highlighting the α = β Equality Cutoff!',
              methodUsed: 'Non-Strict Cutoff (α ≥ β) & Final Decision',
              unitRef: 'unit-4',
              explanation:
                '5. **`M3` (MIN, inherits $\\alpha = 11, \\beta = +\\infty$):**\n   - **`X7` (MAX, $\\alpha=11, \\beta=+\\infty$):** evaluates `15, -11, 9` $\\implies v = 15$. `M3` updates $v = 15, \\beta = 15$.\n   - **`X8` (MAX, inherits $\\alpha=11, \\beta=15$):** evaluates first leaf **`15`** $\\implies v = 15, \\alpha = 15$.\n     - **CRITICAL COURSE RULE (`α ≥ β`):** Since **$\\alpha (15) \\ge \\beta (15)$** (equality!), **$\\beta$-PRUNE leaves `8` and `-3`!** (Because `X8` will return at least $15$, MIN node `M3` can never decrease its current $\\beta = 15$ via `X8`.) Returns $15$ to `M3`.\n   - **`X9` (MAX, inherits $\\alpha=11, \\beta=15$):** evaluates `-16` ($v=-16$), `-16` ($v=-16$), `19` ($v=19, \\alpha=19$; last child, nothing left to prune). Returns $19$ to `M3` (`M3` stays at $v = 15$).\n6. **`R` (MAX)** receives $15$ from `M3` ($15 > 11$) $\\implies$ updates **$v = 15, \\alpha = 15$**.\n\n**Summary:** Optimal move is the **3rd (rightmost) branch (`M3`)**, with expected minimax value **$15$**. In total, **$18$ of $27$ leaves** are evaluated and **$9$ leaves** are pruned.',
              table: {
                caption: 'Summary of All Alpha-Beta Cutoffs (January 2019 Q2)',
                headers: ['Cutoff #', 'Node (Type)', 'Condition', 'Pruned Branches / Leaves', '# Leaves Pruned'],
                rows: [
                  ['1', 'X3 (MAX under M1)', 'α = 16 ≥ β = 11', 'Leaf −1', '1'],
                  ['2', 'M2 (MIN, middle)', 'α = 11 ≥ β = −4', 'Entire MAX subtrees X5 (14, 13, 10) & X6 (4, 9, 3)', '6'],
                  ['3', 'X8 (MAX under M3)', 'α = 15 ≥ β = 15 (equality!)', 'Leaves 8 and −3', '2'],
                ],
                highlightLastRow: false,
              },
              diagram:
                'Annotated Alpha-Beta Tree (XX = Pruned):\n                         [R: MAX = 15]  (choose Branch 3 -> M3)\n             ┌─────────────────┼──────────────────┐\n       [M1: MIN=11]       [M2: MIN≤-4]       [M3: MIN=15]\n     ┌──────┼──────┐     ┌─────┼─────┐      ┌─────┼──────┐\n   X1=16  X2=11  X3≥16 X4=-4  X5:XX X6:XX X7=15 X8≥15  X9=19\n   5,-19, -4,11, 5,16, -14,-4,            15,-11, 15,XX, -16,-16,\n    16     -17   XX(-1)  -13                9     (8,-3)   19',
              result: 'Expected minimax utility = **15** via **3rd (rightmost) branch**; **9 leaves pruned** (18/27 visited).',
            },
          ],
          finalAnswer:
            '- **Optimal move for MAX:** **3rd (rightmost) branch (`M3`)**.\n- **Expected Minimax value:** **$15$**.\n- **Pruned branches ($9$ leaves total; $18/27$ evaluated):**\n  1. At `X3` (3rd child of `M1`): pruned leaf **`-1`** ($\\alpha = 16 \\ge \\beta = 11$).\n  2. At `M2` (middle MIN node): pruned entire subtrees **`X5` (`14, 13, 10`) and `X6` (`4, 9, 3`)** ($\\alpha = 11 \\ge \\beta = -4$).\n  3. At `X8` (2nd child of `M3`): pruned leaves **`8` and `-3`** via the non-strict equality cutoff ($\\alpha = 15 \\ge \\beta = 15$).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 3 — Q-Learning on 2x3 Maze with Pre-Populated Q-Values
    // =========================================================================
    {
      id: 'jan2019-q3',
      number: 'Q3',
      title: 'Q-Learning Execution on a 2×3 Deterministic Maze (3 Episodes)',
      points: '2 points',
      topics: ['Reinforcement Learning', 'Q-Learning', 'Greedy Action Selection', 'Suboptimal Policy'],
      unitIds: ['unit-5'],
      statement:
        'Consider the $2 \\times 3$ deterministic maze in Figure 2. Interior lines represent passages between cells, while exterior borders cannot be crossed (bumping into a border leaves the agent in the same state). In every non-terminal state, the agent can execute `Up`, `Right`, `Down`, `Left` (using this exact order for tie-breaking). Terminal states are $s_4$ ($R = -1$) and $s_5$ ($R = +1$); every action in a non-terminal state yields step reward $r = -0.1$.\n\nStarting from the pre-populated Q-values shown in Figure 2, execute **3 episodes of greedy Q-learning** with $\\gamma = 1.0$ and $\\alpha = 0.5$: Episode 1 starts at $s_0$, Episode 2 starts at $s_2$, and Episode 3 starts at $s_2$. Detail the evolution of the Q-table, the obtained policy, and the expected utility.',
      dataTables: [
        {
          caption: 'Initial Q-Table Read from Figure 2',
          headers: ['State', 'Up', 'Right', 'Down', 'Left'],
          rows: [
            ['s0', '−0.05', '−0.05', '0.00', '0.00'],
            ['s1', '0.00', '0.50', '0.00', '0.00'],
            ['s2', '−0.05', '0.00', '0.00', '0.00'],
            ['s3', '0.00', '0.70', '0.00', '0.00'],
          ],
        },
      ],
      figures: [
        {
          src: '/figures/exams/jan2019_q3_maze.png',
          caption:
            'Figure 2: Deterministic 2×3 maze showing initial Q-values for each direction (Up, Right, Down, Left) and agent starting at s0.',
        },
      ],
      subQuestions: [
        {
          id: 'jan2019-q3a',
          label: 'Episode 1, 2 & 3 Trace + Policy & Utility',
          prompt:
            'Execute the 3 episodes step-by-step, show the Q-table after each episode, extract the learned policy, and report its expected utility.',
          steps: [
            {
              title: 'Episode 1 (Starts in s0)',
              methodUsed: 'Greedy Q-Learning (α = 0.5, γ = 1.0, Ties: U > R > D > L)',
              unitRef: 'unit-5',
              formula:
                '\\hat{Q}(s, a) \\leftarrow 0.5\\,\\hat{Q}(s, a) + 0.5\\,y, \\quad y = \\begin{cases} -0.1 + R(s\') & s\' \\in \\{s_4, s_5\\} \\\\ -0.1 + \\max_{a\'} \\hat{Q}(s\', a\') & \\text{otherwise} \\end{cases}',
              explanation:
                '1. At $s_0$: max $Q = 0$ (tied `Down, Left`) $\\implies$ tie-break picks **`Down`** $\\to$ hits wall, stays at $s_0$. $\\max Q(s_0,\\cdot)=0 \\implies y = -0.1 \\implies Q(s_0, \\text{Down}) = 0.5(0)+0.5(-0.1) = -0.05$.\n2. At $s_0$: max $Q = 0$ (`Left` only) $\\implies$ picks **`Left`** $\\to$ hits wall, stays at $s_0$. $\\max Q(s_0,\\cdot)=0$ (before update) $\\implies y = -0.1 \\implies Q(s_0, \\text{Left}) = -0.05$.\n3. At $s_0$: all 4 actions now equal $-0.05$! Tie-break picks **`Up`** $\\to s_1$. $\\max Q(s_1,\\cdot) = 0.50 \\implies y = -0.1 + 0.50 = 0.40 \\implies Q(s_0, \\text{Up}) = 0.5(-0.05)+0.5(0.40) = \\mathbf{0.175}$.\n4. At $s_1$: max $Q = 0.50$ (`Right`) $\\to s_3$. $\\max Q(s_3,\\cdot) = 0.70 \\implies y = -0.1 + 0.70 = 0.60 \\implies Q(s_1, \\text{Right}) = 0.5(0.50)+0.5(0.60) = \\mathbf{0.55}$.\n5. At $s_3$: max $Q = 0.70$ (`Right`) $\\to s_5$ (terminal $+1$). $y = -0.1 + 1.0 = 0.90 \\implies Q(s_3, \\text{Right}) = 0.5(0.70)+0.5(0.90) = \\mathbf{0.80}$. **Episode 1 ends!**',
              table: {
                caption: 'Q-Table After Episode 1',
                headers: ['State', 'Up', 'Right', 'Down', 'Left'],
                rows: [
                  ['s0', '0.175', '−0.05', '−0.05', '−0.05'],
                  ['s1', '0.00', '0.55', '0.00', '0.00'],
                  ['s2', '−0.05', '0.00', '0.00', '0.00'],
                  ['s3', '0.00', '0.80', '0.00', '0.00'],
                ],
              },
              result:
                'Episode 1 updates $Q(s_0,\\text{Down})=-0.05$, $Q(s_0,\\text{Left})=-0.05$, $Q(s_0,\\text{Up})=0.175$, $Q(s_1,\\text{Right})=0.55$, $Q(s_3,\\text{Right})=0.80$.',
            },
            {
              title: 'Episode 2 (Starts in s2)',
              methodUsed: 'Greedy Q-Learning (Terminal Pit Transition)',
              unitRef: 'unit-5',
              explanation:
                '1. At $s_2$: Q-values are `(Up: -0.05, Right: 0, Down: 0, Left: 0)`. Maximum is $0$ (tied `Right, Down, Left`) $\\implies$ tie-break picks **`Right`** $\\to s_4$ (terminal $-1$!).\n   - Target $y = -0.1 + (-1.0) = -1.1$.\n   - Update: $Q(s_2, \\text{Right}) \\leftarrow 0.5(0) + 0.5(-1.1) = \\mathbf{-0.55}$. **Episode 2 ends immediately!**',
              table: {
                caption: 'Q-Table After Episode 2',
                headers: ['State', 'Up', 'Right', 'Down', 'Left'],
                rows: [
                  ['s0', '0.175', '−0.05', '−0.05', '−0.05'],
                  ['s1', '0.00', '0.55', '0.00', '0.00'],
                  ['s2', '−0.05', '−0.55', '0.00', '0.00'],
                  ['s3', '0.00', '0.80', '0.00', '0.00'],
                ],
              },
              result: 'Episode 2 hits terminal pit $s_4$: $Q(s_2, \\text{Right}) = -0.55$.',
            },
            {
              title: 'Episode 3 (Starts in s2)',
              methodUsed: 'Greedy Q-Learning',
              unitRef: 'unit-5',
              explanation:
                '1. At $s_2$: Q-values are `(Up: -0.05, Right: -0.55, Down: 0, Left: 0)`. Tie-break picks **`Down`** $\\to$ hits wall, stays at $s_2$. $\\max Q(s_2,\\cdot) = 0 \\implies y = -0.1 \\implies Q(s_2, \\text{Down}) = \\mathbf{-0.05}$.\n2. At $s_2$: max $Q = 0$ (`Left` only!) $\\implies$ picks **`Left`** $\\to s_0$. $\\max Q(s_0,\\cdot) = 0.175 \\implies y = -0.1 + 0.175 = +0.075 \\implies Q(s_2, \\text{Left}) = 0.5(0) + 0.5(0.075) = \\mathbf{0.0375}$.\n3. At $s_0$: max $Q = 0.175$ (`Up`) $\\to s_1$. $\\max Q(s_1,\\cdot) = 0.55 \\implies y = -0.1 + 0.55 = 0.45 \\implies Q(s_0, \\text{Up}) = 0.5(0.175) + 0.5(0.45) = \\mathbf{0.3125}$.\n4. At $s_1$: max $Q = 0.55$ (`Right`) $\\to s_3$. $\\max Q(s_3,\\cdot) = 0.80 \\implies y = -0.1 + 0.80 = 0.70 \\implies Q(s_1, \\text{Right}) = 0.5(0.55) + 0.5(0.70) = \\mathbf{0.625}$.\n5. At $s_3$: max $Q = 0.80$ (`Right`) $\\to s_5$ (terminal $+1$). $y = -0.1 + 1.0 = 0.90 \\implies Q(s_3, \\text{Right}) = 0.5(0.80) + 0.5(0.90) = \\mathbf{0.85}$. **Episode 3 ends!**',
              table: {
                caption: 'Final Q-Table After Episode 3',
                headers: ['State', 'Up', 'Right', 'Down', 'Left', 'Greedy π(s)'],
                rows: [
                  ['s0', '0.3125', '−0.05', '−0.05', '−0.05', 'Up'],
                  ['s1', '0.00', '0.625', '0.00', '0.00', 'Right'],
                  ['s2', '−0.05', '−0.55', '−0.05', '0.0375', 'Left'],
                  ['s3', '0.00', '0.85', '0.00', '0.00', 'Right'],
                ],
                highlightLastRow: false,
              },
              result:
                'Final Q-table obtained; greedy policy is $\\pi(s_0)=\\text{Up}, \\pi(s_1)=\\text{Right}, \\pi(s_2)=\\text{Left}, \\pi(s_3)=\\text{Right}$.',
            },
            {
              title: 'Policy evaluation & true expected utility vs. learned Q-estimates',
              methodUsed: 'Policy Utility Analysis (Exploration Deficit)',
              unitRef: 'unit-5',
              explanation:
                'Executing the obtained greedy policy $\\pi$ deterministically from each state yields its **true expected utility $U^\\pi(s)$**:\n- From **$s_0$**: $s_0 \\xrightarrow{\\text{Up}} s_1 \\xrightarrow{\\text{Right}} s_3 \\xrightarrow{\\text{Right}} s_5$ (3 steps) $\\implies U^\\pi(s_0) = 3(-0.1) + 1.0 = \\mathbf{0.7}$ (optimal! Current Q-estimate $\\hat{Q}(s_0,\\text{Up}) = 0.3125$).\n- From **$s_1$**: $s_1 \\xrightarrow{\\text{Right}} s_3 \\xrightarrow{\\text{Right}} s_5$ (2 steps) $\\implies U^\\pi(s_1) = 2(-0.1) + 1.0 = \\mathbf{0.8}$ (optimal; $\\hat{Q} = 0.625$).\n- From **$s_3$**: $s_3 \\xrightarrow{\\text{Right}} s_5$ (1 step) $\\implies U^\\pi(s_3) = -0.1 + 1.0 = \\mathbf{0.9}$ (optimal; $\\hat{Q} = 0.85$).\n- From **$s_2$**: $s_2 \\xrightarrow{\\text{Left}} s_0 \\xrightarrow{\\text{Up}} s_1 \\xrightarrow{\\text{Right}} s_3 \\xrightarrow{\\text{Right}} s_5$ (4 steps!) $\\implies U^\\pi(s_2) = 4(-0.1) + 1.0 = \\mathbf{0.6}$ (current Q-estimate $\\hat{Q}(s_2,\\text{Left}) = 0.0375$).\n\n**Key RL insight (Unit 5 Slide 58):** The learned policy is **suboptimal at $s_2$**! The true optimal action is $\\pi^*(s_2) = \\text{Up}$ (reaching $s_5$ in 2 steps with utility $0.8$), but because action `Up` started at $-0.05$ and pure greedy selection found a positive path via `Left` ($+0.0375$), a purely greedy agent will **never explore** `(s2, Up)` again without $\\varepsilon$-greedy or an exploration function!',
              result:
                'True policy utilities: $U^\\pi(s_0)=0.7$, $U^\\pi(s_1)=0.8$, $U^\\pi(s_2)=0.6$ (suboptimal vs $0.8$!), $U^\\pi(s_3)=0.9$.',
            },
          ],
          finalAnswer:
            '- **Final Q-table (non-zero/updated):** $s_0$: `(Up: 0.3125, R: -0.05, D: -0.05, L: -0.05)`; $s_1$: `(R: 0.625, others: 0)`; $s_2$: `(Up: -0.05, R: -0.55, D: -0.05, L: 0.0375)`; $s_3$: `(R: 0.85, others: 0)`.\n- **Obtained policy:** **$\\pi(s_0) = \\text{Up}$, $\\pi(s_1) = \\text{Right}$, $\\pi(s_2) = \\text{Left}$, $\\pi(s_3) = \\text{Right}$**.\n- **Expected utility of $\\pi$:** **$U^\\pi(s_0) = 0.7$**, $U^\\pi(s_1) = 0.8$, $U^\\pi(s_3) = 0.9$, and **$U^\\pi(s_2) = 0.6$** (suboptimal at $s_2$ compared to $U^*(s_2)=0.8$ due to lack of exploration under pure greedy selection). *(Learned Q-estimates: $\\hat{U}(s_0)=0.3125$, $\\hat{U}(s_1)=0.625$, $\\hat{U}(s_2)=0.0375$, $\\hat{U}(s_3)=0.85$.)*',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 4 — Streetlight Placement Optimization
    // =========================================================================
    {
      id: 'jan2019-q4',
      number: 'Q4',
      title: 'Streetlight Placement Optimization: Metaheuristic & GA Design',
      points: '2.5 points',
      topics: ['Combinatorial / Numerical Optimization', 'Hill Climbing vs. GA', 'Arithmetical Crossover'],
      unitIds: ['unit-6', 'unit-7', 'unit-8'],
      statement:
        'A company is hired to install $n$ streetlights in a rectangular terrain of dimensions $x \\times y$. Each streetlight\'s position is represented by coordinates $(i, j)$ with $i \\in [1, x]$ and $j \\in [1, y]$. Each streetlight illuminates a circle of radius $d$, and the company provides a function $\\text{overlap}((i, j), (k, l)) \\to \\text{surface}\\;(\\text{m}^2)$ measuring the overlapping illuminated area between any two streetlights. Design a metaheuristic solution to determine the best locations for the $n$ streetlights.',
      subQuestions: [
        {
          id: 'jan2019-q4a',
          label: 'Part (a)',
          prompt:
            'Propose a representation for candidate configurations easily handled by metaheuristics. Justify your choice and give an example configuration.',
          steps: [
            {
              title: 'Define coordinate-pair vector representation',
              methodUsed: 'Real / Integer Coordinate Vector Encoding (Unit 6)',
              unitRef: 'unit-6',
              formula: 'c = \\bigl((i_1, j_1),\\; (i_2, j_2),\\; \\dots,\\; (i_n, j_n)\\bigr), \\qquad i_k \\in [1, x],\\; j_k \\in [1, y]',
              explanation:
                'Encode a configuration as a **vector of $n$ coordinate pairs** (equivalently a flat numerical vector of length $2n$: $(i_1, j_1, i_2, j_2, \\dots, i_n, j_n)$), where each pair $(i_k, j_k)$ stores the location of streetlight $k$ within the bounded rectangle $[1, x] \\times [1, y]$ (real-valued for continuous terrain, or integer-valued if placed on a $1\\text{ m}$ grid).\n\n**Justification:**\n1. **Exact cardinality built-in:** Always represents **exactly $n$ streetlights** (unlike an $x \\times y$ binary matrix where bit-flips or crossover would change the number of lamps and require $x \\cdot y$ variables!).\n2. **Compactness & scalability:** Vector length is $2n$ regardless of how large $x$ and $y$ are.\n3. **Direct fitness evaluation & closed operators:** Each pair feeds directly into `overlap((i_a, j_a), (i_b, j_b))`, and clamping coordinates to $[1, x] \\times [1, y]$ preserves feasibility.\n\n**Concrete example** ($x = 100\\text{ m}$, $y = 60\\text{ m}$, $n = 4$ streetlights):\n`c = ((20, 15), (75, 15), (25, 45), (80, 45))`.',
              result: 'Length-$n$ vector of bounded coordinate pairs $((i_1,j_1), \\dots, (i_n,j_n))$.',
            },
          ],
          finalAnswer:
            'Use a **vector of $n$ coordinate pairs** $c = ((i_1, j_1), \\dots, (i_n, j_n))$ with $i_k \\in [1, x]$, $j_k \\in [1, y]$ (equivalently a $2n$-element numerical vector). It guarantees exactly $n$ lamps, scales with $n$ rather than terrain area $x \\cdot y$, and plugs directly into `overlap`. **Example ($100 \\times 60$, $n=4$):** `c = ((20, 15), (75, 15), (25, 45), (80, 45))`.',
        },
        {
          id: 'jan2019-q4b',
          label: 'Part (b)',
          prompt:
            'Formalize the evaluation (fitness) function (formula or pseudocode) and clearly state whether it is a maximization or minimization problem.',
          steps: [
            {
              title: 'Formalize pairwise overlap minimization (and boundary-spill note)',
              methodUsed: 'Objective Function Formalization (Unit 6)',
              unitRef: 'unit-6',
              formula:
                'f(c) = \\sum_{a=1}^{n-1} \\sum_{b=a+1}^{n} \\text{overlap}\\bigl((i_a, j_a),\\; (i_b, j_b)\\bigr), \\qquad c^* = \\arg\\min_{c \\in C} f(c)',
              explanation:
                'Since each streetlight illuminates a fixed circular area $\\pi d^2$, maximizing the effective illuminated surface of the terrain is achieved by **MINIMIZING total pairwise overlap** between all $\\binom{n}{2}$ pairs of streetlights (optimal bound $f(c^*) = 0$ when all lamps are separated by at least $2d$).\n\n**Important boundary consideration:** Minimizing pairwise overlap alone might push streetlights into the extreme edges/corners of $[1, x] \\times [1, y]$ so part of their circle of radius $d$ falls *outside* the terrain! To prevent wasted light outside the terrain, either:\n- Restrict placement coordinates to the interior box $[1+d, x-d] \\times [1+d, y-d]$ (when $x, y > 2d$), **or**\n- Add a boundary-spill term $\\sum_{a=1}^{n} \\text{outOfBounds}((i_a, j_a), d)$ to the minimization objective.\n\n*(Equivalently, one can frame it as maximizing $n \\pi d^2 - f(c)$, noting that pairwise subtraction is an exact first-order approximation that double-counts triple overlaps.)*',
              result:
                '**Minimization** of $f(c) = \\sum_{a=1}^{n-1} \\sum_{b=a+1}^{n} \\text{overlap}((i_a, j_a), (i_b, j_b))$ (plus optional boundary-spill constraint/penalty).',
            },
          ],
          finalAnswer:
            '**Minimization problem:** $f(c) = \\sum_{a=1}^{n-1} \\sum_{b=a+1}^{n} \\text{overlap}((i_a, j_a), (i_b, j_b))$ (optionally adding wasted illumination outside $[1,x]\\times[1,y]$, or constraining coordinates to $[1+d, x-d] \\times [1+d, y-d]$ so circles remain inside the terrain). Lower overlap $\\iff$ larger illuminated coverage, with ideal minimum $0$.',
        },
        {
          id: 'jan2019-q4c',
          label: 'Part (c)',
          prompt:
            'Which metaheuristic — Hill Climbing or Genetic Algorithms — is more suitable for this problem? Justify your answer.',
          steps: [
            {
              title: 'Compare Hill Climbing vs. Genetic Algorithms on the streetlight landscape',
              methodUsed: 'Trajectory vs. Population-Based Metaheuristics (Units 6–8)',
              unitRef: 'unit-7',
              explanation:
                '**Genetic Algorithms (GA)** are more suitable than basic Hill Climbing for this problem:\n1. **Continuous / huge multimodal search space:** With $2n$ continuous (or large discrete) coordinates, enumerating a full neighbourhood $N(x)$ for steepest-ascent Hill Climbing is expensive or impossible without coarse discretization.\n2. **Severe plateaus and local optima:** Whenever two lamps are separated by more than $2d$, their overlap is $0$, creating vast **flat plateaus** where single-lamp moves yield zero improvement and Hill Climbing halts prematurely. Conversely, escaping dense clusters often requires **coordinated simultaneous moves** of several lamps (ridges/local optima).\n3. **Global exploration + recombination:** A GA maintains a diverse **population** of complete layouts, explores multiple spatial regions simultaneously, and uses **crossover** to combine well-spaced lamp subsets from different parents while **mutation** escapes local optima and fine-tunes positions.\n\n*(Note: Hill Climbing could only be effective here if extended via Random-Restart/Simulated Annealing or used as a local refinement step inside a hybrid memetic algorithm.)*',
              result: '**Genetic Algorithms** are more suitable due to multimodality, plateaus, and coordinated multi-lamp moves.',
            },
          ],
          finalAnswer:
            '**Genetic Algorithms** are more suitable. The $2n$-dimensional streetlight placement landscape is very large (potentially continuous) and suffers heavily from **local optima, ridges, and flat plateaus** (where moving one lamp alone fails to improve overlap), causing basic Hill Climbing to get trapped early. A GA explores the space globally via a population and recombines good partial layouts through crossover.',
        },
        {
          id: 'jan2019-q4d',
          label: 'Part (d)',
          prompt:
            'Considering your answer to Part (c), propose and describe the specific operators needed to implement the proposed metaheuristic.',
          steps: [
            {
              title: 'Define GA operators for coordinate-pair vectors (Unit 8)',
              methodUsed: 'Real / Numerical Genetic Algorithm Operators',
              unitRef: 'unit-8',
              formula: 'c_k^1 = \\alpha\\, p_k^1 + (1 - \\alpha)\\, p_k^2, \\qquad c_k^2 = \\alpha\\, p_k^2 + (1 - \\alpha)\\, p_k^1 \\quad (\\alpha \\in (0,1),\\; \\alpha \\neq 0.5)',
              explanation:
                '1. **Selection — Tournament Selection ($k=2$ or $3$)** (or Rank Selection): Works directly on **minimization** (pick the candidate with lowest $f(c)$) without needing to invert $f(c)$ (which would divide by $0$ at optimal overlap $f = 0$!).\n2. **Crossover ($p_c \\approx 0.7$–$0.9$):** Two natural choices from Unit 8:\n   - **One-Point / Two-Point / Uniform Crossover at the lamp-pair level:** Exchanges complete coordinate pairs $(i_k, j_k)$ between two parents (preserving good 2D lamp locations without tearing $i_k$ apart from $j_k$).\n   - **Simple or Whole Arithmetical Crossover (Unit 8 Slide 37, for real coordinates):** For positions $k = 1 \\dots r$ (simple) or all $k = 1 \\dots n$ (whole), compute weighted averages $c_k^1 = \\alpha p_k^1 + (1-\\alpha) p_k^2$ and $c_k^2 = \\alpha p_k^2 + (1-\\alpha) p_k^1$ with $\\alpha \\in (0, 1), \\alpha \\neq 0.5$ (avoiding $\\alpha = 0.5$ which produces two identical children!). Coordinates automatically stay inside convex bounds $[1, x] \\times [1, y]$.\n3. **Mutation ($p_m \\approx 1/n$ per lamp):**\n   - **Gaussian perturbation** (real coordinates): add small zero-mean Gaussian noise $(\\Delta i, \\Delta j) \\sim \\mathcal{N}(0, \\sigma^2)$ to a lamp\'s coordinates, clamping to $[1, x] \\times [1, y]$ (fine local adjustment and diversity recovery).\n   - **Uniform random reset:** occasionally relocate a streetlight to a uniformly random position inside $[1, x] \\times [1, y]$ for stronger diversification.\n4. **Replacement — Elitism:** Replace the worst individual in $P\'_t$ with the best individual in $P_t$ so the lowest-overlap configuration found so far is never lost.',
              result:
                'Tournament selection + Pair-level or Arithmetical crossover + Gaussian/Reset mutation (clamped) + Elitism.',
            },
          ],
          finalAnswer:
            '- **Selection:** **Tournament selection** ($k=2$ or $3$) — natively handles minimization and $f(c)=0$.\n- **Crossover:** **Pair-level One-Point/Uniform crossover** (exchanging whole $(i_k, j_k)$ pairs) and/or **Simple/Whole Arithmetical crossover** ($c_k^1 = \\alpha p_k^1 + (1-\\alpha)p_k^2$ with $\\alpha \\neq 0.5$, automatically respecting rectangular bounds).\n- **Mutation:** **Gaussian perturbation** (clamped to $[1,x]\\times[1,y]$) or **uniform random reset** of a streetlight\'s coordinates with low probability $p_m$.\n- **Replacement:** **Elitism** (preserving the lowest-overlap layout across generations).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 5 — Federer vs. Nadal Decision Tree
    // =========================================================================
    {
      id: 'jan2019-q5',
      number: 'Q5',
      title: 'Federer vs. Nadal Decision Tree Induction (Classification Error)',
      points: '2 points',
      topics: ['Decision Trees', 'Classification Error', 'ConstructTree', 'Empty Branches'],
      unitIds: ['unit-10'],
      statement:
        'A Swiss betting house has collected $16$ historical matches between Federer (`F`) and Nadal (`N`) (Table 1). Build a decision tree predicting `Winner` following the `ConstructTree` algorithm seen in class, using **partition classification error** as the splitting criterion. Break attribute ties using **`Time ≺ Kind ≺ Surface`** and class ties using **`F ≺ N`**.',
      dataTables: [
        {
          caption: 'Table 1: Federer vs. Nadal Matches (N = 16: 11 F, 5 N)',
          headers: ['#', 'Time', 'Kind', 'Surface', 'Winner'],
          rows: [
            ['1', 'Morning', 'Master', 'Grass', 'F'],
            ['2', 'Morning', 'Master', 'Grass', 'F'],
            ['3', 'Evening', 'Friendly', 'Hard', 'F'],
            ['4', 'Evening', 'Friendly', 'Hard', 'F'],
            ['5', 'Afternoon', 'Grand Slam', 'Hard', 'F'],
            ['6', 'Afternoon', 'Grand Slam', 'Hard', 'F'],
            ['7', 'Afternoon', 'Grand Slam', 'Hard', 'F'],
            ['8', 'Afternoon', 'Grand Slam', 'Grass', 'F'],
            ['9', 'Afternoon', 'Grand Slam', 'Sand', 'F'],
            ['10', 'Afternoon', 'Grand Slam', 'Sand', 'F'],
            ['11', 'Afternoon', 'Master', 'Grass', 'F'],
            ['12', 'Morning', 'Grand Slam', 'Sand', 'N'],
            ['13', 'Evening', 'Master', 'Mixed', 'N'],
            ['14', 'Afternoon', 'Friendly', 'Mixed', 'N'],
            ['15', 'Afternoon', 'Master', 'Sand', 'N'],
            ['16', 'Afternoon', 'Master', 'Sand', 'N'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jan2019-q5a',
          label: 'Complete Decision Tree Construction',
          prompt:
            'Apply `ConstructTree` step-by-step using Classification Error and the given tie-breaking rules.',
          steps: [
            {
              title: 'Step 1 — Root node split (|T| = 16: 11 F, 5 N)',
              methodUsed: 'Classification Error Splitting Criterion (Unit 10)',
              unitRef: 'unit-10',
              formula: '\\text{Error}(T, A_k) = \\frac{\\sum_{v} \\text{err}(T_v)}{|T|}',
              explanation:
                'Evaluate all three attributes on all $16$ matches:\n- **`Time`:**\n  - `Morning` (#1, #2, #12): 2 `F`, 1 `N` $\\to$ `F` (1 err)\n  - `Afternoon` (#5–#11, #14–#16): 7 `F`, 3 `N` $\\to$ `F` (3 err)\n  - `Evening` (#3, #4, #13): 2 `F`, 1 `N` $\\to$ `F` (1 err)\n  - $\\text{Error}(\\text{Time}) = \\frac{1+3+1}{16} = \\frac{5}{16} = 31.25\\%$\n- **`Kind`:**\n  - `Friendly` (#3, #4, #14): 2 `F`, 1 `N` $\\to$ `F` (1 err)\n  - `Master` (#1, #2, #11, #13, #15, #16): 3 `F`, 3 `N` $\\to$ `F` by `F ≺ N` (3 err)\n  - `Grand Slam` (#5–#10, #12): 6 `F`, 1 `N` $\\to$ `F` (1 err)\n  - $\\text{Error}(\\text{Kind}) = \\frac{1+3+1}{16} = \\frac{5}{16} = 31.25\\%$\n- **`Surface`:**\n  - `Grass` (#1, #2, #8, #11): 4 `F`, 0 `N` $\\to$ **pure leaf `F (4/0)`** (0 err)\n  - `Hard` (#3–#7): 5 `F`, 0 `N` $\\to$ **pure leaf `F (5/0)`** (0 err)\n  - `Sand` (#9, #10, #12, #15, #16): 2 `F`, 3 `N` $\\to$ `N` (2 err)\n  - `Mixed` (#13, #14): 0 `F`, 2 `N` $\\to$ **pure leaf `N (2/0)`** (0 err)\n  - $\\text{Error}(\\text{Surface}) = \\frac{0+0+2+0}{16} = \\frac{2}{16} = \\mathbf{12.5\\%}$!\n\n**Select `Surface` as the root!** Three of its four branches (`Grass`, `Hard`, `Mixed`) are immediately pure leaves; recurse only on `Surface = Sand`.',
              table: {
                caption: 'Root Split Comparison (|T| = 16)',
                headers: ['Attribute', 'Branch Breakdown (F, N)', 'Errors', 'Error Rate'],
                rows: [
                  ['Time', 'Morning (2,1), Afternoon (7,3), Evening (2,1)', '5 / 16', '31.25%'],
                  ['Kind', 'Friendly (2,1), Master (3,3), Grand Slam (6,1)', '5 / 16', '31.25%'],
                  ['Surface', 'Grass (4,0), Hard (5,0), Sand (2,3), Mixed (0,2)', '2 / 16', '12.50% (BEST)'],
                ],
                highlightLastRow: true,
              },
              result: 'Root = **`Surface`**; pure leaves `Grass → F (4/0)`, `Hard → F (5/0)`, `Mixed → N (2/0)`; recurse on `Sand`.',
            },
            {
              title: 'Step 2 — Recurse on Surface = Sand (|T| = 5: #9, #10, #12, #15, #16)',
              methodUsed: 'ConstructTree Recursion',
              unitRef: 'unit-10',
              explanation:
                'Examples in `Surface = Sand`: #9 `(Afternoon, Grand Slam, F)`, #10 `(Afternoon, Grand Slam, F)`, #12 `(Morning, Grand Slam, N)`, #15 `(Afternoon, Master, N)`, #16 `(Afternoon, Master, N)`. Parent majority class = **`N`** (3 `N`, 2 `F`). Remaining attributes: `Time`, `Kind`.\n- **`Time`:**\n  - `Morning` (#12): 1 `N` (0 err)\n  - `Afternoon` (#9, #10, #15, #16): 2 `F`, 2 `N` $\\to$ tie (2 err)\n  - `Evening`: empty (0 err)\n  - $\\text{Error}(\\text{Time}) = 2/5 = 40\\%$\n- **`Kind`:**\n  - `Friendly`: empty $\\to$ **leaf `N (0/0)`** (parent majority, 0 err)\n  - `Master` (#15, #16): 0 `F`, 2 `N` $\\to$ **pure leaf `N (2/0)`** (0 err)\n  - `Grand Slam` (#9, #10, #12): 2 `F`, 1 `N` $\\to$ `F` (1 err)\n  - $\\text{Error}(\\text{Kind}) = \\mathbf{1/5 = 20\\%}$!\n\n**Select `Kind`!** Recurse only on `Kind = Grand Slam`.',
              result: 'Under `Surface = Sand`, select **`Kind`**: `Friendly → N (0/0)`, `Master → N (2/0)`, recurse on `Grand Slam`.',
            },
            {
              title: 'Step 3 — Recurse on Surface = Sand, Kind = Grand Slam (|T| = 3: #9, #10, #12)',
              methodUsed: 'Final Split & Empty-Branch Rule',
              unitRef: 'unit-10',
              explanation:
                'Remaining examples: #9 `(Afternoon → F)`, #10 `(Afternoon → F)`, #12 `(Morning → N)`. Parent majority class = **`F`** (2 `F`, 1 `N`). Only remaining attribute is **`Time`**:\n- `Morning` (#12) $\\to$ **pure leaf `N (1/0)`**\n- `Afternoon` (#9, #10) $\\to$ **pure leaf `F (2/0)`**\n- `Evening` (empty) $\\to$ **leaf `F (0/0)`** (parent majority class of this node is `F`!).\n\nError $= 0/3 = 0\\%$. The complete decision tree classifies all $16/16$ training matches with **0% training error**!',
              diagram:
                'Final Decision Tree (Federer vs. Nadal, 0% training error):\nSurface\n ├── Grass ──► F (4/0)\n ├── Hard  ──► F (5/0)\n ├── Sand  ──► Kind\n │              ├── Friendly   ──► N (0/0)  [empty -> parent majority N]\n │              ├── Master     ──► N (2/0)\n │              └── Grand Slam ──► Time\n │                                  ├── Morning   ──► N (1/0)\n │                                  ├── Afternoon ──► F (2/0)\n │                                  └── Evening   ──► F (0/0)  [empty -> parent majority F]\n └── Mixed ──► N (2/0)',
              result: 'Complete 8-leaf decision tree with 0% training error (16/16).',
            },
          ],
          finalAnswer:
            'Final decision tree (`0%` training error, $8$ leaves):\n- **Root = `Surface`:**\n  - `Grass` $\\to$ **`F (4/0)`**\n  - `Hard` $\\to$ **`F (5/0)`**\n  - `Mixed` $\\to$ **`N (2/0)`**\n  - `Sand` $\\to$ **`Kind`**:\n    - `Friendly` $\\to$ **`N (0/0)`** *(empty $\\to$ parent majority `N`)*\n    - `Master` $\\to$ **`N (2/0)`**\n    - `Grand Slam` $\\to$ **`Time`**:\n      - `Morning` $\\to$ **`N (1/0)`**\n      - `Afternoon` $\\to$ **`F (2/0)`**\n      - `Evening` $\\to$ **`F (0/0)`** *(empty $\\to$ parent majority `F`)*',
        },
      ],
    },
  ],
};

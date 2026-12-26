import { ProblemCollection } from '../../types';

export const EXAM_JAN_2022: ProblemCollection = {
  id: 'exam-jan-2022',
  kind: 'exam',
  title: 'January 2022 — Official Exam',
  subtitle: 'Intelligent Systems (2021/2022) · 14 January 2022',
  year: '2022',
  sourceFile: 'january2022.pdf',
  description:
    'Full official UCLM exam covering DFS & A* Graph-Search with admissibility/consistency analysis, Alpha-Beta pruning, Value Iteration on an n-state deterministic MDP, Decision Tree learning & Laplace pruning (Middle Earth dataset), plus 7 True/False and 3 calculation items on search, local search, RL, GAs, and OneR.',
  problems: [
    // =========================================================================
    // PROBLEM 1: Undirected Graph Search (DFS, A*, Admissibility/Consistency)
    // =========================================================================
    {
      id: 'jan2022-q1',
      number: 'Q.1',
      title: 'Undirected Map Search: DFS, A* & Heuristic Properties',
      points: '2 points',
      topics: ['Depth-First Search', 'A* Search', 'Graph-Search', 'Admissibility', 'Consistency'],
      unitIds: ['unit-2', 'unit-3'],
      statement:
        'Given the undirected weighted map in Figure 1 (where every undirected edge $X - Y$ allows transitions in both directions $X \\to Y$ and $Y \\to X$, and the value in parentheses inside each city is its heuristic $h$), find a path from city $S$ to goal city $G$. Successors are generated in alphabetical order, and ties in the open list are broken by selecting the **oldest node** (smallest generation number). Show the solution path, depth, cost, and the number of generated, explored, and expanded nodes, with an annotated search tree.',
      figures: [
        {
          src: '/figures/exams/jan2022_q1_graph.png',
          caption: 'Figure 1: Undirected weighted map from S to G with heuristic values h(n) in parentheses.',
        },
      ],
      dataTables: [
        {
          caption: 'Graph adjacency list (alphabetical successor order) and heuristic values',
          headers: ['City', 'h(n)', 'Adjacent Cities (with edge cost)'],
          rows: [
            ['S', '10', 'A (1), B (3), D (9)'],
            ['A', '15', 'D (10), S (1)'],
            ['B', '12', 'D (3), S (3)'],
            ['D', '0', 'A (10), B (3), G (15), H (2), I (4), S (9)'],
            ['H', '8', 'D (2), G (9), K (7)'],
            ['I', '1', 'D (4), G (8), L (3)'],
            ['K', '7', 'G (8), H (7)'],
            ['L', '2', 'G (3), I (3)'],
            ['G (Goal)', '0', 'D (15), H (9), I (8), K (8), L (3)'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jan2022-q1a',
          label: '(a)',
          prompt: 'Apply depth-first search (DFS) in graph search.',
          steps: [
            {
              title: 'Setup & UCLM DFS Graph-Search Rules',
              methodUsed: 'Depth-First Search (Graph-Search)',
              unitRef: 'unit-2',
              explanation:
                'In UCLM Graph-Search: (1) the root starts at depth $0$ with generation number $1$; (2) goal testing and `explored`-set checks happen **upon extraction** from `open`; (3) all successors of an expanded node are generated in alphabetical order and prepended to the front of the LIFO frontier `open` preserving their alphabetical order (so the alphabetically first child is extracted next); (4) an extracted node whose state is already in `explored` is counted as **explored** (closed path), discarded, and **not** expanded.',
            },
            {
              title: 'Step-by-Step Expansion Trace',
              methodUsed: 'LIFO Frontier Execution',
              unitRef: 'unit-2',
              explanation:
                'We trace every extraction from `open`, recording generated nodes (subscripted by generation number), `explored` states, and the updated LIFO frontier:',
              table: {
                caption: 'DFS Graph-Search trace from S to G',
                headers: ['Step', 'Extracted', 'Status', 'Generated Children', 'Open (front → back)', 'Explored'],
                rows: [
                  ['0', '—', 'Init', 'S₁ (d=0, g=0)', '[S₁]', '∅'],
                  ['1', 'S₁', 'Expand', 'A₂(1), B₃(3), D₄(9)', '[A₂, B₃, D₄]', '{S}'],
                  ['2', 'A₂', 'Expand', 'D₅(11), S₆(2)', '[D₅, S₆, B₃, D₄]', '{S, A}'],
                  ['3', 'D₅', 'Expand', 'A₇(21), B₈(14), G₉(26), H₁₀(13), I₁₁(15), S₁₂(20)', '[A₇, B₈, G₉, H₁₀, I₁₁, S₁₂, S₆, B₃, D₄]', '{S, A, D}'],
                  ['4', 'A₇', 'Closed (discard)', '—', '[B₈, G₉, H₁₀, I₁₁, S₁₂, S₆, B₃, D₄]', '{S, A, D}'],
                  ['5', 'B₈', 'Expand', 'D₁₃(17), S₁₄(17)', '[D₁₃, S₁₄, G₉, H₁₀, I₁₁, S₁₂, S₆, B₃, D₄]', '{S, A, D, B}'],
                  ['6', 'D₁₃', 'Closed (discard)', '—', '[S₁₄, G₉, H₁₀, I₁₁, S₁₂, S₆, B₃, D₄]', '{S, A, D, B}'],
                  ['7', 'S₁₄', 'Closed (discard)', '—', '[G₉, H₁₀, I₁₁, S₁₂, S₆, B₃, D₄]', '{S, A, D, B}'],
                  ['8', 'G₉', 'GOAL!', '—', '[H₁₀, I₁₁, S₁₂, S₆, B₃, D₄]', '{S, A, D, B}'],
                ],
              },
              diagram: `Annotated DFS Graph-Search Tree (○ = expanded, ═ = closed duplicate, □ = goal):

(S₁) [g=0]
 ├── (A₂) [g=1]
 │    ├── (D₅) [g=11]
 │    │    ├── A₇ [g=21] ══ (already explored)
 │    │    ├── (B₈) [g=14]
 │    │    │    ├── D₁₃ [g=17] ══ (already explored)
 │    │    │    └── S₁₄ [g=17] ══ (already explored)
 │    │    ├── [G₉] [g=26]  <-- GOAL (d=3, cost=26)
 │    │    ├── H₁₀ [g=13]   (open)
 │    │    ├── I₁₁ [g=15]   (open)
 │    │    └── S₁₂ [g=20]   (open)
 │    └── S₆ [g=2]          (open)
 ├── B₃ [g=3]               (open)
 └── D₄ [g=9]               (open)`,
              result:
                'Solution: S → A → D → G | Depth = 3 | Cost = 1 + 10 + 15 = 26 | Generated = 14 | Explored = 8 | Expanded = 4.',
            },
          ],
          finalAnswer:
            '**Path:** $S \\to A \\to D \\to G$ · **Depth:** $3$ · **Cost:** $26$ · **Generated:** $14$ · **Explored:** $8$ ($S_1, A_2, D_5, A_7, B_8, D_{13}, S_{14}, G_9$) · **Expanded:** $4$ ($S_1, A_2, D_5, B_8$).',
        },
        {
          id: 'jan2022-q1b',
          label: '(b)',
          prompt: 'Apply A* search in graph search, using as heuristic the value indicated for every city/state in the map.',
          steps: [
            {
              title: 'Evaluation Function & Graph-Search Convention',
              methodUsed: 'A* Graph-Search (without node reopening)',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n)',
              explanation:
                'A* maintains `open` as a priority queue ordered by ascending $f(n) = g(n) + h(n)$, breaking ties by the **oldest node** (smallest generation number). Under standard Graph-Search (without reopening closed states), once a state is added to `explored`, any subsequent extraction of that state is discarded even if reached with a lower $g$-value. *(Note: we also highlight the effect of node reopening at the end, since $h$ is non-consistent!)*',
            },
            {
              title: 'Step-by-Step A* Graph-Search Trace',
              methodUsed: 'Priority Queue Execution',
              unitRef: 'unit-3',
              explanation:
                'Track every extraction from `open` in ascending order of $f(n)$ (with oldest-first tie-breaking):',
              table: {
                caption: 'A* Graph-Search trace (standard, without reopening)',
                headers: ['Step', 'Extracted (g, h, f)', 'Status', 'Generated Children (g+h=f)', 'Explored'],
                rows: [
                  ['1', 'S₁ (0, 10, 10)', 'Expand', 'A₂(1+15=16), B₃(3+12=15), D₄(9+0=9)', '{S}'],
                  ['2', 'D₄ (9, 0, 9)', 'Expand', 'A₅(19+15=34), B₆(12+12=24), G₇(24+0=24), H₈(11+8=19), I₉(13+1=14), S₁₀(18+10=28)', '{S, D}'],
                  ['3', 'I₉ (13, 1, 14)', 'Expand', 'D₁₁(17+0=17), G₁₂(21+0=21), L₁₃(16+2=18)', '{S, D, I}'],
                  ['4', 'B₃ (3, 12, 15)', 'Expand', 'D₁₄(6+0=6), S₁₅(6+10=16)', '{S, D, I, B}'],
                  ['5', 'D₁₄ (6, 0, 6)', 'Closed (discard)', '— (D already closed at g=9!)', '{S, D, I, B}'],
                  ['6', 'A₂ (1, 15, 16)', 'Expand', 'D₁₆(11+0=11), S₁₇(2+10=12)', '{S, D, I, B, A}'],
                  ['7', 'D₁₆ (11, 0, 11)', 'Closed (discard)', '—', '{S, D, I, B, A}'],
                  ['8', 'S₁₇ (2, 10, 12)', 'Closed (discard)', '—', '{S, D, I, B, A}'],
                  ['9', 'S₁₅ (6, 10, 16)', 'Closed (discard)', '—', '{S, D, I, B, A}'],
                  ['10', 'D₁₁ (17, 0, 17)', 'Closed (discard)', '—', '{S, D, I, B, A}'],
                  ['11', 'L₁₃ (16, 2, 18)', 'Expand', 'G₁₈(19+0=19), I₁₉(19+1=20)', '{S, D, I, B, A, L}'],
                  ['12', 'H₈ (11, 8, 19)', 'Expand', 'D₂₀(13+0=13), G₂₁(20+0=20), K₂₂(18+7=25)  [tie f=19: H₈ older than G₁₈]', '{S, D, I, B, A, L, H}'],
                  ['13', 'D₂₀ (13, 0, 13)', 'Closed (discard)', '—', '{S, D, I, B, A, L, H}'],
                  ['14', 'G₁₈ (19, 0, 19)', 'GOAL!', '—', '{S, D, I, B, A, L, H}'],
                ],
              },
              diagram: `Annotated A* Graph-Search Tree (without reopening):

(S₁) [0+10=10]
 ├── (A₂) [1+15=16]
 │    ├── D₁₆ [11+0=11] ══
 │    └── S₁₇ [2+10=12] ══
 ├── (B₃) [3+12=15]
 │    ├── D₁₄ [6+0=6]   ══ (cheaper path to D blocked because D₄ already closed!)
 │    └── S₁₅ [6+10=16] ══
 └── (D₄) [9+0=9]
      ├── A₅  [19+15=34] (open)
      ├── B₆  [12+12=24] (open)
      ├── G₇  [24+0=24]  (open)
      ├── (H₈) [11+8=19]
      │    ├── D₂₀ [13+0=13] ══
      │    ├── G₂₁ [20+0=20] (open)
      │    └── K₂₂ [18+7=25] (open)
      ├── (I₉) [13+1=14]
      │    ├── D₁₁ [17+0=17] ══
      │    ├── G₁₂ [21+0=21] (open)
      │    └── (L₁₃) [16+2=18]
      │         ├── [G₁₈] [19+0=19] <-- GOAL (d=4, cost=19)
      │         └── I₁₉   [19+1=20] (open)
      └── S₁₀ [18+10=28] (open)`,
              result:
                'Standard A* Graph-Search returns suboptimal path S → D → I → L → G (cost 19) because h is inconsistent and D₄ was closed before the cheaper path S → B → D (g=6) arrived!',
            },
            {
              title: 'Important Remark: A* Graph-Search WITH Node Reopening (2026/2027 Syllabus)',
              methodUsed: 'A* Graph-Search with Reopening',
              unitRef: 'unit-3',
              explanation:
                'Notice Step 5: `D₁₄` reaches state $D$ with $g(D_{14}) = 6 < g(D_4) = 9$. Under the **2026/2027 Lesson 3 node-reopening rule** (`if s ∉ explored or g(n) < BestCost(s)`), `D₁₄` **reopens** state $D$, subsequently reopening $I$ ($g=10$) and $L$ ($g=13$), and finds the **true optimal path** $S \\to B \\to D \\to I \\to L \\to G$ of **depth 5** and **cost 16** ($3 + 3 + 4 + 3 + 3 = 16$; Generated = 31, Explored = 15, Expanded = 9). In the classic Graph-Search without reopening (the 2021/2022 exam standard), the inconsistency of $h$ specifically demonstrates why admissibility alone does **not** guarantee optimality without reopening.',
            },
          ],
          finalAnswer:
            '**Standard Graph-Search (no reopening):** Path $S \\to D \\to I \\to L \\to G$ · **Depth:** $4$ · **Cost:** $19$ · **Generated:** $22$ · **Explored:** $14$ · **Expanded:** $7$ ($S_1, D_4, I_9, B_3, A_2, L_{13}, H_8$). *(With node reopening: optimal path $S \\to B \\to D \\to I \\to L \\to G$, depth $5$, cost $16$, Gen $= 31$, Expl $= 15$, Exp $= 9$.)*',
        },
        {
          id: 'jan2022-q1c',
          label: '(c)',
          prompt: 'Is the given heuristic admissible? Is it consistent? Give a clear "yes or no" answer to both questions and justify appropriately.',
          steps: [
            {
              title: 'Admissibility Check: h(n) ≤ h*(n) for every city',
              methodUsed: 'Shortest-Path Comparison',
              unitRef: 'unit-3',
              formula: '\\forall n, \\quad h(n) \\le h^*(n)',
              explanation:
                'Compute the exact shortest-path distance $h^*(n)$ from every city to $G$ (working backwards from $G$) and compare it against the given $h(n)$:',
              table: {
                caption: 'Admissibility verification across all 9 states',
                headers: ['City n', 'h(n)', 'Optimal Path to G', 'h*(n)', 'h(n) ≤ h*(n)?'],
                rows: [
                  ['G', '0', 'G', '0', '0 ≤ 0 (Yes)'],
                  ['L', '2', 'L → G', '3', '2 ≤ 3 (Yes)'],
                  ['I', '1', 'I → L → G', '6', '1 ≤ 6 (Yes)'],
                  ['K', '7', 'K → G', '8', '7 ≤ 8 (Yes)'],
                  ['H', '8', 'H → G', '9', '8 ≤ 9 (Yes)'],
                  ['D', '0', 'D → I → L → G', '10', '0 ≤ 10 (Yes)'],
                  ['B', '12', 'B → D → I → L → G', '13', '12 ≤ 13 (Yes)'],
                  ['S', '10', 'S → B → D → I → L → G', '16', '10 ≤ 16 (Yes)'],
                  ['A', '15', 'A → S → B → D → I → L → G', '17', '15 ≤ 17 (Yes)'],
                ],
              },
              result: 'YES — the heuristic is admissible because h(n) ≤ h*(n) holds for every state in the graph (and h(G) = 0).',
            },
            {
              title: 'Consistency (Monotonicity) Check: Triangle Inequality',
              methodUsed: 'Edge-by-Edge Triangle Inequality',
              unitRef: 'unit-3',
              formula: '\\forall (u, v) \\in E, \\quad h(u) \\le c(u, v) + h(v)',
              explanation:
                'Because the graph is undirected, the triangle inequality must hold in **both directions** for every edge. Checking edges incident to $D$ (and $A \\to S$) immediately reveals multiple violations:',
              calculation:
                '• Edge B → D: h(B) = 12  >  c(B, D) + h(D) = 3 + 0 = 3  (VIOLATION!)\n• Edge S → D: h(S) = 10  >  c(S, D) + h(D) = 9 + 0 = 9  (VIOLATION!)\n• Edge A → D: h(A) = 15  >  c(A, D) + h(D) = 10 + 0 = 10  (VIOLATION!)\n• Edge A → S: h(A) = 15  >  c(A, S) + h(S) = 1 + 10 = 11  (VIOLATION!)\n• Edge H → D: h(H) = 8   >  c(H, D) + h(D) = 2 + 0 = 2  (VIOLATION!)',
              result: 'NO — the heuristic is NOT consistent (5 directed transitions violate the triangle inequality).',
            },
          ],
          finalAnswer:
            '**Admissible:** **Yes** — $h(n) \\le h^*(n)$ for every city (e.g., $h(S)=10 \\le 16$, $h(A)=15 \\le 17$, $h(B)=12 \\le 13$, $h(G)=0$). **Consistent:** **No** — the triangle inequality $h(u) \\le c(u,v) + h(v)$ fails on 5 directed transitions (e.g., $B \\to D$: $h(B)=12 > 3 + 0 = 3$; also $S \\to D$, $A \\to D$, $A \\to S$, and $H \\to D$).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 2: Alpha-Beta Pruning
    // =========================================================================
    {
      id: 'jan2022-q2',
      number: 'Q.2',
      title: 'Minimax with Alpha-Beta Pruning',
      points: '1 point',
      topics: ['Minimax', 'Alpha-Beta Pruning', 'Adversarial Search'],
      unitIds: ['unit-4'],
      statement:
        'Apply the Minimax algorithm with $\\alpha$-$\\beta$ pruning to the game tree in Figure 2. Clearly indicate the resulting output (optimal value and action at the root), detail and annotate the process, and state how many nodes were saved from exploration compared to regular Minimax.',
      figures: [
        {
          src: '/figures/exams/jan2022_q2_gametree.png',
          caption: 'Figure 2: Four-level MAX/MIN game tree (20 nodes total, letters A through T).',
        },
      ],
      subQuestions: [
        {
          id: 'jan2022-q2a',
          label: 'Full Solution',
          prompt: 'Execute Alpha-Beta pruning left-to-right, annotate all node values and bounds, and count saved nodes.',
          steps: [
            {
              title: 'Alpha-Beta Pruning Convention',
              methodUsed: 'Alpha-Beta Search (DFS Left-to-Right)',
              unitRef: 'unit-4',
              formula: '\\text{MAX: } \\alpha \\leftarrow \\max(\\alpha, v),\\; \\text{prune if } \\alpha \\ge \\beta \\qquad \\text{MIN: } \\beta \\leftarrow \\min(\\beta, v),\\; \\text{prune if } \\alpha \\ge \\beta',
              explanation:
                'Start at root `A` (MAX) with $(\\alpha, \\beta) = (-\\infty, +\\infty)$ and explore children left-to-right in depth-first order. The full tree contains **20 nodes** (`A` through `T`).',
            },
            {
              title: 'Branch-by-Branch Execution Trace',
              methodUsed: 'Exact Alpha-Beta Trace',
              unitRef: 'unit-4',
              explanation:
                'Trace each of the four top-level subtrees (`B`, `C`, `D`, `E`) under MAX root `A`:',
              table: {
                caption: 'Step-by-step Alpha-Beta trace on Figure 2',
                headers: ['Subtree', 'Node (Type)', 'Incoming (α, β)', 'Child Evaluations & Bound Updates', 'Returned v / Pruning'],
                rows: [
                  ['1 (B)', 'B (MIN)', '(-∞, +∞)', 'F = 1 → β = 1. Call G(-∞, 1).', 'Continues'],
                  ['1 (B)', 'G (MAX)', '(-∞, 1)', 'N = 10 → v = 10, α = 10. Check α ≥ β (10 ≥ 1) → TRUE!', 'Returns 10; PRUNES O'],
                  ['1 (B)', 'B (MIN)', '(-∞, 1)', 'G returns 10 (β stays 1). H = 5 (β stays 1).', 'Returns 1 → A sets α = 1'],
                  ['2 (C)', 'C (MIN)', '(1, +∞)', 'Call I(1, +∞): P = 3 (α=3), Q = 15 (α=15) → I = 15 (β=15). J = 3 → β = 3. Check 1 ≥ 3 (False).', 'Returns 3 → A sets α = 3'],
                  ['3 (D)', 'D (MIN)', '(3, +∞)', 'Call K(3, +∞): R = 6 (α=6), S = 2 (v=6) → K = 6. D sets β = 6. Check 3 ≥ 6 (False).', 'Returns 6 → A sets α = 6'],
                  ['4 (E)', 'E (MIN)', '(6, +∞)', 'L = 24 → β = 24 (6 ≥ 24 False). Call M(6, 24): T = 1 → M = 1. E sets β = 1 (no more children).', 'Returns 1 → A stays 6'],
                  ['Root', 'A (MAX)', '(-∞, +∞)', 'max(B=1, C=3, D=6, E=1) = 6 (achieved by action A → D).', 'Final value = 6'],
                ],
              },
              diagram: `Annotated Alpha-Beta Game Tree (20 nodes total; [X] = pruned):

                         A (MAX) = 6  [α: -∞→1→3→6]  ★ Choose D
           ┌─────────────┼─────────────┬─────────────┐
       B (MIN)=1     C (MIN)=3     D (MIN)=6     E (MIN)=1
       [β: +∞→1]     [α=1,β:15→3]  [α=3,β=6]     [α=6,β:24→1]
      ┌────┼────┐     ┌──────┐         │          ┌──────┐
    F[1] G=10  H[5] I=15   J[3]      K=6        L[24]   M=1
        [β=1]      [α:3→15]         [α:6]              [α=6,β=24]
        ┌──┴──┐     ┌──┴──┐        ┌──┴──┐               │
      N[10] [O]   P[3]  Q[15]    R[6]   S[2]           T[1]
            PRUNED (α=10 ≥ β=1)`,
              result:
                'Only 1 node (O) is pruned! Notice that at E, L=24 > α=6 so M cannot be pruned; and after T=1, M has no remaining siblings to prune.',
            },
          ],
          finalAnswer:
            '**Root Minimax Value:** $6$ · **Optimal Action for MAX:** move from `A` to `D` · **Nodes Saved:** **$1$ node** (`O`), exploring $19$ of the $20$ nodes in the tree (vs. $20$ in regular Minimax).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 3: n-State Deterministic MDP & Value Iteration
    // =========================================================================
    {
      id: 'jan2022-q3',
      number: 'Q.3',
      title: 'Deterministic n-State MDP & Value Iteration',
      points: '2 points',
      topics: ['Markov Decision Processes', 'Value Iteration', 'Bellman Equation', 'Optimal Policy'],
      unitIds: ['unit-5'],
      statement:
        'Consider an $n$-state deterministic MDP with states $q_1, q_2, \\dots, q_n$. State $q_n$ is terminal (final) with reward $+10$ (regardless of $n$). Initial state $q_1$ has reward $0$, and intermediate states $q_2, \\dots, q_{n-1}$ have reward $+1$. In every non-terminal state $q_i$ ($i < n$), two deterministic actions are available: $F$ (Forward, moves to $q_{i+1}$) and $R$ (Reset, moves back to $q_1$).',
      subQuestions: [
        {
          id: 'jan2022-q3a',
          label: '(a)',
          prompt: 'Using n = 5, provide the transition graph representing the MDP and indicate the reward model.',
          steps: [
            {
              title: 'Formal MDP Specification for n = 5',
              methodUsed: 'MDP Formulation',
              unitRef: 'unit-5',
              explanation:
                'Under the UCLM MDP formulation $\\langle S \\cup F, A, T, R, \\gamma \\rangle$:\n- **Non-terminal states:** $S = \\{q_1, q_2, q_3, q_4\\}$.\n- **Terminal state:** $F = \\{q_5\\}$.\n- **Actions:** $A = \\{F, R\\}$ applicable in all $s \\in S$.\n- **Deterministic transitions $T(s, a, s\') = 1$:** $q_i \\xrightarrow{F} q_{i+1}$ and $q_i \\xrightarrow{R} q_1$ for $i \\in \\{1, 2, 3, 4\\}$.\n- **Reward model (state-dependent shorthand $R(s, a) = R(s)$):** $R(q_1) = 0$, $R(q_2) = R(q_3) = R(q_4) = +1$, and terminal reward $R(q_5) = +10$.',
              diagram: `Transition & Reward Graph (n = 5, deterministic: all shown arcs have probability 1):

         R (self-loop)
        ┌───┐
        ▼   │
      (q₁)──┴──F──▶(q₂)────F────▶(q₃)────F────▶(q₄)────F────▶[[q₅]]
      R=0   ▲      R=+1   │      R=+1   │      R=+1   │       R=+10
            │             │             │             │     (Terminal)
            └──────R──────┘             │             │
            └─────────────R─────────────┘             │
            └────────────────────R────────────────────┘`,
              result: 'All 4 non-terminal states have deterministic F (forward) and R (reset to q₁) transitions; q₅ is absorbing/terminal with R(q₅) = +10.',
            },
          ],
          finalAnswer:
            'Deterministic 5-state MDP with $S = \\{q_1, q_2, q_3, q_4\\}$, $F = \\{q_5\\}$, rewards $R(q_1)=0$, $R(q_2)=R(q_3)=R(q_4)=+1$, $R(q_5)=+10$, and deterministic transitions $q_i \\xrightarrow{F} q_{i+1}$ and $q_i \\xrightarrow{R} q_1$.',
        },
        {
          id: 'jan2022-q3b',
          label: '(b)',
          prompt: 'Execute three complete iterations of Value Iteration with n = 5 and γ = 0.5. Obtain the optimal policy from the result.',
          steps: [
            {
              title: 'Initialization & Synchronous Bellman Update Formula',
              methodUsed: 'Value Iteration (UCLM Convention)',
              unitRef: 'unit-5',
              formula: 'U_{k+1}(q_i) = R(q_i) + \\gamma \\max\\big(U_k(q_{i+1}),\\; U_k(q_1)\\big), \\qquad U_k(q_5) = R(q_5) = 10',
              explanation:
                'Following UCLM Unit 5 Slide 28: initialize non-terminal utilities to $U_0(q_i) = 0$ ($i = 1, 2, 3, 4$) and fix the terminal utility to $U_0(q_5) = R(q_5) = 10$ permanently. Updates are **synchronous** (all $U_{k+1}$ values use strictly $U_k$).',
            },
            {
              title: 'Three Complete Iterations (k = 1, 2, 3)',
              methodUsed: 'Synchronous Bellman Sweeps',
              unitRef: 'unit-5',
              explanation: 'Compute $Q_k(q_i, F)$ and $Q_k(q_i, R)$ at each iteration with $\\gamma = 0.5$:',
              calculation:
                'Iteration 1 (from U₀ = [0, 0, 0, 0, 10]):\n  U₁(q₁) = 0 + 0.5 · max(U₀(q₂)=0, U₀(q₁)=0) = 0\n  U₁(q₂) = 1 + 0.5 · max(U₀(q₃)=0, U₀(q₁)=0) = 1\n  U₁(q₃) = 1 + 0.5 · max(U₀(q₄)=0, U₀(q₁)=0) = 1\n  U₁(q₄) = 1 + 0.5 · max(U₀(q₅)=10, U₀(q₁)=0) = 1 + 5 = 6\n\nIteration 2 (from U₁ = [0, 1, 1, 6, 10]):\n  U₂(q₁) = 0 + 0.5 · max(U₁(q₂)=1, U₁(q₁)=0) = 0.5\n  U₂(q₂) = 1 + 0.5 · max(U₁(q₃)=1, U₁(q₁)=0) = 1.5\n  U₂(q₃) = 1 + 0.5 · max(U₁(q₄)=6, U₁(q₁)=0) = 4.0\n  U₂(q₄) = 1 + 0.5 · max(U₁(q₅)=10, U₁(q₁)=0) = 6.0\n\nIteration 3 (from U₂ = [0.5, 1.5, 4.0, 6.0, 10]):\n  U₃(q₁) = 0 + 0.5 · max(U₂(q₂)=1.5, U₂(q₁)=0.5) = 0.75\n  U₃(q₂) = 1 + 0.5 · max(U₂(q₃)=4.0, U₂(q₁)=0.5) = 3.0\n  U₃(q₃) = 1 + 0.5 · max(U₂(q₄)=6.0, U₂(q₁)=0.5) = 4.0\n  U₃(q₄) = 1 + 0.5 · max(U₂(q₅)=10, U₂(q₁)=0.5) = 6.0',
              table: {
                caption: 'Value Iteration utility table (γ = 0.5)',
                headers: ['Iteration k', 'U(q₁)', 'U(q₂)', 'U(q₃)', 'U(q₄)', 'U(q₅) [fixed]'],
                rows: [
                  ['0 (Init)', '0', '0', '0', '0', '10'],
                  ['1', '0', '1', '1', '6', '10'],
                  ['2', '0.5', '1.5', '4', '6', '10'],
                  ['3', '0.75', '3', '4', '6', '10'],
                ],
                highlightLastRow: true,
              },
            },
            {
              title: 'Policy Extraction from U₃',
              methodUsed: 'One-Step Greedy Lookahead',
              unitRef: 'unit-5',
              formula: '\\pi(q_i) = \\arg\\max_{a \\in \\{F, R\\}} \\big[ R(q_i) + \\gamma U_3(s\') \\big]',
              explanation:
                'Since $R(q_i)$ is independent of $a$, comparing $F$ vs. $R$ reduces to comparing $U_3(q_{i+1})$ vs. $U_3(q_1) = 0.75$:',
              calculation:
                '• q₁: F gives 0 + 0.5(3) = 1.50   vs.  R gives 0 + 0.5(0.75) = 0.375  → π(q₁) = F\n• q₂: F gives 1 + 0.5(4) = 3.00   vs.  R gives 1 + 0.5(0.75) = 1.375  → π(q₂) = F\n• q₃: F gives 1 + 0.5(6) = 4.00   vs.  R gives 1 + 0.5(0.75) = 1.375  → π(q₃) = F\n• q₄: F gives 1 + 0.5(10) = 6.00  vs.  R gives 1 + 0.5(0.75) = 1.375  → π(q₄) = F',
              result: 'π*(q₁) = F, π*(q₂) = F, π*(q₃) = F, π*(q₄) = F. (Note: one further iteration converges exactly to U* = [1.5, 3, 4, 6, 10], yielding the same optimal policy.)',
            },
          ],
          finalAnswer:
            'After 3 iterations: **$U_3 = (0.75,\\; 3.0,\\; 4.0,\\; 6.0,\\; 10.0)$**. Resulting optimal policy: **$\\pi^*(q_1) = \\pi^*(q_2) = \\pi^*(q_3) = \\pi^*(q_4) = F$** (always move Forward).',
        },
        {
          id: 'jan2022-q3c',
          label: '(c)',
          prompt: 'In the general case (for any value of n), what is the optimal policy? Does it depend on n?',
          steps: [
            {
              title: 'Exact Closed-Form Proof for General n (with γ = 0.5)',
              methodUsed: 'Exact Bellman Analysis',
              unitRef: 'unit-5',
              formula: 'U^F(q_i) = \\sum_{t=0}^{n-1-i} \\gamma^t + 10\\gamma^{n-i} = \\frac{1}{1-\\gamma} + \\gamma^{n-i}\\left(10 - \\frac{1}{1-\\gamma}\\right) \\quad (2 \\le i \\le n-1)',
              explanation:
                'Consider the "always Forward" policy $\\pi_F(q_i) = F$. For $\\gamma = 0.5$, $\\frac{1}{1-\\gamma} = 2 < 10$, so $10 - \\frac{1}{1-\\gamma} = +8 > 0$. Therefore, for any $n \\ge 2$:\n1. For $2 \\le i \\le n-1$: $U^F(q_i) = 2 + 8(0.5)^{n-i}$, which is **strictly increasing** in $i$ ($2 < U^F(q_2) < U^F(q_3) < \\dots < U^F(q_{n-1}) = 6 < U^F(q_n) = 10$).\n2. For $q_1$: $U^F(q_1) = 0 + 0.5 U^F(q_2) = 1 + 4(0.5)^{n-2} < 2 < U^F(q_2)$.\n3. Hence, in **every** non-terminal state $q_i$, $U^F(q_{i+1}) > U^F(q_1)$, so $U^F$ satisfies the Bellman optimality equation identically and $\\pi^* = \\pi_F$ is optimal for **every** $n \\ge 2$. Intuitively, resetting to $q_1$ earns $0$ on the next step and pushes the $+10$ terminal reward further away; even collecting $+1$ forever can never exceed $\\sum_{t=0}^{\\infty} 0.5^t = 2$, whereas going forward always yields $> 2$ from any $q_i$ ($i \\ge 2$).',
              result: 'With γ = 0.5, the optimal policy is ALWAYS F in every non-terminal state, completely INDEPENDENT of n.',
            },
            {
              title: 'Bonus General-γ Insight (When Could R Ever Beat F?)',
              methodUsed: 'Discount-Factor Threshold Check',
              unitRef: 'unit-5',
              explanation:
                'If $\\gamma$ is allowed to vary freely in $(0, 1)$, the coefficient $\\left(10 - \\frac{1}{1-\\gamma}\\right)$ stays non-negative for all $\\gamma \\le 0.9$, so **always $F$** remains optimal for all $n$ whenever $\\gamma \\le 0.9$. Only if $\\gamma > 0.9$ (so $\\frac{1}{1-\\gamma} > 10$) does an infinite loop of $+1$ rewards become worth more than terminating at $+10$, in which case for sufficiently large $n$ the agent prefers $F$ on $q_1, \\dots, q_{n-2}$ and $R$ at $q_{n-1}$ to avoid terminating!',
            },
          ],
          finalAnswer:
            'For $\\gamma = 0.5$ (and indeed any $\\gamma \\le 0.9$), the optimal policy is **always choose $F$ (Forward) in every non-terminal state $q_1, \\dots, q_{n-1}$**, and it is **independent of $n$** (it never depends on $n$). *(Only if $\\gamma > 0.9$ could resetting at $q_{n-1}$ become optimal for large $n$.)*',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 4: Middle Earth Decision Tree & Laplace Pruning
    // =========================================================================
    {
      id: 'jan2022-q4',
      number: 'Q.4',
      title: 'Decision Tree Learning & Laplace Pruning (Middle Earth)',
      points: '2 points',
      topics: ['Decision Trees', 'Classification Error', 'Laplace Error Pruning'],
      unitIds: ['unit-10'],
      statement:
        'Using Table 1 (10 Middle Earth characters; `Name` is **not** a predictive attribute), build a decision tree for target `Is FRIEND?` $\\in \\{\\text{Yes}, \\text{No}\\}$ using attributes `Species` (**S**), `Has Magic` (**M**), `Part of a Fellowship` (**P**), and `Has/Had a Ring of Power` (**R**). Use leaf notation `(y, n)` for `(#Yes, #No)`. Break attribute ties alphabetically (**M, P, R, S**) and leaf-class ties in favour of **Yes**. Then apply post-pruning.',
      dataTables: [
        {
          caption: 'Table 1: Frodo’s Middle Earth training dataset (N = 10; 6 Yes, 4 No)',
          headers: ['Name (ignored)', 'Species (S)', 'Has Magic (M)', 'Fellowship (P)', 'Ring (R)', 'Is FRIEND?'],
          rows: [
            ['Sarumon', 'Wizard', 'Yes', 'No', 'No', 'No'],
            ['Sauron', 'Wizard', 'Yes', 'No', 'Yes', 'No'],
            ['Gollum', 'Hobbit', 'No', 'No', 'Yes', 'No'],
            ['Witch-king of Angmar', 'Man', 'Yes', 'No', 'Yes', 'No'],
            ['Gandalf', 'Wizard', 'Yes', 'Yes', 'No', 'Yes'],
            ['Legolas', 'Elf', 'Yes', 'Yes', 'No', 'Yes'],
            ['Tree-Beard', 'Ent', 'No', 'No', 'No', 'Yes'],
            ['Sam', 'Hobbit', 'No', 'Yes', 'No', 'Yes'],
            ['Elrond', 'Elf', 'Yes', 'No', 'Yes', 'Yes'],
            ['Aragorn', 'Man', 'No', 'Yes', 'No', 'Yes'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jan2022-q4a',
          label: '(a)',
          prompt: 'Construct the decision tree using the recursive algorithm seen in class (Classification Error).',
          steps: [
            {
              title: 'Root Node Evaluation (N = 10: 6 Yes, 4 No)',
              methodUsed: 'Classification Error Split Criterion',
              unitRef: 'unit-10',
              formula: '\\text{Error}(T, A) = \\frac{\\sum_{v \\in \\text{Val}(A)} \\big(|T_v| - \\max_c |T_{v,c}|\\big)}{|T|}',
              explanation:
                'Evaluate each of the 4 candidate attributes `{M, P, R, S}` on all 10 instances:',
              table: {
                caption: 'Root split classification error comparison (N = 10)',
                headers: ['Attribute', 'Branches: (y, n) → Majority (Errors)', 'Total Errors', 'Error Rate'],
                rows: [
                  ['M (Has Magic)', 'Yes: (3, 3) → Yes (3 err);  No: (3, 1) → Yes (1 err)', '4 / 10', '40.0%'],
                  ['P (Fellowship) ★', 'Yes: (4, 0) → Yes (0 err);  No: (2, 4) → No (2 err)', '2 / 10', '20.0%'],
                  ['R (Ring)', 'Yes: (1, 3) → No (1 err);  No: (5, 1) → Yes (1 err)', '2 / 10', '20.0%'],
                  ['S (Species)', 'Elf: (2,0)→Yes (0); Ent: (1,0)→Yes (0); Hobbit: (1,1)→Yes (1); Man: (1,1)→Yes (1); Wizard: (1,2)→No (1)', '3 / 10', '30.0%'],
                ],
              },
              result:
                'Tie at 2/10 between P and R → alphabetical tie-break (M, P, R, S) selects P (Part of a Fellowship). Branch P = Yes is pure: leaf Yes (4, 0).',
            },
            {
              title: 'Recursive Split on Branch P = No (N = 6: 2 Yes, 4 No)',
              methodUsed: 'Classification Error on Subset T_{P=No}',
              unitRef: 'unit-10',
              explanation:
                'The 6 instances with `P = No` are: Sarumon (`Wizard, M=Yes, R=No → No`), Sauron (`Wizard, M=Yes, R=Yes → No`), Gollum (`Hobbit, M=No, R=Yes → No`), Witch-king (`Man, M=Yes, R=Yes → No`), Tree-Beard (`Ent, M=No, R=No → Yes`), and Elrond (`Elf, M=Yes, R=Yes → Yes`). Evaluate remaining attributes `{M, R, S}`:',
              table: {
                caption: 'Split evaluation for P = No subset (N = 6)',
                headers: ['Attribute', 'Branches: (y, n) → Majority (Errors)', 'Total Errors', 'Error Rate'],
                rows: [
                  ['M (Has Magic)', 'Yes: (1, 3) → No (1 err);  No: (1, 1) → Yes (1 err)', '2 / 6', '33.3%'],
                  ['R (Ring)', 'Yes: (1, 3) → No (1 err);  No: (1, 1) → Yes (1 err)', '2 / 6', '33.3%'],
                  ['S (Species) ★', 'Elf: (1,0)→Yes (0); Ent: (1,0)→Yes (0); Hobbit: (0,1)→No (0); Man: (0,1)→No (0); Wizard: (0,2)→No (0)', '0 / 6', '0.0%'],
                ],
              },
              diagram: `Learned Decision Tree (0% training error, 6 leaves):

            [Part of a Fellowship (P)]
               /                  \\
            Yes                    No
            /                        \\
       Yes (4, 0)                [Species (S)]
                        ┌─────┬─────┼──────┬───────┐
                       Elf   Ent  Hobbit  Man   Wizard
                        │     │     │      │       │
                     Yes    Yes    No     No      No
                    (1,0)  (1,0)  (0,1)  (0,1)   (0,2)`,
              result:
                'S (Species) achieves 0 errors and produces 5 pure leaves, terminating recursion.',
            },
          ],
          finalAnswer:
            'Root splits on **`P` (Part of a Fellowship)**: `P = Yes` $\\to$ leaf **`Yes (4, 0)`**; `P = No` splits on **`S` (Species)** into 5 pure leaves: `Elf` $\\to$ `Yes (1, 0)`, `Ent` $\\to$ `Yes (1, 0)`, `Hobbit` $\\to$ `No (0, 1)`, `Man` $\\to$ `No (0, 1)`, `Wizard` $\\to$ `No (0, 2)`.',
        },
        {
          id: 'jan2022-q4b',
          label: '(b)',
          prompt: 'Apply the post-pruning process (Laplace Error Sub-Tree Replacement) to the constructed tree.',
          steps: [
            {
              title: 'Laplace Error Formula & Bottom-Up Rule',
              methodUsed: 'Laplace Sub-Tree Replacement Pruning',
              unitRef: 'unit-10',
              formula: 'E_{\\text{leaf}}(\\text{Node}) = \\frac{N - n + k - 1}{N + k}, \\qquad E_{\\text{sub-tree}}(u) = \\sum_{j} \\frac{N_j}{N_u} E(j)',
              explanation:
                'With $k = 2$ classes (`Yes`, `No`), prune an internal node $u$ into a single majority-class leaf **iff** $E_{\\text{leaf}}(u) \\le E_{\\text{sub-tree}}(u)$. Proceed bottom-up, starting from the deepest internal node `Species (S)` under `P = No`.',
            },
            {
              title: 'Step 1 — Evaluate Deepest Sub-Tree: Species (S) under P = No',
              methodUsed: 'Bottom-Up Laplace Check (Node S)',
              unitRef: 'unit-10',
              explanation:
                'Sub-tree `S` receives $N = 6$ instances (`2 Yes, 4 No`, majority `No` with $n = 4$). Compute each leaf’s Laplace error and the weighted sub-tree error:',
              calculation:
                'Leaf errors (k = 2):\n  • Elf    (1, 0): N=1, n=1  ⇒ E = (1 - 1 + 1)/(1 + 2) = 1/3 ≈ 0.3333\n  • Ent    (1, 0): N=1, n=1  ⇒ E = 1/3 ≈ 0.3333\n  • Hobbit (0, 1): N=1, n=1  ⇒ E = 1/3 ≈ 0.3333\n  • Man    (0, 1): N=1, n=1  ⇒ E = 1/3 ≈ 0.3333\n  • Wizard (0, 2): N=2, n=2  ⇒ E = (2 - 2 + 1)/(2 + 2) = 1/4 = 0.2500\n\nBacked-up sub-tree error:\n  E_sub-tree(S) = (1/6)(1/3) + (1/6)(1/3) + (1/6)(1/3) + (1/6)(1/3) + (2/6)(1/4)\n                = 4/18 + 2/24 = 2/9 + 1/12 = 11/36 ≈ 0.3056\n\nCollapsed leaf error for No (2, 4) [N=6, n=4]:\n  E_leaf(S) = (6 - 4 + 2 - 1) / (6 + 2) = 3/8 = 0.3750\n\nDecision: E_leaf(S) = 0.3750 > E_sub-tree(S) = 0.3056  ⇒ DO NOT PRUNE S!',
              result: 'Keep sub-tree S (its retained error passed upward is E(S) = 11/36 ≈ 0.3056).',
            },
            {
              title: 'Step 2 — Evaluate Root Sub-Tree: Part of a Fellowship (P)',
              methodUsed: 'Bottom-Up Laplace Check (Root P)',
              unitRef: 'unit-10',
              explanation:
                'Root `P` receives $N = 10$ instances (`6 Yes, 4 No`, majority `Yes` with $n = 6$). Its children are leaf `P = Yes` (`Yes (4, 0)`) and kept sub-tree `P = No` (`S`, with $E(S) = 11/36$):',
              calculation:
                'Child errors:\n  • P = Yes (4, 0): N=4, n=4 ⇒ E = (4 - 4 + 1)/(4 + 2) = 1/6 ≈ 0.1667\n  • P = No  (sub-tree S): N=6 ⇒ E(S) = 11/36 ≈ 0.3056\n\nBacked-up sub-tree error:\n  E_sub-tree(P) = (4/10)(1/6) + (6/10)(11/36) = 4/60 + 11/60 = 15/60 = 0.2500\n\nCollapsed leaf error for Yes (6, 4) [N=10, n=6]:\n  E_leaf(P) = (10 - 6 + 2 - 1) / (10 + 2) = 5/12 ≈ 0.4167\n\nDecision: E_leaf(P) = 0.4167 > E_sub-tree(P) = 0.2500  ⇒ DO NOT PRUNE P!',
              result: 'Keep root P. No sub-tree is pruned; the tree remains identical to part (a).',
            },
          ],
          finalAnswer:
            '**No nodes are pruned.** Both `Species (S)` ($E_{\\text{leaf}} = 0.3750 > E_{\\text{sub-tree}} = 0.3056$) and root `Part of a Fellowship (P)` ($E_{\\text{leaf}} = 0.4167 > E_{\\text{sub-tree}} = 0.2500$) are kept, so the final tree is unchanged.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 5: 7 True/False + 3 Calculated Short Questions
    // =========================================================================
    {
      id: 'jan2022-q5',
      number: 'Q.5',
      title: 'True/False Conceptual Questions & Short Calculations',
      points: '3 points',
      topics: ['Alpha-Beta', 'Heuristics', 'Hill Climbing', 'OneR', 'Q-Learning', 'Genetic Algorithms'],
      unitIds: ['unit-3', 'unit-4', 'unit-5', 'unit-7', 'unit-8', 'unit-10'],
      statement:
        'Parts (a)–(g) are True/False questions ($+0.3$ right, $-0.3$ wrong, $0$ blank). Parts (h)–(j) are short calculation questions ($+0.3$ right, $0$ wrong/blank).',
      subQuestions: [
        {
          id: 'jan2022-q5a',
          label: '(a)',
          prompt: 'True / False: Alpha-beta pruning guarantees that half of the nodes in the tree will always be unexplored, compared with the original minimax algorithm.',
          steps: [
            {
              title: 'Verify Complexity & Worst-Case Pruning',
              methodUsed: 'Alpha-Beta Analysis',
              unitRef: 'unit-4',
              explanation:
                'Pruning depends critically on **move ordering**. In the worst-case ordering, $\\alpha$-$\\beta$ prunes **zero** nodes and has the same $O(b^m)$ complexity as standard Minimax. Even under *perfect* move ordering, the best-case complexity is $O(b^{m/2})$ (halving the exponent / depth effective branching factor to $\\sqrt{b}$), not a blanket guarantee of always skipping half the nodes.',
            },
          ],
          finalAnswer: '**FALSE.**',
        },
        {
          id: 'jan2022-q5b',
          label: '(b)',
          prompt: 'True / False: When considering informed search, we can guarantee that a consistent heuristic will always be admissible.',
          steps: [
            {
              title: 'Consistency Implies Admissibility',
              methodUsed: 'Heuristic Theory (Unit 3)',
              unitRef: 'unit-3',
              formula: 'h(n) \\le c(n, a, n\') + h(n\') \\;\\land\\; h(G) = 0 \\;\\implies\\; h(n) \\le h^*(n)',
              explanation:
                'By induction along any optimal path $n = n_0 \\to n_1 \\to \\dots \\to n_k = G$ with $h(G) = 0$ (mandatory for any valid heuristic in this course), repeated application of the triangle inequality yields $h(n) \\le \\sum_{i=0}^{k-1} c(n_i, n_{i+1}) + h(G) = h^*(n)$. Every consistent heuristic is admissible (though the converse is false).',
            },
          ],
          finalAnswer: '**TRUE.**',
        },
        {
          id: 'jan2022-q5c',
          label: '(c)',
          prompt: 'True / False: When executing one algorithm for Local Search of kind Hill Climbing, it could evaluate distinct configurations corresponding to local optima.',
          steps: [
            {
              title: 'Evaluating Multiple Local Optima During Hill Climbing',
              methodUsed: 'Local Search Neighbourhood Semantics',
              unitRef: 'unit-7',
              explanation:
                'Yes! Even in plain steepest-ascent Hill Climbing, the current non-optimal state $x$ may have two neighbours $y_1, y_2 \\in N(x)$ that are **both** local optima (e.g., $y_1$ is a local maximum with $f(y_1) = 5$ and $y_2$ is a higher local/global maximum with $f(y_2) = 10$); when generating and evaluating $N(x)$, the algorithm evaluates both $y_1$ and $y_2$. Moreover, Hill Climbing variants such as Random-Restart HC (RLS), Iterated Local Search (ILS), and Stochastic HC explicitly visit and evaluate multiple distinct local optima.',
            },
          ],
          finalAnswer: '**TRUE.**',
        },
        {
          id: 'jan2022-q5d',
          label: '(d)',
          prompt: 'True / False: If h₁ and h₂ are both admissible heuristics for a search problem, then h₃ = max(h₁, h₂) must also be admissible.',
          steps: [
            {
              title: 'Pointwise Maximum of Admissible Heuristics',
              methodUsed: 'Heuristic Dominance',
              unitRef: 'unit-3',
              formula: 'h_1(n) \\le h^*(n) \\;\\land\\; h_2(n) \\le h^*(n) \\;\\implies\\; \\max\\big(h_1(n), h_2(n)\\big) \\le h^*(n)',
              explanation:
                'For every state $n$, both $h_1(n)$ and $h_2(n)$ are bounded above by $h^*(n)$, so their maximum is also $\\le h^*(n)$. Therefore $h_3$ is always admissible (and dominates both $h_1$ and $h_2$).',
            },
          ],
          finalAnswer: '**TRUE.**',
        },
        {
          id: 'jan2022-q5e',
          label: '(e)',
          prompt: 'True / False: Given a training dataset defined on n binary predictive variables, the OneR algorithm obtains a classifier formed by exactly 2 rules.',
          steps: [
            {
              title: 'OneR Structure on Binary Attributes',
              methodUsed: 'OneR Classifier',
              unitRef: 'unit-10',
              explanation:
                'OneR selects a **single** predictive attribute $A_{\\text{best}}$ and generates **one IF-THEN rule per possible value** of $A_{\\text{best}}$. Because every attribute is binary (exactly 2 values, e.g. True/False or 0/1), the resulting OneR model always consists of exactly **2 rules**.',
            },
          ],
          finalAnswer: '**TRUE.**',
        },
        {
          id: 'jan2022-q5f',
          label: '(f)',
          prompt: 'True / False: In Q-learning without exploration, Q-values always evolve monotonically increasing because at each step we choose the action with the highest Q-value.',
          steps: [
            {
              title: 'Counterexamples to Monotonicity of Q-Values',
              methodUsed: 'Q-Learning TD Update',
              unitRef: 'unit-5',
              formula: '\\hat{Q}(s, a) \\leftarrow \\hat{Q}(s, a) + \\alpha \\big[ y - \\hat{Q}(s, a) \\big]',
              explanation:
                'Whenever the TD target $y = r + \\gamma \\max_{a\'} \\hat{Q}(s\', a\')$ (or $r + \\gamma R(s\')$ for terminal $s\'$) is **less** than the current estimate $\\hat{Q}(s, a)$, the TD error is negative and $\\hat{Q}(s, a)$ **decreases**. This happens immediately whenever rewards are negative (e.g., step cost $r = -1$ or negative terminal reward $R(s\') = -5$, starting from $\\hat{Q} = 0$), or when initial Q-values overestimate the true return, or in stochastic transitions landing in worse states.',
            },
          ],
          finalAnswer: '**FALSE.**',
        },
        {
          id: 'jan2022-q5g',
          label: '(g)',
          prompt: 'True / False: In a maximization GA with fitness-proportionate selection, if f(c₁) > f(c₂), then c₁ will always have more copies than c₂ after applying selection.',
          steps: [
            {
              title: 'Stochastic Nature of Roulette-Wheel Selection',
              methodUsed: 'Fitness-Proportionate Selection',
              unitRef: 'unit-8',
              explanation:
                'Fitness-proportionate (roulette wheel) selection is **probabilistic**: $f(c_1) > f(c_2)$ guarantees a higher selection probability $p_{\\text{sel}}(c_1) > p_{\\text{sel}}(c_2)$ and thus a higher *expected* number of copies, **not** that $c_1$ will *always* receive more copies in a single stochastic draw (by chance, $c_2$ could be sampled more times than $c_1$).',
            },
          ],
          finalAnswer: '**FALSE.**',
        },
        {
          id: 'jan2022-q5h',
          label: '(h)',
          prompt: 'Perform two-point crossover on permutation chromosomes parent₁ = (1 | 4 3 2 | 5) and parent₂ = (2 | 3 4 1 | 5), explaining the steps.',
          steps: [
            {
              title: 'Apply UCLM Two-Point Center Crossover (2PCX)',
              methodUsed: '2PCX Permutation Crossover',
              unitRef: 'unit-8',
              explanation:
                'Standard binary two-point crossover would produce invalid permutations `(1, 3, 4, 1, 5)` (duplicate 1, missing 2) and `(2, 4, 3, 2, 5)` (duplicate 2, missing 1). Using the course’s **Two-Point Center Crossover (2PCX)** (Unit 8, Slide 39):\n1. Copy the **outside** segments (`pos 1` and `pos 5`) directly from each main parent:\n   - `child₁ = (1 | _ _ _ | 5)` (remaining values to place: `{4, 3, 2}`)\n   - `child₂ = (2 | _ _ _ | 5)` (remaining values to place: `{3, 4, 1}`)\n2. Fill the **center** of `child₁` with `{4, 3, 2}` in the relative order in which they appear in `parent₂ = (2, 3, 4, 1, 5)`: scanning `parent₂` yields **`2, 3, 4`** $\\implies$ `child₁ = (1, 2, 3, 4, 5)`.\n3. Fill the **center** of `child₂` with `{3, 4, 1}` in the relative order in which they appear in `parent₁ = (1, 4, 3, 2, 5)`: scanning `parent₁` yields **`1, 4, 3`** $\\implies$ `child₂ = (2, 1, 4, 3, 5)`.',
              result: 'child₁ = (1, 2, 3, 4, 5) and child₂ = (2, 1, 4, 3, 5) — both are valid permutations preserving outer positions and relative order.',
            },
          ],
          finalAnswer:
            '**`child₁ = (1, 2, 3, 4, 5)`** and **`child₂ = (2, 1, 4, 3, 5)`** (via 2PCX: keep outer segments from each parent and reorder the middle elements according to the other parent).',
        },
        {
          id: 'jan2022-q5i',
          label: '(i)',
          prompt: 'Configurations are bit strings of length 7. How many neighbours are generated at every iteration of Hill Climbing using the standard Hamming-distance-1 operator? Justify briefly.',
          steps: [
            {
              title: '1-Bit-Flip Neighbourhood Cardinality',
              methodUsed: 'Binary Neighbourhood Size',
              unitRef: 'unit-7',
              formula: '|N(x)| = \\binom{n}{1} = n = 7',
              explanation:
                'Two binary strings of length $n = 7$ have Hamming distance $1$ if and only if they differ in **exactly one** bit position. Since there are $7$ bit positions and flipping each one individually produces a distinct neighbour, every configuration has exactly **$7$ neighbours**, and steepest-ascent Hill Climbing generates all $7$ neighbours at each iteration.',
            },
          ],
          finalAnswer: '**$7$ neighbours** per iteration (one for flipping each of the $7$ bit positions independently).',
        },
        {
          id: 'jan2022-q5j',
          label: '(j)',
          prompt: 'In a maximization GA with N = 10 and ∑ f(I_k) = 100, two individuals have f(I_i) = 7 and f(I_j) = 21. Compute their selection probabilities under fitness-proportionate selection.',
          steps: [
            {
              title: 'Apply Fitness-Proportionate Selection Formula',
              methodUsed: 'Roulette-Wheel Selection Probability',
              unitRef: 'unit-8',
              formula: 'p_{\\text{sel}}(I_k) = \\frac{f(I_k)}{\\sum_{m=1}^{N} f(I_m)}',
              explanation: 'Substitute the given individual fitnesses and total population fitness $\\sum f = 100$:',
              calculation:
                'p_sel(I_i) = 7 / 100 = 0.07  (7%)\np_sel(I_j) = 21 / 100 = 0.21 (21%)',
            },
          ],
          finalAnswer: '**$p_{\\text{sel}}(I_i) = \\frac{7}{100} = 0.07$ ($7\\%$)** and **$p_{\\text{sel}}(I_j) = \\frac{21}{100} = 0.21$ ($21\\%$)**.',
        },
      ],
    },
  ],
};

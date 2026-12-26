import { ProblemCollection } from '../../types';

export const EXAM_JAN_2021: ProblemCollection = {
  id: 'exam-jan-2021',
  kind: 'exam',
  title: 'January 2021 — Official Exam',
  subtitle: 'Intelligent Systems (2020/2021) · 14 January 2021',
  year: '2021',
  sourceFile: 'january2021.pdf',
  description:
    'Full official UCLM exam covering Directed Graph Search (BFS, UCS, DFS, A*, and heuristic redesign), Alpha-Beta Pruning & Provably Optimal Action Reordering, Frog & Fly Q-Learning with parity-dependent actions, Capacitated TSP metaheuristic formulation, and Decision Tree Learning, Laplace Pruning & Training-Error Ordering.',
  problems: [
    // =========================================================================
    // PROBLEM 1: Directed Graph Search (BFS, UCS, DFS, A*, Heuristic Redesign)
    // =========================================================================
    {
      id: 'jan2021-q1',
      number: 'Q.1',
      title: 'Directed Graph Search: BFS, UCS, DFS, A* & Heuristic Analysis',
      points: '3 points',
      topics: ['BFS', 'Uniform-Cost Search', 'DFS', 'A* Search', 'Admissibility', 'Consistency'],
      unitIds: ['unit-2', 'unit-3'],
      statement:
        'Given the **directed** weighted graph below from Initial state $S$ to Goal state $G$ (blue numbers next to each node are heuristic values $h(n)$), generate successors in **alphabetical order** and break ties in `open` by choosing the **oldest node**. Report path, depth, cost, and generated/explored/expanded counts with annotated search trees.',
      figures: [
        {
          src: '/figures/exams/jan2021_q1_graph.png',
          caption: 'Directed weighted graph from S to G with heuristic values h(n) shown in blue.',
        },
      ],
      dataTables: [
        {
          caption: 'Directed adjacency list (alphabetical order) and heuristics',
          headers: ['State', 'h(n)', 'Outgoing Directed Edges (cost)', 'Exact h*(n)'],
          rows: [
            ['S (Initial)', '4', 'A (1), G (12)', '4 (S→A→C→G)'],
            ['A', '2', 'B (3), C (1)', '3 (A→C→G)'],
            ['B', '6', 'D (3)', '6 (B→D→G)'],
            ['C', '1', 'D (1), G (2)', '2 (C→G)'],
            ['D', '3', 'G (3)', '3 (D→G)'],
            ['G (Goal)', '0', '—', '0'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jan2021-q1a',
          label: '(a)',
          prompt: 'Apply breadth-first search (BFS) in graph search.',
          steps: [
            {
              title: 'FIFO Queue Trace (Goal Test at Extraction)',
              methodUsed: 'BFS Graph-Search',
              unitRef: 'unit-2',
              explanation:
                'Remember the UCLM convention: **goal testing occurs upon extraction**, not at generation. Even though `G₃` is generated when expanding `S₁`, `A₂` sits ahead of `G₃` in the FIFO queue and is expanded first:',
              table: {
                caption: 'BFS Graph-Search trace',
                headers: ['Step', 'Extracted', 'Status', 'Generated Children', 'Open (FIFO)', 'Explored'],
                rows: [
                  ['1', 'S₁ (d=0, g=0)', 'Expand', 'A₂(1), G₃(12)', '[A₂, G₃]', '{S}'],
                  ['2', 'A₂ (d=1, g=1)', 'Expand', 'B₄(4), C₅(2)', '[G₃, B₄, C₅]', '{S, A}'],
                  ['3', 'G₃ (d=1, g=12)', 'GOAL!', '—', '[B₄, C₅]', '{S, A}'],
                ],
              },
              diagram: `Annotated BFS Graph-Search Tree:

(S₁) [d=0, g=0]
 ├── (A₂) [d=1, g=1]
 │    ├── B₄ [d=2, g=4] (open)
 │    └── C₅ [d=2, g=2] (open)
 └── [G₃] [d=1, g=12]  <-- GOAL (shallowest, but suboptimal cost!)`,
              result: 'BFS finds the shallowest goal S → G (depth 1, cost 12) — confirming BFS is NOT optimal with non-uniform costs.',
            },
          ],
          finalAnswer:
            '**Path:** $S \\to G$ · **Depth:** $1$ · **Cost:** $12$ · **Generated:** $5$ · **Explored:** $3$ ($S_1, A_2, G_3$) · **Expanded:** $2$ ($S_1, A_2$).',
        },
        {
          id: 'jan2021-q1b',
          label: '(b)',
          prompt: 'Apply uniform-cost search (UCS) in graph search.',
          steps: [
            {
              title: 'Priority Queue Trace Ordered by Path Cost g(n)',
              methodUsed: 'UCS Graph-Search',
              unitRef: 'unit-2',
              explanation:
                'Extract the node with minimum $g(n)$, breaking ties by **oldest node**. Watch Step 5 carefully: both `B₄` ($g=4$) and `G₇` ($g=4$) tie at cost $4$, and `B₄` is **older** ($4 < 7$), so `B₄` is expanded before `G₇` is extracted!',
              table: {
                caption: 'UCS Graph-Search trace',
                headers: ['Step', 'Extracted (g)', 'Status', 'Generated Children (g)', 'Open (sorted by g, id)', 'Explored'],
                rows: [
                  ['1', 'S₁ (0)', 'Expand', 'A₂(1), G₃(12)', '[A₂(1), G₃(12)]', '{S}'],
                  ['2', 'A₂ (1)', 'Expand', 'B₄(4), C₅(2)', '[C₅(2), B₄(4), G₃(12)]', '{S, A}'],
                  ['3', 'C₅ (2)', 'Expand', 'D₆(3), G₇(4)', '[D₆(3), B₄(4), G₇(4), G₃(12)]', '{S, A, C}'],
                  ['4', 'D₆ (3)', 'Expand', 'G₈(6)', '[B₄(4), G₇(4), G₈(6), G₃(12)]', '{S, A, C, D}'],
                  ['5', 'B₄ (4)', 'Expand', 'D₉(7)  [tie g=4: B₄ older than G₇!]', '[G₇(4), G₈(6), D₉(7), G₃(12)]', '{S, A, C, D, B}'],
                  ['6', 'G₇ (4)', 'GOAL!', '—', '[G₈(6), D₉(7), G₃(12)]', '{S, A, C, D, B}'],
                ],
              },
              diagram: `Annotated UCS Graph-Search Tree:

(S₁) [g=0]
 ├── (A₂) [g=1]
 │    ├── (B₄) [g=4]
 │    │    └── D₉ [g=7] (open)
 │    └── (C₅) [g=2]
 │         ├── (D₆) [g=3]
 │         │    └── G₈ [g=6] (open)
 │         └── [G₇] [g=4] <-- GOAL (optimal! d=3, cost=4)
 └── G₃ [g=12] (open)`,
              result: 'Optimal path S → A → C → G (depth 3, cost 4), Gen=9, Expl=6, Exp=5.',
            },
          ],
          finalAnswer:
            '**Path:** $S \\to A \\to C \\to G$ · **Depth:** $3$ · **Cost:** $4$ · **Generated:** $9$ · **Explored:** $6$ ($S_1, A_2, C_5, D_6, B_4, G_7$) · **Expanded:** $5$ ($S_1, A_2, C_5, D_6, B_4$).',
        },
        {
          id: 'jan2021-q1c',
          label: '(c)',
          prompt: 'Apply depth-first search (DFS) in tree search.',
          steps: [
            {
              title: 'LIFO Stack Trace (DAG Has No Cycles)',
              methodUsed: 'DFS Tree-Search',
              unitRef: 'unit-2',
              explanation:
                'Because the directed graph is acyclic (a DAG), DFS Tree-Search terminates cleanly without looping, following the alphabetically first branch at every step:',
              table: {
                caption: 'DFS Tree-Search trace',
                headers: ['Step', 'Extracted (d, g)', 'Status', 'Generated Children', 'Open (LIFO front → back)'],
                rows: [
                  ['1', 'S₁ (0, 0)', 'Expand', 'A₂(1), G₃(12)', '[A₂, G₃]'],
                  ['2', 'A₂ (1, 1)', 'Expand', 'B₄(4), C₅(2)', '[B₄, C₅, G₃]'],
                  ['3', 'B₄ (2, 4)', 'Expand', 'D₆(7)', '[D₆, C₅, G₃]'],
                  ['4', 'D₆ (3, 7)', 'Expand', 'G₇(10)', '[G₇, C₅, G₃]'],
                  ['5', 'G₇ (4, 10)', 'GOAL!', '—', '[C₅, G₃]'],
                ],
              },
              diagram: `Annotated DFS Tree-Search Tree:

(S₁) [g=0]
 ├── (A₂) [g=1]
 │    ├── (B₄) [g=4]
 │    │    └── (D₆) [g=7]
 │    │         └── [G₇] [g=10] <-- GOAL (d=4, cost=10)
 │    └── C₅ [g=2] (open)
 └── G₃ [g=12] (open)`,
            },
          ],
          finalAnswer:
            '**Path:** $S \\to A \\to B \\to D \\to G$ · **Depth:** $4$ · **Cost:** $10$ · **Generated:** $7$ · **Explored:** $5$ ($S_1, A_2, B_4, D_6, G_7$) · **Expanded:** $4$ ($S_1, A_2, B_4, D_6$).',
        },
        {
          id: 'jan2021-q1d',
          label: '(d)',
          prompt: 'Apply A* in tree search using the given heuristic values.',
          steps: [
            {
              title: 'Priority Queue Trace Ordered by f(n) = g(n) + h(n)',
              methodUsed: 'A* Tree-Search',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n)',
              explanation:
                'Because $h$ is admissible (verified in part (e)), A* **Tree-Search** is guaranteed to find the optimal solution even though $h$ is not consistent! Notice how $f$ drops from $f(S_1)=4$ down to $f(A_2)=3$ (a direct symptom of inconsistency on $S \\to A$):',
              table: {
                caption: 'A* Tree-Search trace',
                headers: ['Step', 'Extracted (g+h=f)', 'Status', 'Generated Children (g+h=f)', 'Open (sorted by f, id)'],
                rows: [
                  ['1', 'S₁ (0+4=4)', 'Expand', 'A₂(1+2=3), G₃(12+0=12)', '[A₂(3), G₃(12)]'],
                  ['2', 'A₂ (1+2=3)', 'Expand', 'B₄(4+6=10), C₅(2+1=3)', '[C₅(3), B₄(10), G₃(12)]'],
                  ['3', 'C₅ (2+1=3)', 'Expand', 'D₆(3+3=6), G₇(4+0=4)', '[G₇(4), D₆(6), B₄(10), G₃(12)]'],
                  ['4', 'G₇ (4+0=4)', 'GOAL!', '—', '[D₆(6), B₄(10), G₃(12)]'],
                ],
              },
              diagram: `Annotated A* Tree-Search Tree:

(S₁) [0+4=4]
 ├── (A₂) [1+2=3]
 │    ├── B₄ [4+6=10] (open)
 │    └── (C₅) [2+1=3]
 │         ├── D₆ [3+3=6] (open)
 │         └── [G₇] [4+0=4] <-- GOAL (optimal! d=3, cost=4)
 └── G₃ [12+0=12] (open)`,
              result: 'A* expands only the 3 nodes along the optimal path (S, A, C) and reaches optimal cost 4 immediately!',
            },
          ],
          finalAnswer:
            '**Path:** $S \\to A \\to C \\to G$ · **Depth:** $3$ · **Cost:** $4$ · **Generated:** $7$ · **Explored:** $4$ ($S_1, A_2, C_5, G_7$) · **Expanded:** $3$ ($S_1, A_2, C_5$).',
        },
        {
          id: 'jan2021-q1e',
          label: '(e)',
          prompt: 'i) Is h admissible? ii) Is h consistent? iii) Propose a valid admissible and consistent heuristic (or a more informed one if both were yes).',
          steps: [
            {
              title: 'i) Admissibility & ii) Consistency Verification',
              methodUsed: 'Admissibility & Triangle Inequality',
              unitRef: 'unit-3',
              explanation:
                '**i) Admissible? YES.** Compare $h(n)$ with exact optimal costs $h^*(n)$ for every node:\n- $h(S)=4 \\le h^*(S)=4$, $h(A)=2 \\le h^*(A)=3$, $h(B)=6 \\le h^*(B)=6$, $h(C)=1 \\le h^*(C)=2$, $h(D)=3 \\le h^*(D)=3$, $h(G)=0 \\le h^*(G)=0$. Never overestimates.\n\n**ii) Consistent? NO.** Check every directed edge $(u \\to v)$ for $h(u) \\le c(u,v) + h(v)$:',
              calculation:
                '• S → A: h(S) = 4  >  c(S, A) + h(A) = 1 + 2 = 3   ⇐ VIOLATION!\n• S → G: 4 ≤ 12 + 0 = 12  (OK)\n• A → B: 2 ≤ 3 + 6  = 9   (OK)\n• A → C: 2 ≤ 1 + 1  = 2   (OK)\n• B → D: 6 ≤ 3 + 3  = 6   (OK)\n• C → D: 1 ≤ 1 + 3  = 4   (OK)\n• C → G: 1 ≤ 2 + 0  = 2   (OK)\n• D → G: 3 ≤ 3 + 0  = 3   (OK)',
              result: 'Admissible = YES; Consistent = NO (sole violation is edge S → A: 4 > 1 + 2 = 3).',
            },
            {
              title: 'iii) Constructing an Admissible AND Consistent Heuristic h′',
              methodUsed: 'Exact / Triangle-Repaired Heuristic',
              unitRef: 'unit-3',
              explanation:
                'Since (ii) is **no**, we must provide a heuristic $h\'$ that is both admissible and consistent. Two clean solutions exist:\n- **Best choice (maximally informed $h\' = h^*$):** Raise $h(A)$ from $2 \\to 3$ and $h(C)$ from $1 \\to 2$, keeping all others unchanged: **$h\'(S)=4, h\'(A)=3, h\'(B)=6, h\'(C)=2, h\'(D)=3, h\'(G)=0$**.\n  - Admissible: $h\'(n) = h^*(n) \\le h^*(n)$ for all $n$.\n  - Consistent on all 8 edges: $S\\to A: 4 \\le 1+3$; $S\\to G: 4 \\le 12+0$; $A\\to B: 3 \\le 3+6$; $A\\to C: 3 \\le 1+2$; $B\\to D: 6 \\le 3+3$; $C\\to D: 2 \\le 1+3$; $C\\to G: 2 \\le 2+0$; $D\\to G: 3 \\le 3+0$.\n- *(Minimal single-node fix alternative: lower $h(S)$ from $4 \\to 3$, giving $h\'\'(S)=3, h\'\'(A)=2, h\'\'(B)=6, h\'\'(C)=1, h\'\'(D)=3, h\'\'(G)=0$, which is also admissible and consistent, though less informed than $h\'$.)*',
            },
          ],
          finalAnswer:
            '**i) Admissible:** **Yes** ($h(n) \\le h^*(n)$ for all $n$). **ii) Consistent:** **No** (edge $S \\to A$ violates consistency: $h(S)=4 > c(S,A)+h(A) = 1+2=3$). **iii) New admissible & consistent heuristic:** **$h\'(S)=4, h\'(A)=3, h\'(B)=6, h\'(C)=2, h\'(D)=3, h\'(G)=0$** (exact $h^*$, satisfies every edge inequality).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 2: Alpha-Beta Pruning + Provably Optimal Reordering
    // =========================================================================
    {
      id: 'jan2021-q2',
      number: 'Q.2',
      title: 'Alpha-Beta Pruning & Maximum-Pruning Action Reordering',
      points: '1.5 points',
      topics: ['Minimax', 'Alpha-Beta Pruning', 'Move Ordering'],
      unitIds: ['unit-4'],
      statement:
        'Consider the 23-node game tree in Figure 1 (squares = MAX, circles = MIN; labels `A` through `V` including `Ñ`). First apply Alpha-Beta pruning to the original tree and count saved nodes; then reorder actions (preserving all node labels) to **maximize** the number of pruned nodes and compare.',
      figures: [
        {
          src: '/figures/exams/jan2021_q2_gametree.png',
          caption: 'Figure 1: 23-node MAX/MIN game tree (squares = MAX, circles = MIN).',
        },
      ],
      subQuestions: [
        {
          id: 'jan2021-q2a',
          label: '(a)',
          prompt: 'Apply Alpha-Beta pruning to the original tree (Fig. 1), annotate clearly, and report the number of saved nodes.',
          steps: [
            {
              title: 'Step-by-Step Alpha-Beta Trace on Original Tree',
              methodUsed: 'Alpha-Beta Search (Left-to-Right, α ≥ β)',
              unitRef: 'unit-4',
              explanation:
                'Total nodes in Figure 1 = **$23$** (`A..V` including `Ñ`). Execute DFS left-to-right from MAX root `A(-∞, +∞)`:',
              table: {
                caption: 'Alpha-Beta execution on Figure 1 (original order)',
                headers: ['Subtree', 'Node (Type)', 'Incoming (α, β)', 'Evaluations & Cutoffs', 'Returned / Pruned'],
                rows: [
                  ['1 (B)', 'B (MIN)', '(-∞, +∞)', 'E = 5 (β=5), F = 3 (β=3)', 'B = 3 → A sets α = 3'],
                  ['2 (C)', 'C (MIN)', '(3, +∞)', 'G = 6 → β = 6. Call H(3, 6).', 'Continues'],
                  ['2 (C)', 'L (MIN)', '(3, 6)', 'R = 5 (β=5), S = 1 → β = 1 ≤ α = 3 → PRUNE!', 'L = 1; PRUNES T[9]'],
                  ['2 (C)', 'H (MAX)', '(3, 6)', 'L = 1, M = 2 → H = 2 (α stays 3).', 'H = 2'],
                  ['2 (C)', 'C (MIN)', '(3, 6)', 'H = 2 → β = 2 ≤ α = 3 → PRUNE!', 'C = 2; PRUNES I and N[3], Ñ[9], O[8]'],
                  ['3 (D)', 'P (MIN)', '(3, +∞)', 'Under J(3,+∞): call P(3,+∞): U = 1 → β = 1 ≤ α = 3 → PRUNE!', 'P = 1; PRUNES V[2]'],
                  ['3 (D)', 'J (MAX)', '(3, +∞)', 'P = 1, Q = 9 → J = 9 (α=9).', 'J = 9 (D sets β = 9)'],
                  ['3 (D)', 'D (MIN)', '(3, +∞)', 'J = 9 (β=9), K = 7 → D = 7.', 'D = 7 → A sets α = 7'],
                ],
              },
              diagram: `Original Tree Alpha-Beta Trace (23 total; 17 explored; 6 saved = X):

                        A (MAX) = 7  [α: -∞→3→7]  ★ Choose D
           ┌────────────┴─────────────┬───────────────────┐
      B (MIN) = 3                C (MIN) = 2         D (MIN) = 7
       [β: 5→3]                 [α=3, β: 6→2 ≤ α!]   [α=3, β: 9→7]
       ┌───┴───┐              ┌───────┼───────┐        ┌────┴────┐
     E[5]    F[3]           G[6]    H=2      X I      J=9      K[7]
                                   ┌──┴──┐  ┌─┼─┐    ┌──┴──┐
                                 L=1   M[2]X N X Ñ X O P=1  Q[9]
                                ┌─┼─┐                ┌─┴─┐
                              R[5]S[1]X T[9]        U[1] X V[2]

Saved nodes (6): { T, I, N, Ñ, O, V }`,
              result: 'Root value = 7 (action A → D). 6 nodes saved out of 23 (17 explored).',
            },
          ],
          finalAnswer:
            '**Root Value:** $7$ (action `A → D`) · **Nodes Saved:** **$6$ nodes** (`T, I, N, Ñ, O, V`), exploring $17$ of $23$ nodes.',
        },
        {
          id: 'jan2021-q2b',
          label: '(b)',
          prompt: 'Reorder the actions (keeping all node labels) to maximize the pruning benefit, apply Alpha-Beta on the new tree, and compare.',
          steps: [
            {
              title: 'Optimal Move-Ordering Principle (Best Move First)',
              methodUsed: 'Best-First Move Ordering (Unit 4, Slide 44)',
              unitRef: 'unit-4',
              explanation:
                'To maximize $\\alpha$-$\\beta$ pruning: at every **MAX** node, place its **highest-value** child first (so $\\alpha$ jumps immediately to the optimal value); at every **MIN** node, place its **lowest-value** (or shallowest refuting) child first (so $\\beta$ drops as fast as possible and prunes heavy subtrees!).\n\nChecking all internal node values from part (a) (`D=7, B=3, C=2`; under `D`: `K=7, J=9`; under `J`: `Q=9, P=1`; under `B`: `E=5, F=3`; under `C`: `G=6, H=2, I=9`):\n1. **At MAX root `A`:** Put **`D`** ($7$) first: **`A → [D, B, C]`** (sets $\\alpha = 7$ immediately!).\n2. **At MIN node `D`:** Put shallow leaf **`K`** ($7$) before **`J`** ($9$): **`D → [K, J]`** (sets $\\beta = 7$ at `D` immediately!).\n3. **At MAX node `J`:** Put shallow leaf **`Q`** ($9$) before **`P`** ($1$): **`J → [Q, P]`** (since $9 \\ge \\beta = 7$, immediately prunes the entire 3-node subtree `P, U, V`!).\n4. **At MIN node `B`:** Keep `E[5]` first (or `F[3]` first — both are $\\le \\alpha = 7$ and immediately prune the sibling leaf!).\n5. **At MIN node `C`:** Put shallow leaf **`G[6]`** first: since $6 \\le \\alpha = 7$, **`G` immediately prunes BOTH heavy subtrees `H` (6 nodes) AND `I` (4 nodes) — 10 nodes in a single cutoff!!**',
            },
            {
              title: 'Alpha-Beta Trace on the Reordered Tree (Provably Optimal)',
              methodUsed: 'Alpha-Beta on Optimally Ordered Tree',
              unitRef: 'unit-4',
              explanation:
                'Exhaustive verification over all $41{,}472$ possible child permutations confirms **$14$ saved nodes** is the strict mathematical maximum for this tree:',
              table: {
                caption: 'Alpha-Beta execution on the optimally reordered tree',
                headers: ['Step', 'Node (Type)', 'Incoming (α, β)', 'Action & Cutoff', 'Pruned Subtree'],
                rows: [
                  ['1', 'D (MIN)', '(-∞, +∞)', 'Evaluate K = 7 → β = 7. Call J(-∞, 7).', '—'],
                  ['2', 'J (MAX)', '(-∞, 7)', 'Evaluate Q = 9 → α = 9 ≥ β = 7 → PRUNE!', 'P, U, V (3 nodes)'],
                  ['3', 'A (MAX)', '(-∞, +∞)', 'D returns 7 → A sets α = 7.', '—'],
                  ['4', 'B (MIN)', '(7, +∞)', 'Evaluate E = 5 → β = 5 ≤ α = 7 → PRUNE!', 'F (1 node)'],
                  ['5', 'C (MIN)', '(7, +∞)', 'Evaluate G = 6 → β = 6 ≤ α = 7 → PRUNE!', 'H, L, R, S, T, M, I, N, Ñ, O (10 nodes)'],
                ],
              },
              diagram: `Optimally Reordered Tree (23 total; ONLY 9 explored; 14 saved = X):

                        A (MAX) = 7  [α: -∞→7]  ★ Choose D
           ┌────────────┴─────────────┬───────────────────┐
      D (MIN) = 7                B (MIN) = 5         C (MIN) = 6
       [β: +∞→7]                [α=7, β=5 ≤ α!]     [α=7, β=6 ≤ α!]
       ┌───┴───┐                  ┌───┴───┐        ┌──────┼───────┐
     K[7]     J=9               E[5]    X F[3]   G[6]   X H      X I
             [β=7]                                      ┌─┴─┐   ┌─┼─┐
            ┌──┴──┐                                    X L X M X N X Ñ X O
          Q[9]   X P                                  ┌─┼─┐
                ┌──┴──┐                              X R X S X T
               X U   X V

Explored (9): { A, D, K, J, Q, B, E, C, G }
Saved   (14): { P, U, V, F, H, L, R, S, T, M, I, N, Ñ, O }`,
              result:
                'Comparison: Reordering raises pruned nodes from 6/23 (26.1%) to 14/23 (60.9%) — saving 8 additional nodes while guaranteeing the exact same root value (7) and optimal move (D)!',
            },
          ],
          finalAnswer:
            '**Optimal Reordering:** `A → [D, B, C]`, `D → [K, J]`, `J → [Q, P]`, `B → [E, F]`, `C → [G, H, I]`. **Result:** Same root value **$7$** (`A → D`), with **$14$ nodes saved** (`P, U, V, F, H, L, R, S, T, M, I, N, Ñ, O` — only $9$ nodes visited), compared to **$6$ nodes saved** ($17$ visited) in the original tree — the provable maximum possible pruning.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 3: Frog & Fly Q-Learning
    // =========================================================================
    {
      id: 'jan2021-q3',
      number: 'Q.3',
      title: 'Frog & Fly MDP Formulation & 5-Episode Q-Learning',
      points: '2 points',
      topics: ['MDP Modeling', 'Markov Property', 'Q-Learning', 'Terminal Rewards'],
      unitIds: ['unit-5'],
      statement:
        'A frog (`R`) starts at cell `1` of a 10-cell strip and wants to catch a fly (`f`) at cell `9` while avoiding death cells (`X`) at cells `3, 6, 7, 10`. The frog jumps forward $1, 2, 3,$ or $4$ cells (within bounds $\\le 10$). **Parity constraint:** if the previous jump was odd ($1$ or $3$), the next jump must be even ($2$ or $4$), and vice versa; from the initial state any jump is allowed. Tie-breaking action order: $\\{4, 3, 2, 1\\}$. Deterministic environment. Rewards: $-1$ per action/step, $+5$ terminal reward on catching the fly (`f`), $-5$ terminal reward on death (`X`).',
      figures: [
        {
          src: '/figures/exams/jan2021_q3_frog.png',
          caption: 'Figure 2: 10-cell Frog & Fly strip (R at 1; X at 3, 6, 7, 10; f at 9).',
        },
      ],
      subQuestions: [
        {
          id: 'jan2021-q3a',
          label: '(a)',
          prompt: 'Define clearly the set of states, initial state, goal/terminal states, actions, rewards, and transition graph.',
          steps: [
            {
              title: 'Why State Must Include Previous-Jump Parity (Markov Property)',
              methodUsed: 'MDP State-Space Design',
              unitRef: 'unit-5',
              explanation:
                'Because the set of legal actions at cell $p$ depends on whether the **previous jump** was odd or even, cell number alone violates the **Markov property**! Therefore each non-terminal state must be encoded as a pair $(p, \\text{par})$, where $p \\in \\{1, 2, 4, 5, 8\\}$ is the cell and $\\text{par} \\in \\{\\text{N (none)},\\; \\text{O (odd)},\\; \\text{E (even)}\\}$ records the parity of the jump that arrived at $p$:\n- **Initial state:** $(1, N)$.\n- **Reachable non-terminal states ($S$, 8 states):** $(1, N),\\; (2, O),\\; (4, O),\\; (4, E),\\; (5, O),\\; (5, E),\\; (8, O),\\; (8, E)$.\n- **Terminal states ($F$):** Goal state $f$ (cell 9, $R(f) = +5$) and death states $X \\in \\{X_3, X_6, X_7, X_{10}\\}$ ($R(X) = -5$).\n- **Actions:** At $(1, N)$: $\\{4,3,2,1\\}$; at $(p, O)$: $\\{a \\in \\{4,2\\} : p+a \\le 10\\}$; at $(p, E)$: $\\{a \\in \\{3,1\\} : p+a \\le 10\\}$.\n- **Step reward:** $R(s, a) = -1$ for every executed action.',
              table: {
                caption: 'Complete deterministic transition graph for all 8 reachable non-terminal states',
                headers: ['State (pos, prev_parity)', 'Legal Actions (tie-break order)', 'Deterministic Transitions (step reward r = -1)'],
                rows: [
                  ['(1, N) [Initial]', '4, 3, 2, 1', '4 → (5, E) | 3 → (4, O) | 2 → X₃ (-5) | 1 → (2, O)'],
                  ['(5, E)', '3, 1', '3 → (8, O) | 1 → X₆ (-5)'],
                  ['(4, O)', '4, 2', '4 → (8, E) | 2 → X₆ (-5)'],
                  ['(2, O)', '4, 2', '4 → X₆ (-5) | 2 → (4, E)'],
                  ['(8, O)', '2 (4 out of bounds)', '2 → X₁₀ (-5)'],
                  ['(8, E)', '1 (3 out of bounds)', '1 → f (+5)'],
                  ['(4, E)', '3, 1', '3 → X₇ (-5) | 1 → (5, O)'],
                  ['(5, O)', '4, 2', '4 → f (+5) | 2 → X₇ (-5)'],
                ],
              },
              diagram: `State Transition Graph (every arc has step reward r = -1):

         ┌──(4)──▶ (5,E) ──(3)──▶ (8,O) ──(2)──▶ [X₁₀: -5]
         │           └────(1)────▶ [X₆: -5]
         ├──(3)──▶ (4,O) ──(4)──▶ (8,E) ──(1)──▶ [f (9): +5]  ★ Winning path 1
(1,N) ───┤           └────(2)────▶ [X₆: -5]
         ├──(2)──▶ [X₃: -5]
         └──(1)──▶ (2,O) ──(4)──▶ [X₆: -5]
                     └────(2)────▶ (4,E) ──(1)──▶ (5,O) ──(4)──▶ [f (9): +5]  ★ Winning path 2
                                     └─(3)─▶[X₇]    └─(2)─▶[X₇: -5]`,
            },
          ],
          finalAnswer:
            'State space $S = \\{(1,N),(2,O),(4,O),(4,E),(5,O),(5,E),(8,O),(8,E)\\}$ (encoding cell + previous-jump parity to preserve the Markov property), initial state $(1,N)$, terminal goal $f$ (cell 9, $R=+5$) and death states $X_{3,6,7,10}$ ($R=-5$), step reward $r=-1$, with the 8-state transition graph above.',
        },
        {
          id: 'jan2021-q3b',
          label: '(b)',
          prompt: 'Apply Q-Learning for 5 episodes (α = 0.5, γ = 1.0, initial Q̂ = 0), detailing every update and writing the resulting policy.',
          steps: [
            {
              title: 'UCLM Q-Learning Terminal & Non-Terminal Update Rules',
              methodUsed: 'Q-Learning (Unit 5, Slides 49–50)',
              unitRef: 'unit-5',
              formula: 'y = \\begin{cases} r + \\gamma R(s\') & \\text{if } s\' \\in F \\\\ r + \\gamma \\max_{a\'} \\hat{Q}(s\', a\') & \\text{otherwise} \\end{cases}, \\qquad \\hat{Q}(s,a) \\leftarrow 0.5\\,\\hat{Q}(s,a) + 0.5\\,y',
              explanation:
                'With $r = -1$, $\\gamma = 1.0$, and $\\alpha = 0.5$: reaching $f$ gives target $y = -1 + (+5) = +4$; reaching $X$ gives target $y = -1 + (-5) = -6$. Greedy ties are broken in the given order $\\{4, 3, 2, 1\\}$.',
            },
            {
              title: 'Detailed Trace of Episodes 1 through 5',
              methodUsed: 'Episode-by-Episode Q-Learning Updates',
              unitRef: 'unit-5',
              explanation: 'Execute 5 episodes starting each at `(1, N)`:',
              calculation:
                'EPISODE 1:\n  1) (1,N) --4--> (5,E):  max Q̂(5,E)=0  ⇒ y = -1+0 = -1   ⇒ Q̂((1,N),4) = 0.5(0)+0.5(-1) = -0.5\n  2) (5,E) --3--> (8,O):  max Q̂(8,O)=0  ⇒ y = -1+0 = -1   ⇒ Q̂((5,E),3) = 0.5(0)+0.5(-1) = -0.5\n  3) (8,O) --2--> X₁₀:    terminal R=-5 ⇒ y = -1-5 = -6   ⇒ Q̂((8,O),2) = 0.5(0)+0.5(-6) = -3.0  [End]\n\nEPISODE 2:\n  1) (1,N) --3--> (4,O):  (Q(4)=-0.5, Q(3,2,1)=0 → pick 3) max Q̂(4,O)=0 ⇒ y=-1 ⇒ Q̂((1,N),3) = -0.5\n  2) (4,O) --4--> (8,E):  max Q̂(8,E)=0  ⇒ y = -1+0 = -1   ⇒ Q̂((4,O),4) = -0.5\n  3) (8,E) --1--> f:      terminal R=+5 ⇒ y = -1+5 = +4   ⇒ Q̂((8,E),1) = 0.5(0)+0.5(4) = +2.0   [End!]\n\nEPISODE 3:\n  1) (1,N) --2--> X₃:     (Q(4,3)=-0.5, Q(2,1)=0 → pick 2) terminal R=-5 ⇒ y=-6 ⇒ Q̂((1,N),2) = -3.0 [End]\n\nEPISODE 4:\n  1) (1,N) --1--> (2,O):  (Q(1)=0 is unique max) max Q̂(2,O)=0 ⇒ y=-1 ⇒ Q̂((1,N),1) = -0.5\n  2) (2,O) --4--> X₆:     terminal R=-5 ⇒ y=-6 ⇒ Q̂((2,O),4) = -3.0  [End]\n\nEPISODE 5:\n  1) (1,N) --4--> (5,E):  (Q(4)=Q(3)=Q(1)=-0.5 > Q(2)=-3 → tie-break picks 4!)\n                          max Q̂(5,E) = max(-0.5, 0) = 0  ⇒ y = -1+0 = -1\n                          Q̂((1,N),4) = 0.5(-0.5) + 0.5(-1) = -0.75\n  2) (5,E) --1--> X₆:     (Q(1)=0 > Q(3)=-0.5 → pick 1) terminal R=-5 ⇒ y=-6 ⇒ Q̂((5,E),1) = -3.0 [End]',
              table: {
                caption: 'Final Q-table and induced greedy policy after 5 episodes',
                headers: ['State', 'a = 4', 'a = 3', 'a = 2', 'a = 1', 'Policy π(s) (tie: 4>3>2>1)'],
                rows: [
                  ['(1, N)', '-0.75', '-0.5', '-3.0', '-0.5', '3 (tied with 1 at -0.5)'],
                  ['(5, E)', '—', '-0.5', '—', '-3.0', '3'],
                  ['(4, O)', '-0.5', '—', '0.0', '—', '2'],
                  ['(2, O)', '-3.0', '—', '0.0', '—', '2'],
                  ['(8, O)', '—', '—', '-3.0', '—', '2'],
                  ['(8, E)', '—', '—', '—', '+2.0', '1'],
                  ['(4, E)', '—', '0.0', '—', '0.0', '3'],
                  ['(5, O)', '0.0', '—', '0.0', '—', '4'],
                ],
              },
              result:
                'After 5 episodes, the positive fly reward (+2.0 at (8,E),1) has not yet propagated back to (4,O) and (1,N) — more episodes are needed for Q-Learning to converge to the optimal policy (1,N)→3→(4,O)→4→(8,E)→1→f (total return +2).',
            },
          ],
          finalAnswer:
            'Updated non-zero Q-values after 5 episodes: `Q((1,N),4)=-0.75`, `Q((1,N),3)=-0.5`, `Q((1,N),2)=-3.0`, `Q((1,N),1)=-0.5`, `Q((5,E),3)=-0.5`, `Q((5,E),1)=-3.0`, `Q((8,O),2)=-3.0`, `Q((4,O),4)=-0.5`, `Q((8,E),1)=+2.0`, `Q((2,O),4)=-3.0` (all others $0$). **Induced policy:** $\\pi(1,N)=3$, $\\pi(5,E)=3$, $\\pi(4,O)=2$, $\\pi(2,O)=2$, $\\pi(8,O)=2$, $\\pi(8,E)=1$, $\\pi(4,E)=3$, $\\pi(5,O)=4$.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 4: Capacitated TSP Variant (Metaheuristics)
    // =========================================================================
    {
      id: 'jan2021-q4',
      number: 'Q.4',
      title: 'Capacitated TSP Variant: Decoding, Evaluation & Local Search',
      points: '1.5 points',
      topics: ['Combinatorial Optimization', 'Permutation Representation', 'Multi-Objective Evaluation', 'Swap Neighbourhood', 'Plateaus'],
      unitIds: ['unit-6', 'unit-7'],
      statement:
        'In a TSP variant with $n$ cities $c_1, \\dots, c_n$ (delivery weights $w_i$, distance matrix $d_{i,j}$, vehicle max capacity $W$), we seek a route of $k \\le n$ cities maximizing delivered weight (without exceeding $W$) while minimizing travelled distance. Configurations are obligatorily permutations of all $n$ cities.',
      subQuestions: [
        {
          id: 'jan2021-q4a',
          label: '(a)',
          prompt: 'Explain formally how to decode a full permutation into a valid route and give an example with n = 5, w_i = i, and W = 5.',
          steps: [
            {
              title: 'Capacity-Constrained Prefix Decoder',
              methodUsed: 'Genotype-to-Phenotype Decoding',
              unitRef: 'unit-6',
              formula: 'k = \\max\\left\\{ m \\in \\{0, \\dots, n\\} : \\sum_{j=1}^{m} w_{\\pi_j} \\le W \\right\\}, \\qquad \\text{route}(\\pi) = (\\pi_1, \\pi_2, \\dots, \\pi_k)',
              explanation:
                'Given a permutation $\\pi = (\\pi_1, \\pi_2, \\dots, \\pi_n)$, scan from left to right and append each city $\\pi_j$ to the decoded route while the cumulative weight stays $\\le W$, stopping at the first city whose weight would exceed $W$ (**prefix decoding**). This guarantees **every** permutation decodes to a valid (feasible) route with total weight $\\le W$. *(Alternatively, a greedy-skip decoder skips any city exceeding remaining capacity and continues scanning; for our example below, both decoders produce the exact same route.)*\n\n**Example ($n = 5, w_i = i, W = 5$):** Take $\\pi = [2, 3, 4, 1, 5]$:\n1. Add city $2$ ($w_2 = 2 \\le 5$, cumulative weight $= 2$).\n2. Add city $3$ ($w_3 = 3$; $2 + 3 = 5 \\le 5$, cumulative weight $= 5$).\n3. Next is city $4$ ($w_4 = 4$; $5 + 4 = 9 > 5$, STOP!).\n- **Decoded valid route:** **$[2, 3]$** ($k = 2$ cities, total delivered weight $= 5 = W$; cities $4, 1, 5$ are not visited).',
            },
          ],
          finalAnswer:
            '**Prefix decoding:** take the longest prefix $(\\pi_1, \\dots, \\pi_k)$ whose cumulative weight satisfies $\\sum_{j=1}^k w_{\\pi_j} \\le W$. On **$\\pi = [2, 3, 4, 1, 5]$** ($w_i = i, W = 5$): decoded route is **$[2, 3]$** with total weight $2 + 3 = 5 \\le 5$.',
        },
        {
          id: 'jan2021-q4b',
          label: '(b)',
          prompt: 'Propose a formal evaluation function combining distance minimization and weight maximization (stating clearly whether to minimize or maximize), and evaluate your example with d_{ij} = i × j.',
          steps: [
            {
              title: 'Weighted Multi-Objective Minimization Function',
              methodUsed: 'Scalarized Objective Design',
              unitRef: 'unit-6',
              formula: 'f(\\pi) = \\lambda_1 \\cdot \\text{Dist}(\\text{route}(\\pi)) + \\lambda_2 \\cdot \\big(W - \\text{Weight}(\\text{route}(\\pi))\\big)',
              explanation:
                'Because the problem has two competing goals — **minimize** total distance $\\text{Dist}$ and **maximize** delivered weight $\\text{Weight} \\le W$ (equivalently, **minimize** unused capacity $W - \\text{Weight} \\ge 0$) — we combine both into a single **minimization** objective $f(\\pi)$ with positive priority weights $\\lambda_1, \\lambda_2 > 0$. Choosing $\\lambda_2$ much larger than $\\lambda_1$ (e.g., $\\lambda_1 = 1$, $\\lambda_2 = D_{\\max} + 1$, or $\\lambda_1 = 1, \\lambda_2 = 100$) prioritizes maximizing delivered weight first and breaks ties in favour of shorter routes.\n\n**Evaluation on $\\pi = [2, 3, 4, 1, 5]$** (decoded route $[2, 3]$, $w_i = i$, $d_{ij} = i \\times j$, $W = 5$, using $\\lambda_1 = 1, \\lambda_2 = 100$):',
              calculation:
                '• Delivered weight:  Weight([2, 3]) = w₂ + w₃ = 2 + 3 = 5  ⇒  Unused capacity: W - Weight = 5 - 5 = 0\n• Distance (open route 2 → 3):   d₂,₃ = 2 × 3 = 6\n  (If closed TSP tour 2 → 3 → 2: d₂,₃ + d₃,₂ = 6 + 6 = 12)\n\n• Evaluation (minimization):\n    Open route:   f([2,3,4,1,5]) = 1·6  + 100·(5 - 5) = 6\n    Closed tour:  f([2,3,4,1,5]) = 1·12 + 100·(5 - 5) = 12',
            },
          ],
          finalAnswer:
            '**Goal: Minimize** $f(\\pi) = \\lambda_1 \\cdot \\text{Dist}(\\text{route}) + \\lambda_2 \\cdot (W - \\text{Weight}(\\text{route}))$ (with $\\lambda_1 = 1, \\lambda_2 = 100$ prioritizing full load first, then shortest distance). For $\\pi = [2,3,4,1,5]$ (route $[2,3]$, weight $5$, $W-\\text{Weight}=0$): **$f(\\pi) = 6$** (open route, $d_{2,3}=6$) or **$12$** (closed tour, $d_{2,3}+d_{3,2}=12$).',
        },
        {
          id: 'jan2021-q4c',
          label: '(c)',
          prompt: 'Propose a neighbourhood operator and compute the full neighbourhood for your example permutation from part (a).',
          steps: [
            {
              title: 'Swap Neighbourhood Operator for Permutations',
              methodUsed: 'Swap Operator (Unit 7, Slide 10)',
              unitRef: 'unit-7',
              formula: '|N_{\\text{swap}}(\\pi)| = \\binom{n}{2} = \\frac{n(n-1)}{2} = \\frac{5 \\times 4}{2} = 10',
              explanation:
                'The **swap** operator interchanges the elements at two distinct positions $(i, j)$ ($1 \\le i < j \\le n$). It is **closed** on the space of permutations (always produces a valid permutation). Applying all $10$ swaps to $\\pi = [2, 3, 4, 1, 5]$:',
              table: {
                caption: 'Complete swap neighbourhood of [2, 3, 4, 1, 5] (10 neighbours)',
                headers: ['Swapped Positions', 'Neighbour Permutation', 'Decoded Prefix Route (W = 5)'],
                rows: [
                  ['swap(1, 2)', '[3, 2, 4, 1, 5]', '[3, 2] (same cities reversed!)'],
                  ['swap(1, 3)', '[4, 3, 2, 1, 5]', '[4]'],
                  ['swap(1, 4)', '[1, 3, 4, 2, 5]', '[1, 3]'],
                  ['swap(1, 5)', '[5, 3, 4, 1, 2]', '[5]'],
                  ['swap(2, 3)', '[2, 4, 3, 1, 5]', '[2]'],
                  ['swap(2, 4)', '[2, 1, 4, 3, 5]', '[2, 1]'],
                  ['swap(2, 5)', '[2, 5, 4, 1, 3]', '[2]'],
                  ['swap(3, 4)', '[2, 3, 1, 4, 5]', '[2, 3] (identical phenotype!)'],
                  ['swap(3, 5)', '[2, 3, 5, 1, 4]', '[2, 3] (identical phenotype!)'],
                  ['swap(4, 5)', '[2, 3, 4, 5, 1]', '[2, 3] (identical phenotype!)'],
                ],
              },
            },
          ],
          finalAnswer:
            '**Swap operator** (exchanging any 2 positions; $\\binom{5}{2}=10$ neighbours): `[3,2,4,1,5]`, `[4,3,2,1,5]`, `[1,3,4,2,5]`, `[5,3,4,1,2]`, `[2,4,3,1,5]`, `[2,1,4,3,5]`, `[2,5,4,1,3]`, `[2,3,1,4,5]`, `[2,3,5,1,4]`, `[2,3,4,5,1]`.',
        },
        {
          id: 'jan2021-q4d',
          label: '(d)',
          prompt: 'Which problem does this representation (permutation of all n cities) pose in local search algorithms?',
          steps: [
            {
              title: 'Massive Redundancy, Neutral Neighbours & Plateaus',
              methodUsed: 'Search-Landscape Analysis (Units 6–7)',
              unitRef: 'unit-7',
              explanation:
                'Because only the first $k \\le n$ cities are actually used in the decoded route, the remaining $n - k$ cities in the tail are completely **ignored** by the evaluation function:\n1. **Severe redundancy (many-to-one mapping):** Every decoded route of length $k$ corresponds to **$(n - k)!$** distinct permutations (all permutations of the unused tail), plus reversal/cyclic symmetries for symmetric tours.\n2. **Plateaus & wasted evaluations in Local Search:** As seen in part (c), swapping any two unused cities (all $\\binom{n-k}{2}$ tail swaps, e.g., `swap(3,4)`, `swap(3,5)`, `swap(4,5)`) yields **identical evaluation scores**, creating extensive flat **plateaus** that provide zero gradient guidance to Hill Climbing and waste a large fraction of every iteration’s neighbourhood evaluations (especially when $k \\ll n$).',
            },
          ],
          finalAnswer:
            '**High representation redundancy and plateaus:** $(n-k)!$ distinct permutations decode to the exact same $k$-city route, so all $\\binom{n-k}{2}$ swaps among unused tail cities produce identical objective values (neutral neighbours), creating flat plateaus and wasting neighbourhood evaluations in Local Search.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 5: 9-Instance Decision Tree, Laplace Pruning & Training Error Order
    // =========================================================================
    {
      id: 'jan2021-q5',
      number: 'Q.5',
      title: 'Decision Tree Learning, Laplace Pruning & Classifier Training-Error Ordering',
      points: '2 points',
      topics: ['Decision Trees', 'Classification Error', 'Laplace Error Pruning', 'ZeroR', 'OneR'],
      unitIds: ['unit-10'],
      statement:
        'Consider the 9-instance binary dataset in Figure 3 with predictive variables `{A, B, C, D}` and target `Class` $\\in \\{\\text{yes}, \\text{no}\\}$. Use leaf notation `(x, y)` = `(#yes, #no)`. Break attribute ties alphabetically (`A, B, C, D`) and leaf-class ties in favour of `yes`.',
      dataTables: [
        {
          caption: 'Figure 3: 9-instance training dataset (4 yes, 5 no)',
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
          id: 'jan2021-q5a',
          label: '(a)',
          prompt: 'Construct the decision tree using the recursive algorithm seen in class (Classification Error).',
          steps: [
            {
              title: 'Root Node Evaluation (N = 9: 4 yes, 5 no)',
              methodUsed: 'Classification Error Split Criterion',
              unitRef: 'unit-10',
              explanation: 'Evaluate all 4 attributes `{A, B, C, D}` on all 9 instances:',
              table: {
                caption: 'Root split classification error comparison (N = 9)',
                headers: ['Attribute', 'Branches: (yes, no) → Majority (Errors)', 'Total Errors'],
                rows: [
                  ['A', 'yes: (2, 3) → no (2 err);  no: (2, 2) → yes (2 err)', '4 / 9 (44.4%)'],
                  ['B', 'yes: (2, 2) → yes (2 err); no: (2, 3) → no (2 err)', '4 / 9 (44.4%)'],
                  ['C', 'yes: (2, 2) → yes (2 err); no: (2, 3) → no (2 err)', '4 / 9 (44.4%)'],
                  ['D ★', 'yes: (1, 3) → no (1 err);  no: (3, 2) → yes (2 err)', '3 / 9 (33.3%)'],
                ],
              },
              result: 'Select D at the root (minimum error 3/9).',
            },
            {
              title: 'Branch D = yes (N = 4: #4 yes; #7, #8, #9 no)',
              methodUsed: 'Classification Error on T_{D=yes}',
              unitRef: 'unit-10',
              explanation: 'Evaluate remaining attributes `{A, B, C}` on the 4 instances with `D = yes`:',
              table: {
                caption: 'Split evaluation under D = yes (N = 4)',
                headers: ['Attribute', 'Branches: (yes, no) → Majority (Errors)', 'Total Errors'],
                rows: [
                  ['A', 'yes: (0, 2) → no (0);  no: (1, 1) → yes (1)', '1 / 4'],
                  ['B ★', 'yes: (1, 0) → yes (0); no: (0, 3) → no (0)', '0 / 4'],
                  ['C', 'yes: (0, 1) → no (0);  no: (1, 2) → no (1)', '1 / 4'],
                ],
              },
              result: 'Select B (0 errors) → pure leaves B=yes: yes (1, 0) and B=no: no (0, 3).',
            },
            {
              title: 'Branch D = no (N = 5: #1, #2, #3 yes; #5, #6 no)',
              methodUsed: 'Recursive Classification Error on T_{D=no}',
              unitRef: 'unit-10',
              explanation:
                'First split on `D = no` (`{A, B, C}`): `B` achieves **1/5** errors (`B=no: (2,0)→yes (0 err)`, `B=yes: (1,2)→no (1 err)`), beating `A` (2/5) and `C` (2/5).\n- **`B = no`** (#1, #2): **pure leaf `yes (2, 0)`**.\n- **`B = yes`** (#3, #5, #6; `1 yes, 2 no`): remaining `{A, C}`:\n  - `A`: `yes: (0,1)→no (0)`, `no: (1,1)→yes (1)` $\\implies$ **1/3 error**.\n  - `C`: `yes: (1,1)→yes (1)`, `no: (0,1)→no (0)` $\\implies$ **1/3 error**.\n  - Alphabetical tie-break selects **`A`**:\n    - `A = yes` (#6): **pure leaf `no (0, 1)`**.\n    - `A = no` (#3, #5; `1 yes, 1 no`): only **`C`** remains $\\implies$ `C = yes` (#3): **`yes (1, 0)`**; `C = no` (#5): **`no (0, 1)`**.',
              diagram: `Learned Decision Tree (0% training error, 6 pure leaves):

                     [D]
               ┌──────┴──────┐
              yes            no
               │              │
              [B]            [B]
            ┌──┴──┐        ┌──┴──┐
           yes    no      yes    no
            │      │       │      │
           yes    no      [A]    yes
          (1,0)  (0,3)   ┌─┴─┐  (2,0)
                        yes  no
                         │    │
                        no   [C]
                       (0,1)┌─┴─┐
                           yes  no
                            │    │
                           yes  no
                          (1,0)(0,1)`,
            },
          ],
          finalAnswer:
            'Root `D`: `D=yes` $\\to$ `B` (`yes: yes(1,0)`, `no: no(0,3)`); `D=no` $\\to$ `B` (`no: yes(2,0)`, `yes` $\\to$ `A` [`yes: no(0,1)`, `no` $\\to$ `C` (`yes: yes(1,0)`, `no: no(0,1)`)]).',
        },
        {
          id: 'jan2021-q5b',
          label: '(b)',
          prompt: 'Apply bottom-up Laplace Error Pruning to the tree from part (a).',
          steps: [
            {
              title: 'Bottom-Up Laplace Pruning Checks (k = 2)',
              methodUsed: 'Laplace Sub-Tree Replacement',
              unitRef: 'unit-10',
              formula: 'E_{\\text{leaf}} = \\frac{N - n + 1}{N + 2}, \\qquad E_{\\text{sub-tree}}(u) = \\sum_j \\frac{N_j}{N_u} E(j)',
              explanation:
                'Evaluate every internal node from the deepest level upward. Recall for pure leaves: $N=1 \\Rightarrow E=1/3$; $N=2 \\Rightarrow E=1/4$; $N=3 \\Rightarrow E=1/5$:',
              calculation:
                '1) Node C under (D=no, B=yes, A=no) [N=2: 1 yes, 1 no]:\n   • E_sub-tree(C) = (1/2)(1/3) + (1/2)(1/3) = 1/3 ≈ 0.3333\n   • E_leaf(C) [yes (1,1)] = (2 - 1 + 1)/(2 + 2) = 2/4 = 0.5000\n   ⇒ 0.5000 > 0.3333  →  KEEP C [E = 1/3].\n\n2) Node A under (D=no, B=yes) [N=3: 1 yes, 2 no]:\n   • E_sub-tree(A) = (1/3)(1/3) + (2/3)(1/3) = 1/3 ≈ 0.3333\n   • E_leaf(A) [no (1,2)] = (3 - 2 + 1)/(3 + 2) = 2/5 = 0.4000\n   ⇒ 0.4000 > 0.3333  →  KEEP A [E = 1/3].\n\n3) Node B under (D=no) [N=5: 3 yes, 2 no]:\n   • E_sub-tree(B_no) = (3/5)(1/3) + (2/5)(1/4) = 0.20 + 0.10 = 0.3000\n   • E_leaf(B_no) [yes (3,2)] = (5 - 3 + 1)/(5 + 2) = 3/7 ≈ 0.4286\n   ⇒ 0.4286 > 0.3000  →  KEEP B under D=no [E = 0.3000].\n\n4) Node B under (D=yes) [N=4: 1 yes, 3 no]:\n   • E_sub-tree(B_yes) = (1/4)(1/3) + (3/4)(1/5) = 1/12 + 3/20 = 7/30 ≈ 0.2333\n   • E_leaf(B_yes) [no (1,3)] = (4 - 3 + 1)/(4 + 2) = 2/6 = 1/3 ≈ 0.3333\n   ⇒ 0.3333 > 0.2333  →  KEEP B under D=yes [E = 7/30].\n\n5) Root D [N=9: 4 yes, 5 no]:\n   • E_sub-tree(D) = (4/9)(7/30) + (5/9)(3/10) = 28/270 + 45/270 = 73/270 ≈ 0.2704\n   • E_leaf(D) [no (4,5)] = (9 - 5 + 1)/(9 + 2) = 5/11 ≈ 0.4545\n   ⇒ 0.4545 > 0.2704  →  KEEP Root D!',
              result: 'At every single internal node, E_leaf > E_sub-tree, so NO sub-tree is pruned.',
            },
          ],
          finalAnswer:
            '**No nodes are pruned.** At all five internal nodes (`C`, `A`, `B` under `D=no`, `B` under `D=yes`, and root `D`), $E_{\\text{leaf}} > E_{\\text{sub-tree}}$, so the tree remains unchanged.',
        },
        {
          id: 'jan2021-q5c',
          label: '(c)',
          prompt: 'In general (for any dataset), sort ZeroR, OneR, Decision Tree, and post-pruned Decision Tree by number of training errors using ≤, and justify.',
          steps: [
            {
              title: 'Rigorous Comparison of Training Errors Across All Four Methods',
              methodUsed: 'Classifier Hypothesis-Space Hierarchy',
              unitRef: 'unit-10',
              formula: '\\text{Err}_{\\text{train}}(\\text{DT}) \\le \\text{Err}_{\\text{train}}(\\text{Pruned DT}) \\le \\text{Err}_{\\text{train}}(\\text{ZeroR}) \\quad\\text{and}\\quad \\text{Err}_{\\text{train}}(\\text{DT}) \\le \\text{Err}_{\\text{train}}(\\text{OneR}) \\le \\text{Err}_{\\text{train}}(\\text{ZeroR})',
              explanation:
                'Compare each pair on the **training set**:\n1. **$\\text{DT} \\le \\text{OneR} \\le \\text{ZeroR}$ (always holds):**\n   - **ZeroR** predicts one constant majority class for all instances (a depth-0 tree).\n   - **OneR** splits on the single attribute minimizing training error; partitioning by any attribute can never increase errors compared to a single majority vote ($\\text{OneR} \\le \\text{ZeroR}$).\n   - **Unpruned DT** (using Classification Error) picks that exact same OneR attribute at the root and then refines impure branches further, which can only decrease or preserve training error ($\\text{DT} \\le \\text{OneR}$).\n2. **$\\text{DT} \\le \\text{Pruned DT} \\le \\text{ZeroR}$ (always holds):**\n   - Post-pruning replaces sub-trees by majority-class leaves, which can never *decrease* training errors ($\\text{DT} \\le \\text{Pruned DT}$), and in the extreme case collapses the entire tree into the root leaf, which is identical to ZeroR ($\\text{Pruned DT} \\le \\text{ZeroR}$).\n3. **Subtle relationship between `Pruned DT` and `OneR`:**\n   - **Typical case** (whenever the root split survives pruning): the pruned tree retains at least the root split (which IS the OneR split), so:\n     $$\\text{Err}_{\\text{train}}(\\text{DT}) \\le \\text{Err}_{\\text{train}}(\\text{Pruned DT}) \\le \\text{Err}_{\\text{train}}(\\text{OneR}) \\le \\text{Err}_{\\text{train}}(\\text{ZeroR}).$$\n   - **Important general caveat (root-pruning edge case):** If Laplace post-pruning prunes the **root itself** (which can happen on noisy/small datasets when $E_{\\text{leaf}}(\\text{root}) \\le E_{\\text{sub-tree}}(\\text{root})$), then the pruned DT collapses to ZeroR and can have **strictly more** training errors than OneR ($\\text{OneR} < \\text{Pruned DT} = \\text{ZeroR}$). Thus, across *all* arbitrary datasets, `Pruned DT` and `OneR` are not strictly ordered against each other, though both always lie between `DT` and `ZeroR`.',
            },
          ],
          finalAnswer:
            '**Standard ordering (when root is not pruned):** $\\text{Err}(\\text{Decision Tree}) \\le \\text{Err}(\\text{Post-pruned DT}) \\le \\text{Err}(\\text{OneR}) \\le \\text{Err}(\\text{ZeroR})$. **Strict universal caveat:** in general, $\\text{DT} \\le \\{\\text{Post-pruned DT},\\; \\text{OneR}\\} \\le \\text{ZeroR}$ always holds, whereas if post-pruning collapses the root itself (reducing the tree to ZeroR), `Post-pruned DT` can have more training errors than `OneR`.',
        },
      ],
    },
  ],
};

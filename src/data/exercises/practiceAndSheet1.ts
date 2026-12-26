import { ProblemCollection } from '../../types';

// ============================================================================
// 1. PRACTICE PROBLEMS: ALPHA-BETA PRUNING (2020/2021)
// ============================================================================

const EX_ALPHABETA_2021: ProblemCollection = {
  id: 'ex-alphabeta-2021',
  kind: 'exercise',
  title: 'Practice Problems: Alpha-Beta Pruning (Lesson 4)',
  subtitle: 'Adversarial Search — Minimax & Alpha-Beta Trees (2020/2021)',
  year: '2020/2021',
  sourceFile: 'ProblemsAlphaBeta-English-SSII_20-21.pdf',
  description:
    'Two multi-level adversarial search trees (4 plies, irregular branching factors) solved step by step with standard Minimax and Alpha-Beta pruning using the UCLM Lesson 4 non-strict cutoff rule ($\\alpha \\ge \\beta$).',
  problems: [
    {
      id: 'ab2021-p1',
      number: 'Problem 1',
      title: 'Adversarial Search Tree — Figure 1 (Minimax & Alpha-Beta Pruning)',
      topics: ['Minimax', 'Alpha-Beta Pruning', 'Adversarial Search'],
      unitIds: ['unit-4'],
      statement:
        'Consider the tree search with adversary shown in Figure 1, in which the root node corresponds with **MAX**. Apply the **Minimax** algorithm and **Minimax with Alpha-Beta pruning**. Show clearly the result, the expected utility, and the pruning that has been carried out.\n\nTo identify every node unambiguously in the traces below, we label the layers top-to-bottom, left-to-right: root $A$ (MAX, depth 0), $B_1, B_2$ (MIN, depth 1), $C_1\\text{--}C_5$ (MAX, depth 2), $D_1\\text{--}D_{10}$ (MIN, depth 3), and leaves $L_1\\text{--}L_{21}$ (depth 4).',
      figures: [
        {
          src: '/figures/exercises/prac_alphabeta_fig1.png',
          caption: 'Figure 1 (rotated upright): Adversarial search tree with 21 leaves and root MAX.',
        },
      ],
      subQuestions: [
        {
          id: 'ab2021-p1-a',
          label: '(a) Standard Minimax Algorithm',
          prompt:
            'Compute the exact Minimax value at every internal node of Figure 1, determine the expected utility at the root, and state the optimal first move for MAX.',
          steps: [
            {
              title: 'Evaluate Depth-3 MIN Layer (D1 through D10)',
              methodUsed: 'Minimax (Bottom-Up)',
              unitRef: 'unit-4',
              formula: '\\text{Minimax}(s) = \\min_{a \\in \\text{Actions}(s)} \\text{Minimax}(\\text{Result}(s, a)) \\quad (\\text{Player}(s) = \\text{MIN})',
              explanation:
                'Every node at depth 3 is a **MIN** node whose children are terminal leaves at depth 4. Note that $D_5$ has **3 children** $(82, 65, 53)$, while all other depth-3 nodes have 2 children.',
              table: {
                caption: 'Depth-3 MIN node evaluations (left to right)',
                headers: ['Node (MIN)', 'Parent (MAX)', 'Leaf Children', 'Minimax Value'],
                rows: [
                  ['$D_1$', '$C_1$', '$L_1(92),\\; L_2(61)$', '$\\min(92, 61) = \\mathbf{61}$'],
                  ['$D_2$', '$C_2$', '$L_3(22),\\; L_4(59)$', '$\\min(22, 59) = \\mathbf{22}$'],
                  ['$D_3$', '$C_2$', '$L_5(21),\\; L_6(10)$', '$\\min(21, 10) = \\mathbf{10}$'],
                  ['$D_4$', '$C_3$', '$L_7(64),\\; L_8(31)$', '$\\min(64, 31) = \\mathbf{31}$'],
                  ['$D_5$', '$C_3$', '$L_9(82),\\; L_{10}(65),\\; L_{11}(53)$', '$\\min(82, 65, 53) = \\mathbf{53}$'],
                  ['$D_6$', '$C_3$', '$L_{12}(39),\\; L_{13}(47)$', '$\\min(39, 47) = \\mathbf{39}$'],
                  ['$D_7$', '$C_4$', '$L_{14}(36),\\; L_{15}(1)$', '$\\min(36, 1) = \\mathbf{1}$'],
                  ['$D_8$', '$C_4$', '$L_{16}(47),\\; L_{17}(78)$', '$\\min(47, 78) = \\mathbf{47}$'],
                  ['$D_9$', '$C_5$', '$L_{18}(55),\\; L_{19}(41)$', '$\\min(55, 41) = \\mathbf{41}$'],
                  ['$D_{10}$', '$C_5$', '$L_{20}(14),\\; L_{21}(45)$', '$\\min(14, 45) = \\mathbf{14}$'],
                ],
              },
              result: 'Depth-3 values: $D_1=61, D_2=22, D_3=10, D_4=31, D_5=53, D_6=39, D_7=1, D_8=47, D_9=41, D_{10}=14$.',
            },
            {
              title: 'Evaluate Depth-2 MAX, Depth-1 MIN, and Root MAX',
              methodUsed: 'Minimax Backup',
              unitRef: 'unit-4',
              formula: '\\text{Minimax}(s) = \\max_{a} \\text{Minimax}(\\text{Result}(s, a)) \\;\\text{at MAX}, \\quad \\min_{a} \\text{Minimax}(\\text{Result}(s, a)) \\;\\text{at MIN}',
              explanation:
                'Back up values layer by layer to the root $A$:',
              calculation:
                '- **Depth 2 (MAX):**\n  - $C_1 = \\max(D_1) = \\max(61) = 61$\n  - $C_2 = \\max(D_2, D_3) = \\max(22, 10) = 22$\n  - $C_3 = \\max(D_4, D_5, D_6) = \\max(31, 53, 39) = 53$\n  - $C_4 = \\max(D_7, D_8) = \\max(1, 47) = 47$\n  - $C_5 = \\max(D_9, D_{10}) = \\max(41, 14) = 41$\n- **Depth 1 (MIN):**\n  - $B_1 = \\min(C_1, C_2, C_3) = \\min(61, 22, 53) = 22$\n  - $B_2 = \\min(C_4, C_5) = \\min(47, 41) = 41$\n- **Depth 0 (MAX Root):**\n  - $A = \\max(B_1, B_2) = \\max(22, 41) = \\mathbf{41}$',
              diagram: `                                    A [MAX = 41]
                   _______________________|_______________________
                  |                                               |
             B1 [MIN = 22]                                   B2 [MIN = 41]
       ___________|___________                             _______|_______
      |           |           |                           |               |
  C1[MAX=61]  C2[MAX=22]  C3[MAX=53]                  C4[MAX=47]      C5[MAX=41]
      |         __|__      ___|___                      __|__           __|__
      |        |     |    |   |   |                    |     |         |     |
   D1[61]   D2[22] D3[10] D4 D5  D6                 D7[1]  D8[47]   D9[41] D10[14]
    /  \\     /  \\   /  \\ [31][53][39]                / \\    /  \\     /  \\   /  \\
   92  61   22  59 21  10 |   |   |                 36  1  47  78   55  41 14  45
                        64,31 | 39,47
                           82,65,53`,
              result: 'Root value $v(A) = 41$; optimal root action is the **right branch ($B_2$)**; principal variation: $A \\to B_2 \\to C_5 \\to D_9 \\to L_{19}(41)$.',
            },
          ],
          finalAnswer:
            'The expected utility of Figure 1 is **$41$**. MAX should choose the **right branch ($B_2$)**, leading to the optimal play path $A \\to B_2 \\to C_5 \\to D_9 \\to 41$ (all 21 leaves evaluated in plain Minimax).',
        },
        {
          id: 'ab2021-p1-b',
          label: '(b) Minimax with Alpha-Beta Pruning',
          prompt:
            'Run left-to-right Alpha-Beta pruning on Figure 1 using the UCLM Lesson 4 algorithm (non-strict cutoff $\\alpha \\ge \\beta$), showing all updates to $(\\alpha, \\beta, v)$ and every pruned branch.',
          steps: [
            {
              title: 'Alpha-Beta Rules & Left Subtree B1 (C1, C2, C3)',
              methodUsed: 'Alpha-Beta Search (Lesson 4, Slide 33)',
              unitRef: 'unit-4',
              formula: '\\text{MAX: } \\alpha \\leftarrow \\max(\\alpha, v),\\; \\text{if } \\alpha \\ge \\beta \\text{ return } v \\qquad \\text{MIN: } \\beta \\leftarrow \\min(\\beta, v),\\; \\text{if } \\alpha \\ge \\beta \\text{ return } v',
              explanation:
                'Start with `Max-Value(A, -∞, +∞)` and descend left-to-right into $B_1(-\\infty, +\\infty)$. Two cutoffs occur inside $B_1$: an **$\\alpha$-cutoff at $D_3$** and a **$\\beta$-cutoff at $C_3$**.',
              calculation:
                '1. **$C_1(-\\infty, +\\infty) \\to D_1(-\\infty, +\\infty)$**:\n   - Visits $L_1=92$ ($v=92, \\beta=92$) and $L_2=61$ ($v=61, \\beta=61$). Returns $v=61$.\n   - $C_1$ updates $v=61, \\alpha=61$ and returns $61$.\n   - $B_1$ updates $v=61, \\beta=61$.\n2. **$C_2(-\\infty, 61)$**:\n   - Calls $D_2(-\\infty, 61)$: visits $L_3=22$ ($\\beta=22$), $L_4=59$ ($v=22, \\beta=22$). Returns $22$.\n   - $C_2$ updates $v=22, \\alpha=22$ ($22 < 61$, continue).\n   - Calls $D_3(22, 61)$: visits $L_5=21 \\implies v=21, \\beta=21$. Since **$\\alpha = 22 \\ge \\beta = 21$**, **PRUNE $L_6(10)$** ($\\alpha$-cutoff) and return $21$.\n   - $C_2$ keeps $v=\\max(22,21)=22$ and returns $22$.\n   - $B_1$ updates $v=22, \\beta=22$.\n3. **$C_3(-\\infty, 22)$**:\n   - Calls $D_4(-\\infty, 22)$: visits $L_7=64$ ($v=64, \\beta=\\min(22,64)=22$), $L_8=31$ ($v=31, \\beta=22$). Returns $31$.\n   - $C_3$ updates $v=31, \\alpha=31$. Since **$\\alpha = 31 \\ge \\beta = 22$**, **PRUNE $D_5$ and $D_6$** ($\\beta$-cutoff, skipping 5 leaves: $L_9(82), L_{10}(65), L_{11}(53), L_{12}(39), L_{13}(47)$) and return $31$.\n4. **$B_1$** keeps $v=\\min(22,31)=22$ and returns $22$ to $A$.\n5. **Root $A$** updates $v=22, \\alpha=22$.',
              result: 'After $B_1$: $v(A)=22, \\alpha(A)=22$; 6 leaves already pruned ($L_6$ and $L_9\\text{--}L_{13}$).',
            },
            {
              title: 'Right Subtree B2 (C4, C5) and Root Decision',
              methodUsed: 'Alpha-Beta Search',
              unitRef: 'unit-4',
              explanation:
                'Root $A$ now calls `Min-Value(B2, 22, +∞)`. One more cutoff occurs inside $C_5$ at $D_{10}$.',
              calculation:
                '1. **$C_4(22, +\\infty)$**:\n   - Calls $D_7(22, +\\infty)$: visits $L_{14}=36$ ($v=36, \\beta=36$), then $L_{15}=1$ ($v=1, \\beta=1 \\le 22$, but $L_{15}$ is the last child of $D_7$ so no sibling is skipped). Returns $1$.\n   - $C_4$ updates $v=1$, $\\alpha=\\max(22,1)=22$.\n   - Calls $D_8(22, +\\infty)$: visits $L_{16}=47$ ($\\beta=47$), $L_{17}=78$ ($v=47, \\beta=47$). Returns $47$.\n   - $C_4$ updates $v=47, \\alpha=47$ and returns $47$.\n   - $B_2$ updates $v=47, \\beta=47$.\n2. **$C_5(22, 47)$**:\n   - Calls $D_9(22, 47)$: visits $L_{18}=55$ ($v=55, \\beta=47$), $L_{19}=41$ ($v=41, \\beta=41$). Returns $41$.\n   - $C_5$ updates $v=41, \\alpha=41$ ($41 < 47$, continue).\n   - Calls $D_{10}(41, 47)$: visits $L_{20}=14 \\implies v=14, \\beta=14$. Since **$\\alpha = 41 \\ge \\beta = 14$**, **PRUNE $L_{21}(45)$** ($\\alpha$-cutoff) and return $14$.\n   - $C_5$ keeps $v=41$ and returns $41$.\n3. **$B_2$** updates $v=\\min(47,41)=41, \\beta=41$ and returns $41$.\n4. **Root $A$** updates $v=\\max(22,41)=\\mathbf{41}, \\alpha=41$ and selects **$B_2$**.',
              result: 'After $B_2$: $v(A)=41$; 1 more leaf pruned ($L_{21}$). Total pruned: 7 leaves.',
            },
            {
              title: 'Summary of Pruned Subtrees & Annotated Tree',
              methodUsed: 'Pruning Audit',
              unitRef: 'unit-4',
              explanation:
                'Alpha-Beta evaluates **14 of 21 leaves** and prunes **7 leaves** across 3 cutoffs (note: none of the cutoffs are boundary equalities, so strict and non-strict inequalities yield the exact same pruning on Figure 1).',
              table: {
                caption: 'All Alpha-Beta cutoffs in Figure 1',
                headers: ['#', 'Cutoff Node', 'Type', 'Condition', 'Pruned Nodes / Leaves'],
                rows: [
                  ['1', '$D_3$ (MIN)', '$\\alpha$-cutoff', '$\\alpha=22 \\ge \\beta=21$', '$L_6(10)$ (1 leaf)'],
                  ['2', '$C_3$ (MAX)', '$\\beta$-cutoff', '$\\alpha=31 \\ge \\beta=22$', '$D_5, D_6 \\to L_9(82), L_{10}(65), L_{11}(53), L_{12}(39), L_{13}(47)$ (5 leaves)'],
                  ['3', '$D_{10}$ (MIN)', '$\\alpha$-cutoff', '$\\alpha=41 \\ge \\beta=14$', '$L_{21}(45)$ (1 leaf)'],
                ],
              },
              diagram: `                                A [v=41, a=41, b=+inf]
                     _____________________|_____________________
                    |                                           |
          B1 [v=22, a=-inf, b=22]                    B2 [v=41, a=22, b=41]
        ____________|____________                       ________|________
       |            |            |                     |                 |
   C1[v=61]     C2[v=22]     C3[v=31*]             C4[v=47]          C5[v=41]
       |          __|__       ___|___               __|__             __|__
       |         |     |     |   |   |             |     |           |     |
    D1[61]    D2[22] D3[21] D4  [X] [X]         D7[1]  D8[47]     D9[41] D10[14]
     /  \\      /  \\   / \\  [31] D5  D6           / \\    /  \\       /  \\   /  \\
    92  61    22  59 21 [X] / \\  |   |          36  1  47  78     55  41 14  [X]
                       (10)64 31 |  [X]                                      (45)
                                [X] (39,47)
                             (82,65,53)        *C3 returns 31 early (beta-cutoff)`,
              result: 'Expected utility $= 41$; optimal move $= B_2$; **14/21** leaves visited, **7** leaves pruned.',
            },
          ],
          finalAnswer:
            'Alpha-Beta returns the same expected utility **$41$** (optimal move: right branch **$B_2$**), evaluating **14/21 leaves** and pruning **7 leaves** via 3 cutoffs: (1) $\\alpha$-cutoff at $D_3$ pruning $L_6(10)$; (2) $\\beta$-cutoff at $C_3$ pruning $D_5$ and $D_6$ ($82, 65, 53, 39, 47$); (3) $\\alpha$-cutoff at $D_{10}$ pruning $L_{21}(45)$.',
        },
      ],
    },
    {
      id: 'ab2021-p2',
      number: 'Problem 2',
      title: 'Adversarial Search Tree — Figure 2 (Minimax & Full (α, β, v) Message Trace)',
      topics: ['Minimax', 'Alpha-Beta Pruning', 'Message Trace'],
      unitIds: ['unit-4'],
      statement:
        'Consider the adversarial search tree shown in Figure 2, where the root node corresponds to **MAX**. Apply the **Minimax** algorithm and **Minimax with Alpha-Beta pruning**. Show the result clearly, **including the messages $(\\alpha, \\beta, v)$ between nodes**, the expected utility, and the pruning that has been carried out.\n\nWe label the nodes top-to-bottom, left-to-right: root $A$ (MAX, depth 0), $B_1, B_2, B_3$ (MIN, depth 1), $C_1\\text{--}C_6$ (MAX, depth 2), $D_1\\text{--}D_{12}$ (MIN, depth 3), and leaves $L_1\\text{--}L_{23}$ (depth 4).',
      figures: [
        {
          src: '/figures/exercises/prac_alphabeta_fig2.png',
          caption: 'Figure 2 (rotated upright): Adversarial search tree with 3 root branches and 23 leaves.',
        },
      ],
      subQuestions: [
        {
          id: 'ab2021-p2-a',
          label: '(a) Standard Minimax Algorithm',
          prompt:
            'Compute the exact Minimax values at every node of Figure 2 and find the expected utility and optimal move at the root.',
          steps: [
            {
              title: 'Bottom-Up Minimax Across All Four Plies',
              methodUsed: 'Minimax',
              unitRef: 'unit-4',
              formula: 'v(\\text{MAX}) = \\max_c v(c), \\qquad v(\\text{MIN}) = \\min_c v(c)',
              explanation:
                'Note that $D_{12}$ (the rightmost depth-3 MIN node) has only **1 leaf child**, $L_{23}(58)$, while $D_1\\text{--}D_{11}$ each have 2 leaves.',
              calculation:
                '- **Depth 3 (MIN):**\n  - $D_1 = \\min(92, 61) = 61$, $D_2 = \\min(53, 59) = 53$\n  - $D_3 = \\min(21, 64) = 21$, $D_4 = \\min(57, 82) = 57$\n  - $D_5 = \\min(65, 53) = 53$, $D_6 = \\min(39, 47) = 39$\n  - $D_7 = \\min(36, 1) = 1$, $D_8 = \\min(47, 78) = 47$\n  - $D_9 = \\min(55, 41) = 41$, $D_{10} = \\min(15, 90) = 15$\n  - $D_{11} = \\min(14, 45) = 14$, $D_{12} = \\min(58) = 58$\n- **Depth 2 (MAX):**\n  - $C_1 = \\max(61, 53) = 61$, $C_2 = \\max(21, 57) = 57$\n  - $C_3 = \\max(53, 39) = 53$, $C_4 = \\max(1, 47) = 47$\n  - $C_5 = \\max(41, 15) = 41$, $C_6 = \\max(14, 58) = 58$\n- **Depth 1 (MIN):**\n  - $B_1 = \\min(61, 57) = 57$, $B_2 = \\min(53, 47) = 47$, $B_3 = \\min(41, 58) = 41$\n- **Depth 0 (MAX Root):**\n  - $A = \\max(57, 47, 41) = \\mathbf{57}$ (left branch **$B_1$**).',
              diagram: `                                    A [MAX = 57]
                 ________________________|________________________
                |                        |                        |
           B1 [MIN=57]              B2 [MIN=47]              B3 [MIN=41]
          ______|______            ______|______            ______|______
         |             |          |             |          |             |
      C1[61]        C2[57]     C3[53]        C4[47]     C5[41]        C6[58]
       __|__         __|__      __|__         __|__      __|__         __|__
      |     |       |     |    |     |       |     |    |     |       |     |
   D1[61] D2[53] D3[21] D4[57] D5[53] D6[39] D7[1] D8[47] D9[41] D10[15] D11[14] D12[58]
    / \\    / \\    / \\    / \\    / \\    / \\    / \\   / \\    / \\    / \\     / \\     |
   92 61  53 59  21 64  57 82  65 53  39 47  36 1  47 78  55 41  15 90   14 45   58`,
              result: 'Expected utility $= 57$; optimal move $= B_1$; principal variation $A \\to B_1 \\to C_2 \\to D_4 \\to L_7(57)$.',
            },
          ],
          finalAnswer:
            'Under standard Minimax (evaluating all 23 leaves), the expected utility at root $A$ is **$57$**, achieved by choosing the **left branch ($B_1$)** along $A \\to B_1 \\to C_2 \\to D_4 \\to 57$.',
        },
        {
          id: 'ab2021-p2-b',
          label: '(b) Alpha-Beta Pruning with Complete (α, β, v) Message Trace',
          prompt:
            'Trace Alpha-Beta pruning left-to-right on Figure 2, showing every call message $(\\alpha, \\beta)$ passed down, every value $v$ returned up, and every pruned branch.',
          steps: [
            {
              title: 'Subtree B1: Establishing Root Lower Bound α = 57',
              methodUsed: 'Alpha-Beta Message Trace',
              unitRef: 'unit-4',
              explanation:
                'Root $A$ initiates `Min-Value(B1, -∞, +∞)`. Inside $B_1$, $C_1$ sets $\\alpha = 61$ which causes an $\\alpha$-cutoff at $D_2$, and $C_2$ completes cleanly to return $57$ to $B_1$ and $A$.',
              table: {
                caption: 'Recursive call/return messages in subtree B1',
                headers: ['Step', 'Call / Return Message', 'Local State After Step', 'Action / Pruning'],
                rows: [
                  ['1', '$A \\to B_1 \\to C_1 \\to D_1$: $(\\alpha=-\\infty, \\beta=+\\infty)$', '$D_1$: reads $L_1=92$ ($\\beta=92$), $L_2=61$ ($\\beta=61$)', '$D_1$ returns $v=61$ to $C_1$'],
                  ['2', '$C_1$ receives $v=61$', '$C_1$: $v=61,\\; \\alpha=61,\\; \\beta=+\\infty$', 'Calls $D_2(\\alpha=61, \\beta=+\\infty)$'],
                  ['3', '$D_2$ reads $L_3=53$', '$D_2$: $v=53,\\; \\alpha=61,\\; \\beta=53$', '**$\\alpha=61 \\ge \\beta=53 \\implies$ PRUNE $L_4(59)$**; returns $v=53$'],
                  ['4', '$C_1$ finishes $\\to B_1$', '$C_1$ returns $v=61$; $B_1$: $v=61, \\beta=61$', 'Calls $C_2(\\alpha=-\\infty, \\beta=61)$'],
                  ['5', '$C_2 \\to D_3(-\\infty, 61)$', '$D_3$: reads $L_5=21$ ($\\beta=21$), $L_6=64$', '$D_3$ returns $v=21$; $C_2$: $v=21, \\alpha=21$'],
                  ['6', '$C_2 \\to D_4(21, 61)$', '$D_4$: reads $L_7=57$ ($\\beta=57$), $L_8=82$', '$D_4$ returns $v=57$; $C_2$: $v=57, \\alpha=57 < 61$'],
                  ['7', '$C_2 \\to B_1 \\to A$', '$B_1$ returns $v=57$; $A$: $v=57, \\mathbf{\\alpha=57}, \\beta=+\\infty$', 'MAX now guarantees $\\ge 57$'],
                ],
              },
              result: 'Subtree $B_1$ returns $v=57$ (setting root $\\alpha=57$) and prunes 1 leaf: $L_4(59)$.',
            },
            {
              title: 'Subtree B2: Deep Cutoffs at D6 and B2 (Pruning C4)',
              methodUsed: 'Alpha-Beta Message Trace',
              unitRef: 'unit-4',
              explanation:
                'Now $A$ passes $\\alpha = 57$ down into $B_2(57, +\\infty)$. Because every node in $C_3$ yields at most $53 < 57$, $B_2$ immediately prunes the entire $C_4$ subtree!',
              table: {
                caption: 'Recursive call/return messages in subtree B2',
                headers: ['Step', 'Call / Return Message', 'Local State After Step', 'Action / Pruning'],
                rows: [
                  ['8', '$A \\to B_2 \\to C_3 \\to D_5$: $(\\alpha=57, \\beta=+\\infty)$', '$D_5$: reads $L_9=65$ ($\\beta=65$), $L_{10}=53$ ($\\beta=53$)', '$\\alpha \\ge \\beta$ at last child of $D_5$; returns $v=53$'],
                  ['9', '$C_3$ receives $v=53$', '$C_3$: $v=53,\\; \\alpha=\\max(57,53)=57,\\; \\beta=+\\infty$', 'Calls $D_6(\\alpha=57, \\beta=+\\infty)$'],
                  ['10', '$D_6$ reads $L_{11}=39$', '$D_6$: $v=39,\\; \\alpha=57,\\; \\beta=39$', '**$\\alpha=57 \\ge \\beta=39 \\implies$ PRUNE $L_{12}(47)$**; returns $v=39$'],
                  ['11', '$C_3$ returns $v=53$ to $B_2$', '$B_2$: $v=53,\\; \\alpha=57,\\; \\beta=53$', '**$\\alpha=57 \\ge \\beta=53 \\implies$ PRUNE $C_4$** ($L_{13}\\text{--}L_{16}$); returns $53$'],
                  ['12', '$A$ receives $v=53$ from $B_2$', '$A$: $v=\\max(57,53)=57,\\; \\alpha=57$', 'Calls $B_3(\\alpha=57, \\beta=+\\infty)$'],
                ],
              },
              result: 'Subtree $B_2$ prunes 5 leaves ($L_{12}$ plus all 4 leaves under $C_4$).',
            },
            {
              title: 'Subtree B3: Cutoffs at D9, D10, and B3 (Pruning C6)',
              methodUsed: 'Alpha-Beta Message Trace',
              unitRef: 'unit-4',
              explanation:
                'Finally, $A$ calls $B_3(57, +\\infty)$. Notice an illuminating Alpha-Beta subtlety here: $D_9$ cuts off immediately on $L_{17}=55$ and returns $55$ (instead of its exact Minimax value $41$), so $C_5$ returns the upper bound $55$. Because $55 \\le \\alpha = 57$ still holds, $B_3$ prunes the entire $C_6$ subtree without loss of optimality!',
              table: {
                caption: 'Recursive call/return messages in subtree B3',
                headers: ['Step', 'Call / Return Message', 'Local State After Step', 'Action / Pruning'],
                rows: [
                  ['13', '$A \\to B_3 \\to C_5 \\to D_9$: $(\\alpha=57, \\beta=+\\infty)$', '$D_9$: reads $L_{17}=55 \\implies v=55, \\beta=55$', '**$\\alpha=57 \\ge \\beta=55 \\implies$ PRUNE $L_{18}(41)$**; returns $v=55$'],
                  ['14', '$C_5$ receives $v=55$', '$C_5$: $v=55,\\; \\alpha=\\max(57,55)=57,\\; \\beta=+\\infty$', 'Calls $D_{10}(\\alpha=57, \\beta=+\\infty)$'],
                  ['15', '$D_{10}$ reads $L_{19}=15$', '$D_{10}$: $v=15,\\; \\alpha=57,\\; \\beta=15$', '**$\\alpha=57 \\ge \\beta=15 \\implies$ PRUNE $L_{20}(90)$**; returns $v=15$'],
                  ['16', '$C_5$ returns $v=55$ to $B_3$', '$B_3$: $v=55,\\; \\alpha=57,\\; \\beta=55$', '**$\\alpha=57 \\ge \\beta=55 \\implies$ PRUNE $C_6$** ($L_{21}\\text{--}L_{23}$); returns $55$'],
                  ['17', '$A$ receives $v=55$ from $B_3$', '$A$: $v=\\max(57,55)=\\mathbf{57},\\; \\alpha=57$', 'Search complete; choose **$B_1$**'],
                ],
              },
              result: 'Subtree $B_3$ prunes 5 leaves ($L_{18}, L_{20}$, and all 3 leaves under $C_6$).',
            },
            {
              title: 'Summary of All 6 Cutoffs & Annotated Alpha-Beta Tree',
              methodUsed: 'Pruning Audit',
              unitRef: 'unit-4',
              explanation:
                'Every single cutoff in Figure 2 is an **$\\alpha$-cutoff at a MIN node**, eliminating **11 of 23 leaves** (almost half the tree, visiting only **12 leaves**).',
              table: {
                caption: 'Complete list of Alpha-Beta cutoffs in Figure 2',
                headers: ['#', 'Cutoff Node', 'Type', 'Condition', 'Pruned Nodes / Leaves'],
                rows: [
                  ['1', '$D_2$ (MIN)', '$\\alpha$-cutoff', '$\\alpha=61 \\ge \\beta=53$', '$L_4(59)$ (1 leaf)'],
                  ['2', '$D_6$ (MIN)', '$\\alpha$-cutoff', '$\\alpha=57 \\ge \\beta=39$', '$L_{12}(47)$ (1 leaf)'],
                  ['3', '$B_2$ (MIN)', '$\\alpha$-cutoff', '$\\alpha=57 \\ge \\beta=53$', '$C_4 \\to D_7, D_8 \\to L_{13}(36), L_{14}(1), L_{15}(47), L_{16}(78)$ (4 leaves)'],
                  ['4', '$D_9$ (MIN)', '$\\alpha$-cutoff', '$\\alpha=57 \\ge \\beta=55$', '$L_{18}(41)$ (1 leaf)'],
                  ['5', '$D_{10}$ (MIN)', '$\\alpha$-cutoff', '$\\alpha=57 \\ge \\beta=15$', '$L_{20}(90)$ (1 leaf)'],
                  ['6', '$B_3$ (MIN)', '$\\alpha$-cutoff', '$\\alpha=57 \\ge \\beta=55$', '$C_6 \\to D_{11}, D_{12} \\to L_{21}(14), L_{22}(45), L_{23}(58)$ (3 leaves)'],
                ],
              },
              diagram: `                               A [v=57, a=57, b=+inf]
                  _______________________|_______________________
                 |                       |                       |
         B1 [v=57, b=57]         B2 [v=53, a=57>=b=53]   B3 [v=55, a=57>=b=55]
          _______|_______           _____|_____             _____|_____
         |               |         |           |           |           |
      C1[61]          C2[57]    C3[53]       [X] C4     C5[55*]      [X] C6
       __|__           __|__     __|__       (36,1,      __|__       (14,45,
      |     |         |     |   |     |       47,78)    |     |        58)
   D1[61] D2[53]   D3[21] D4  D5[53] D6[39]          D9[55] D10[15]
    / \\    /  \\     / \\  [57]  / \\    /  \\            /  \\    /  \\
   92 61  53  [X]  21 64 / \\  65 53  39  [X]         55  [X] 15  [X]
              (59)      57 82            (47)            (41)    (90)
   *C5 returns upper bound 55 (still <= a=57, so B3 prunes C6 safely)`,
              result: 'Expected utility $= 57$; optimal action $= B_1$; **12/23** leaves evaluated, **11** leaves pruned.',
            },
          ],
          finalAnswer:
            'Alpha-Beta returns the expected utility **$57$** and selects the **left branch ($B_1$)**, evaluating only **12/23 leaves** and pruning **11 leaves** via 6 $\\alpha$-cutoffs: $L_4(59)$ at $D_2$, $L_{12}(47)$ at $D_6$, the entire $C_4$ subtree $(36, 1, 47, 78)$ at $B_2$, $L_{18}(41)$ at $D_9$, $L_{20}(90)$ at $D_{10}$, and the entire $C_6$ subtree $(14, 45, 58)$ at $B_3$.',
        },
      ],
    },
  ],
};

// ============================================================================
// 2. PRACTICE PROBLEMS: MACHINE LEARNING & DECISION TREES (2020/2021)
// ============================================================================

const EX_ML_2021: ProblemCollection = {
  id: 'ex-ml-2021',
  kind: 'exercise',
  title: 'Practice Problems: Machine Learning & Decision Trees (Lessons 10 & 11)',
  subtitle: 'Greedy Classification-Error Trees & Laplace Pruning (2020/2021)',
  year: '2020/2021',
  sourceFile: 'ProblemsMachineLearning-English-SSII_20-21.pdf',
  description:
    'Two 16-instance supervised classification datasets (Alarm System and Crop Irrigation) solved with the UCLM Lesson 10 greedy Classification-Error tree induction algorithm (`ConstructTree`) and bottom-up Laplace error sub-tree replacement pruning.',
  problems: [
    {
      id: 'ml2021-p1',
      number: 'Problem 1',
      title: 'Alarm System Dataset — Decision Tree Induction & Laplace Pruning',
      topics: ['Decision Trees', 'Classification Error', 'Laplace Pruning', 'ZeroR / OneR'],
      unitIds: ['unit-10'],
      statement:
        'The dataset shown in Table 1 contains 16 registered alarm incidents with attributes **Time** $\\in \\{\\text{Morning, Afternoon, Evening}\\}$, **Where** $\\in \\{\\text{Indoor, Outdoor}\\}$, **Motion** $\\in \\{\\text{Low, High}\\}$, and binary class **Alarm** $\\in \\{\\text{Yes, No}\\}$ ($k = 2$). Construct the decision tree using the greedy algorithm seen in class (tie-breaking: fewer decision branches first, then alphabetical order) and then apply bottom-up Laplace pruning.',
      dataTables: [
        {
          caption: 'Table 1: Alarm system dataset (N = 16; 5 Yes, 11 No)',
          headers: ['#', 'Time', 'Where', 'Motion', 'Alarm'],
          rows: [
            ['1', 'Morning', 'Indoor', 'Low', 'No'],
            ['2', 'Morning', 'Outdoor', 'Low', 'No'],
            ['3', 'Morning', 'Outdoor', 'High', 'No'],
            ['4', 'Morning', 'Outdoor', 'Low', 'No'],
            ['5', 'Morning', 'Indoor', 'High', 'No'],
            ['6', 'Afternoon', 'Outdoor', 'Low', 'Yes'],
            ['7', 'Afternoon', 'Indoor', 'High', 'No'],
            ['8', 'Afternoon', 'Indoor', 'Low', 'No'],
            ['9', 'Afternoon', 'Indoor', 'High', 'No'],
            ['10', 'Afternoon', 'Outdoor', 'Low', 'Yes'],
            ['11', 'Afternoon', 'Indoor', 'High', 'No'],
            ['12', 'Evening', 'Outdoor', 'High', 'Yes'],
            ['13', 'Evening', 'Indoor', 'High', 'Yes'],
            ['14', 'Evening', 'Indoor', 'Low', 'No'],
            ['15', 'Evening', 'Outdoor', 'High', 'Yes'],
            ['16', 'Evening', 'Outdoor', 'Low', 'No'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'ml2021-p1-a',
          label: '(a) Greedy Decision Tree Construction',
          prompt:
            'Construct the decision tree using `ConstructTree` with the classification-error criterion. Break ties by choosing the attribute with fewer branches, then alphabetical order.',
          steps: [
            {
              title: 'Root Node Selection (N = 16: 5 Yes, 11 No)',
              methodUsed: 'ConstructTree — Classification Error',
              unitRef: 'unit-10',
              formula: '\\text{Error}(T, A_k) = \\frac{\\sum_{v \\in \\text{Val}(A_k)} \\left(|T_v| - \\max_{c} |T_{v,c}|\\right)}{|T|}',
              explanation:
                'For reference, the **ZeroR** baseline always predicts the majority class `No` with accuracy $11/16 = 68.75\\%$ (error $5/16 = 31.25\\%$). Now evaluate the classification error of all three candidate attributes on the full dataset $T$ ($|T| = 16$):',
              table: {
                caption: 'Root split evaluation across all 16 examples (also gives OneR scores)',
                headers: ['Attribute', 'Branches', 'Branch Counts (Yes, No) → Majority', 'Branch Errors', 'Total Error'],
                rows: [
                  [
                    '**Time**',
                    '3',
                    'Morning: $(0, 5) \\to \\text{No}$; Afternoon: $(2, 4) \\to \\text{No}$; Evening: $(3, 2) \\to \\text{Yes}$',
                    '$0 + 2 + 2 = 4$',
                    '**$4/16 = 25.00\\%$**',
                  ],
                  [
                    'Where',
                    '2',
                    'Indoor: $(1, 7) \\to \\text{No}$; Outdoor: $(4, 4) \\to \\text{Yes/No}$',
                    '$1 + 4 = 5$',
                    '$5/16 = 31.25\\%$',
                  ],
                  [
                    'Motion',
                    '2',
                    'Low: $(2, 6) \\to \\text{No}$; High: $(3, 5) \\to \\text{No}$',
                    '$2 + 3 = 5$',
                    '$5/16 = 31.25\\%$',
                  ],
                ],
              },
              result:
                'Select **`Time`** as the root (unique minimum error $4/16 = 25\\%$; also the OneR attribute with $12/16 = 75\\%$ accuracy). Branch `Time = Morning` (ids 1–5: 0 Yes, 5 No) is pure $\\implies$ leaf **`No` (0, 5)**.',
            },
            {
              title: 'Split Branch Time = Afternoon (N = 6: ids 6–11)',
              methodUsed: 'ConstructTree (Recursive Call)',
              unitRef: 'unit-10',
              explanation:
                'The subset $T_{\\text{Afternoon}}$ contains 6 examples (2 `Yes`: #6, #10; 4 `No`: #7, #8, #9, #11). Remaining attributes: $A = \\{\\text{Where}, \\text{Motion}\\}$.',
              table: {
                caption: 'Candidate split evaluation at Time = Afternoon (N = 6)',
                headers: ['Attribute', 'Branch Counts (Yes, No) → Majority', 'Branch Errors', 'Total Error'],
                rows: [
                  ['**Where**', 'Indoor (#7,8,9,11): $(0, 4) \\to \\text{No}$; Outdoor (#6,10): $(2, 0) \\to \\text{Yes}$', '$0 + 0 = 0$', '**$0/6 = 0\\%$**'],
                  ['Motion', 'Low (#6,8,10): $(2, 1) \\to \\text{Yes}$; High (#7,9,11): $(0, 3) \\to \\text{No}$', '$1 + 0 = 1$', '$1/6 = 16.67\\%$'],
                ],
              },
              result:
                'Select **`Where`** ($0\\%$ error). Both branches are pure: `Where = Indoor` $\\to$ leaf **`No` (0, 4)**, `Where = Outdoor` $\\to$ leaf **`Yes` (2, 0)**.',
            },
            {
              title: 'Split Branch Time = Evening (N = 5: ids 12–16)',
              methodUsed: 'ConstructTree (Recursive Call)',
              unitRef: 'unit-10',
              explanation:
                'The subset $T_{\\text{Evening}}$ contains 5 examples (3 `Yes`: #12, #13, #15; 2 `No`: #14, #16). Remaining attributes: $A = \\{\\text{Where}, \\text{Motion}\\}$.',
              table: {
                caption: 'Candidate split evaluation at Time = Evening (N = 5)',
                headers: ['Attribute', 'Branch Counts (Yes, No) → Majority', 'Branch Errors', 'Total Error'],
                rows: [
                  ['Where', 'Indoor (#13,14): $(1, 1) \\to \\text{Yes/No}$; Outdoor (#12,15,16): $(2, 1) \\to \\text{Yes}$', '$1 + 1 = 2$', '$2/5 = 40.0\\%$'],
                  ['**Motion**', 'Low (#14,16): $(0, 2) \\to \\text{No}$; High (#12,13,15): $(3, 0) \\to \\text{Yes}$', '$0 + 0 = 0$', '**$0/5 = 0\\%$**'],
                ],
              },
              result:
                'Select **`Motion`** ($0\\%$ error). Both branches are pure: `Motion = Low` $\\to$ leaf **`No` (0, 2)**, `Motion = High` $\\to$ leaf **`Yes` (3, 0)**.',
            },
            {
              title: 'Complete Unpruned Decision Tree',
              methodUsed: 'Decision Tree Representation',
              unitRef: 'unit-10',
              explanation:
                'All 5 leaves are pure, giving a consistent hypothesis with **$0\\%$ training error** ($16/16$ correct). Leaf counts are written `(#Yes, #No)` following Lesson 10 Slides 39–41.',
              diagram: `                         [Time] (5 Yes, 11 No)
              _____________________|_____________________
             |                     |                     |
         Morning               Afternoon              Evening
             |                     |                     |
       Leaf: No (0, 5)      [Where] (2, 4)        [Motion] (3, 2)
                              _____|_____           _____|_____
                             |           |         |           |
                          Indoor      Outdoor     Low         High
                             |           |         |           |
                         No (0, 4)  Yes (2, 0) No (0, 2)  Yes (3, 0)`,
              result: '3 internal nodes, 5 pure leaves, 100% training accuracy (0 errors).',
            },
          ],
          finalAnswer:
            'Root = **`Time`**: `Morning` $\\to$ **`No`** $(0,5)$; `Afternoon` $\\to$ split on **`Where`** (`Indoor` $\\to$ **`No`** $(0,4)$, `Outdoor` $\\to$ **`Yes`** $(2,0)$); `Evening` $\\to$ split on **`Motion`** (`Low` $\\to$ **`No`** $(0,2)$, `High` $\\to$ **`Yes`** $(3,0)$). Training error $= 0/16 = 0\\%$.',
        },
        {
          id: 'ml2021-p1-b',
          label: '(b) Bottom-Up Laplace Pruning',
          prompt:
            'Apply post-pruning (sub-tree replacement with Laplace error estimation, $k = 2$) bottom-up from the deepest sub-trees to the root.',
          steps: [
            {
              title: 'Evaluate Deepest Sub-Tree #1: Time = Afternoon (Where)',
              methodUsed: 'Laplace Sub-Tree Replacement',
              unitRef: 'unit-10',
              formula: 'E_{\\text{leaf}}(\\text{Node}) = \\frac{N - n + k - 1}{N + k}, \\qquad E_{\\text{sub-tree}}(u) = \\sum_{j} \\frac{N_j}{N_u} E(j), \\qquad \\text{Prune iff } E_{\\text{leaf}} \\le E_{\\text{sub-tree}}',
              explanation:
                'With $k = 2$ classes (`Yes`, `No`), the formula simplifies to $E_{\\text{leaf}} = \\frac{N - n + 1}{N + 2}$. First check the sub-tree rooted at `Where` under `Time = Afternoon` ($N = 6$: 2 Yes, 4 No):',
              calculation:
                '- Leaf `Indoor` $(0, 4)$: $N=4, n=4 \\implies E_{\\text{leaf}} = \\frac{4 - 4 + 1}{4 + 2} = \\frac{1}{6} \\approx 0.1667$.\n- Leaf `Outdoor` $(2, 0)$: $N=2, n=2 \\implies E_{\\text{leaf}} = \\frac{2 - 2 + 1}{2 + 2} = \\frac{1}{4} = 0.2500$.\n- Backed-up sub-tree error:\n  $$E_{\\text{sub-tree}}(\\text{Where}) = \\frac{4}{6}\\cdot\\frac{1}{6} + \\frac{2}{6}\\cdot\\frac{1}{4} = \\frac{4}{36} + \\frac{3}{36} = \\frac{7}{36} \\approx 0.1944$$\n- Collapsed leaf `No` $(2, 4)$ ($N=6, n=4$):\n  $$E_{\\text{leaf}}(\\text{Afternoon}) = \\frac{6 - 4 + 1}{6 + 2} = \\frac{3}{8} = 0.3750$$\n- Comparison: $E_{\\text{leaf}} = 0.3750 > 0.1944 = E_{\\text{sub-tree}} \\implies$ **DO NOT PRUNE**.',
              result: 'KEEP sub-tree `Where` under `Time = Afternoon` ($E = 7/36 \\approx 0.1944$).',
            },
            {
              title: 'Evaluate Deepest Sub-Tree #2: Time = Evening (Motion)',
              methodUsed: 'Laplace Sub-Tree Replacement',
              unitRef: 'unit-10',
              explanation:
                'Next check the sub-tree rooted at `Motion` under `Time = Evening` ($N = 5$: 3 Yes, 2 No):',
              calculation:
                '- Leaf `Low` $(0, 2)$: $N=2, n=2 \\implies E_{\\text{leaf}} = \\frac{2 - 2 + 1}{2 + 2} = \\frac{1}{4} = 0.2500$.\n- Leaf `High` $(3, 0)$: $N=3, n=3 \\implies E_{\\text{leaf}} = \\frac{3 - 3 + 1}{3 + 2} = \\frac{1}{5} = 0.2000$.\n- Backed-up sub-tree error:\n  $$E_{\\text{sub-tree}}(\\text{Motion}) = \\frac{2}{5}\\cdot\\frac{1}{4} + \\frac{3}{5}\\cdot\\frac{1}{5} = \\frac{1}{10} + \\frac{3}{25} = \\frac{11}{50} = 0.2200$$\n- Collapsed leaf `Yes` $(3, 2)$ ($N=5, n=3$):\n  $$E_{\\text{leaf}}(\\text{Evening}) = \\frac{5 - 3 + 1}{5 + 2} = \\frac{3}{7} \\approx 0.4286$$\n- Comparison: $E_{\\text{leaf}} = 0.4286 > 0.2200 = E_{\\text{sub-tree}} \\implies$ **DO NOT PRUNE**.',
              result: 'KEEP sub-tree `Motion` under `Time = Evening` ($E = 11/50 = 0.2200$).',
            },
            {
              title: 'Evaluate Root Sub-Tree: Time (N = 16)',
              methodUsed: 'Laplace Sub-Tree Replacement',
              unitRef: 'unit-10',
              explanation:
                'Finally, move up to the root `Time` ($N = 16$: 5 Yes, 11 No), using the retained errors of its three children:',
              calculation:
                '- Leaf `Morning` $(0, 5)$: $E_{\\text{leaf}} = \\frac{5 - 5 + 1}{5 + 2} = \\frac{1}{7} \\approx 0.1429$.\n- Kept sub-tree `Afternoon`: $E = \\frac{7}{36} \\approx 0.1944$ ($N=6$).\n- Kept sub-tree `Evening`: $E = \\frac{11}{50} = 0.2200$ ($N=5$).\n- Backed-up root error:\n  $$E_{\\text{sub-tree}}(\\text{Time}) = \\frac{5}{16}\\cdot\\frac{1}{7} + \\frac{6}{16}\\cdot\\frac{7}{36} + \\frac{5}{16}\\cdot\\frac{11}{50} = \\frac{5}{112} + \\frac{7}{96} + \\frac{11}{160} = \\frac{313}{1680} \\approx 0.1863$$\n- Collapsed root leaf `No` $(5, 11)$ ($N=16, n=11$):\n  $$E_{\\text{leaf}}(\\text{Root}) = \\frac{16 - 11 + 1}{16 + 2} = \\frac{6}{18} = \\frac{1}{3} \\approx 0.3333$$\n- Comparison: $E_{\\text{leaf}} = 0.3333 > 0.1863 = E_{\\text{sub-tree}} \\implies$ **DO NOT PRUNE**.',
              table: {
                caption: 'Summary of bottom-up Laplace pruning decisions (Problem 1)',
                headers: ['Sub-Tree', '$N$', '$E_{\\text{sub-tree}}$', '$E_{\\text{leaf}}$', 'Decision'],
                rows: [
                  ['`Time = Afternoon` (`Where`)', '6', '$7/36 \\approx 0.1944$', '$3/8 = 0.3750$', '**KEEP**'],
                  ['`Time = Evening` (`Motion`)', '5', '$11/50 = 0.2200$', '$3/7 \\approx 0.4286$', '**KEEP**'],
                  ['Root (`Time`)', '16', '$313/1680 \\approx 0.1863$', '$1/3 \\approx 0.3333$', '**KEEP**'],
                ],
              },
              result: 'No sub-tree is pruned; the final tree is identical to the unpruned tree.',
            },
          ],
          finalAnswer:
            '**No sub-trees are pruned.** At every internal node, collapsing into a leaf increases the Laplace error estimate: `Afternoon/Where` ($0.3750 > 0.1944$), `Evening/Motion` ($0.4286 > 0.2200$), and Root `Time` ($0.3333 > 0.1863$). The complete 5-leaf tree is retained with overall Laplace error $313/1680 \\approx 0.1863$.',
        },
      ],
    },
    {
      id: 'ml2021-p2',
      number: 'Problem 2',
      title: 'Irrigation System Dataset — Decision Tree Induction & Pruning Deepest Sub-Trees',
      topics: ['Decision Trees', 'Classification Error', 'Contradictory Examples', 'Laplace Pruning'],
      unitIds: ['unit-10'],
      statement:
        'An irrigation company gathered the 16-instance dataset in Table 2 with attributes **Cereal** $\\in \\{\\text{Oats, Wheat}\\}$, **Time** $\\in \\{\\text{Tarde, Night}\\}$ *(note: the table prints the Spanish word `Tarde` where the prose says `Day`; we keep `Tarde` to match Table 2)*, **Height** $\\in \\{\\text{Short, Tall}\\}$, and binary class **Watering** $\\in \\{\\text{Yes, No}\\}$ ($k = 2$). Construct the decision tree using the greedy algorithm seen in class (tie-breaking: fewer branches, then alphabetical order) and apply Laplace pruning to the two sub-trees with highest depth.\n\n**Important data observation:** Notice that Table 2 contains **contradictory examples** — rows #1 & #2 (`Oats, Tarde, Short` $\\to$ `No` vs. `Yes`) and row #7 vs. rows #10, #11, #13, #16 (`Wheat, Tarde, Tall` $\\to$ `Yes` vs. `No`). Therefore, no consistent ($0\\%$ training error) tree exists (minimum possible training error is $2/16 = 12.5\\%$).',
      dataTables: [
        {
          caption: 'Table 2: Irrigation system dataset (N = 16; 11 Yes, 5 No)',
          headers: ['#', 'Cereal', 'Time', 'Height', 'Watering'],
          rows: [
            ['1', 'Oats', 'Tarde', 'Short', 'No'],
            ['2', 'Oats', 'Tarde', 'Short', 'Yes'],
            ['3', 'Oats', 'Night', 'Tall', 'Yes'],
            ['4', 'Oats', 'Night', 'Tall', 'Yes'],
            ['5', 'Oats', 'Night', 'Short', 'Yes'],
            ['6', 'Oats', 'Night', 'Short', 'Yes'],
            ['7', 'Wheat', 'Tarde', 'Tall', 'Yes'],
            ['8', 'Wheat', 'Night', 'Short', 'Yes'],
            ['9', 'Wheat', 'Night', 'Short', 'Yes'],
            ['10', 'Wheat', 'Tarde', 'Tall', 'No'],
            ['11', 'Wheat', 'Tarde', 'Tall', 'No'],
            ['12', 'Wheat', 'Tarde', 'Short', 'Yes'],
            ['13', 'Wheat', 'Tarde', 'Tall', 'No'],
            ['14', 'Wheat', 'Night', 'Tall', 'Yes'],
            ['15', 'Wheat', 'Night', 'Short', 'Yes'],
            ['16', 'Wheat', 'Tarde', 'Tall', 'No'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'ml2021-p2-a',
          label: '(a) Greedy Decision Tree Construction',
          prompt:
            'Construct the full decision tree using `ConstructTree` (Classification Error; tie-breaking by fewer branches, then alphabetical order).',
          steps: [
            {
              title: 'Root Node Selection (N = 16: 11 Yes, 5 No)',
              methodUsed: 'ConstructTree — Classification Error',
              unitRef: 'unit-10',
              explanation:
                'ZeroR predicts `Yes` with accuracy $11/16 = 68.75\\%$ (error $5/16$). Evaluate all three binary attributes on $T$ ($|T| = 16$):',
              table: {
                caption: 'Root split evaluation across all 16 examples (also OneR scores)',
                headers: ['Attribute', 'Branches', 'Branch Counts (Yes, No) → Majority', 'Branch Errors', 'Total Error'],
                rows: [
                  ['Cereal', '2', 'Oats: $(5, 1) \\to \\text{Yes}$; Wheat: $(6, 4) \\to \\text{Yes}$', '$1 + 4 = 5$', '$5/16 = 31.25\\%$'],
                  ['**Time**', '2', 'Tarde: $(3, 5) \\to \\text{No}$; Night: $(8, 0) \\to \\text{Yes}$', '$3 + 0 = 3$', '**$3/16 = 18.75\\%$**'],
                  ['Height', '2', 'Short: $(7, 1) \\to \\text{Yes}$; Tall: $(4, 4) \\to \\text{Yes/No}$', '$1 + 4 = 5$', '$5/16 = 31.25\\%$'],
                ],
              },
              result:
                'Select **`Time`** as the root (minimum error $3/16 = 18.75\\%$; OneR accuracy $= 13/16 = 81.25\\%$). Branch `Time = Night` (ids 3,4,5,6,8,9,14,15) is pure $\\implies$ leaf **`Yes` (8, 0)**.',
            },
            {
              title: 'Split Branch Time = Tarde (N = 8: ids 1, 2, 7, 10, 11, 12, 13, 16)',
              methodUsed: 'ConstructTree (Recursive Call)',
              unitRef: 'unit-10',
              explanation:
                'The subset $T_{\\text{Tarde}}$ has 8 examples (3 `Yes`: #2, #7, #12; 5 `No`: #1, #10, #11, #13, #16). Remaining attributes: $A = \\{\\text{Cereal}, \\text{Height}\\}$.',
              table: {
                caption: 'Candidate split evaluation at Time = Tarde (N = 8)',
                headers: ['Attribute', 'Branch Counts (Yes, No) → Majority', 'Branch Errors', 'Total Error'],
                rows: [
                  ['Cereal', 'Oats (#1,2): $(1, 1) \\to \\text{Yes/No}$; Wheat (#7,10,11,12,13,16): $(2, 4) \\to \\text{No}$', '$1 + 2 = 3$', '$3/8 = 37.5\\%$'],
                  ['**Height**', 'Short (#1,2,12): $(2, 1) \\to \\text{Yes}$; Tall (#7,10,11,13,16): $(1, 4) \\to \\text{No}$', '$1 + 1 = 2$', '**$2/8 = 25.0\\%$**'],
                ],
              },
              result: 'Select **`Height`** (error $2/8 < 3/8$). Neither child branch is pure, so recurse on both with remaining attribute $A = \\{\\text{Cereal}\\}$.',
            },
            {
              title: 'Split Depth-2 Nodes on Cereal (Handling Contradictions & Empty Branch)',
              methodUsed: 'ConstructTree (Base Cases: A = ∅ & Empty Branch)',
              unitRef: 'unit-10',
              explanation:
                'Both `Height = Short` and `Height = Tall` are impure and have one remaining attribute (`Cereal`), so `ConstructTree` splits both on `Cereal` and then hits the stopping rules (`A = ∅`, pure node, and empty branch $T_i = \\emptyset$):',
              calculation:
                '1. **Node `(Time = Tarde, Height = Short)`** ($N=3$: ids 1, 2, 12; 2 `Yes`, 1 `No`) splits on **`Cereal`**:\n   - `Cereal = Oats` (ids 1, 2): $(1\\text{ Yes}, 1\\text{ No})$, $A = \\emptyset \\implies$ tied leaf **`No/Yes` (1, 1)** (1 error; either label gives identical accuracy and Laplace error).\n   - `Cereal = Wheat` (id 12): $(1\\text{ Yes}, 0\\text{ No}) \\implies$ pure leaf **`Yes` (1, 0)** (0 errors).\n2. **Node `(Time = Tarde, Height = Tall)`** ($N=5$: ids 7, 10, 11, 13, 16; 1 `Yes`, 4 `No`) splits on **`Cereal`**:\n   - `Cereal = Oats`: **$T_i = \\emptyset$ (0 examples)** $\\implies$ attach leaf labelled with the **parent node\'s majority class**: **`No` (0, 0)**.\n   - `Cereal = Wheat` (ids 7, 10, 11, 13, 16): $(1\\text{ Yes}, 4\\text{ No})$, $A = \\emptyset \\implies$ majority-class leaf **`No` (1, 4)** (1 error).',
              diagram: `                         [Time] (11 Yes, 5 No)
                      _____________|_____________
                     |                           |
                   Tarde                       Night
                     |                           |
               [Height] (3, 5)             Leaf: Yes (8, 0)
            _________|_________
           |                   |
         Short                Tall
           |                   |
     [Cereal] (2, 1)     [Cereal] (1, 4)        <-- The TWO deepest sub-trees!
       ____|____           ____|____
      |         |         |         |
     Oats     Wheat      Oats     Wheat
      |         |         |         |
   No/Yes     Yes        No        No
   (1, 1)    (1, 0)    (0, 0)    (1, 4)`,
              result: 'Full tree has 4 internal nodes, 5 leaves, and 2/16 = 12.5% training error (irreducible). Notice there are **exactly two** sub-trees at maximum depth (depth 2, both testing `Cereal`).',
            },
          ],
          finalAnswer:
            'Root = **`Time`**: `Night` $\\to$ **`Yes`** $(8,0)$; `Tarde` $\\to$ **`Height`**: (1) `Short` $\\to$ **`Cereal`** (`Oats` $\\to$ **`No/Yes`** $(1,1)$, `Wheat` $\\to$ **`Yes`** $(1,0)$); (2) `Tall` $\\to$ **`Cereal`** (`Oats` $\\to$ **`No`** $(0,0)$ empty-branch parent majority, `Wheat` $\\to$ **`No`** $(1,4)$). Training error $= 2/16 = 12.5\\%$.',
        },
        {
          id: 'ml2021-p2-b',
          label: '(b) Laplace Pruning of the Two Deepest Sub-Trees',
          prompt:
            'Apply the bottom-up Laplace pruning procedure ($k = 2$) to the two sub-trees with highest depth (the two depth-2 `Cereal` sub-trees), and verify whether pruning would continue upward.',
          steps: [
            {
              title: 'Deepest Sub-Tree #1: (Time = Tarde, Height = Short) → Cereal',
              methodUsed: 'Laplace Sub-Tree Replacement',
              unitRef: 'unit-10',
              formula: 'E_{\\text{leaf}}(\\text{Node}) = \\frac{N - n + k - 1}{N + k} = \\frac{N - n + 1}{N + 2} \\quad (k = 2)',
              explanation:
                'Evaluate the sub-tree rooted at `Cereal` under `(Time = Tarde, Height = Short)` with $N = 3$ examples (2 `Yes`, 1 `No`):',
              calculation:
                '- Leaf `Cereal = Oats` $(1, 1)$ ($N=2, n=1$): $E_{\\text{leaf}} = \\frac{2 - 1 + 1}{2 + 2} = \\frac{2}{4} = \\frac{1}{2} = 0.5000$.\n- Leaf `Cereal = Wheat` $(1, 0)$ ($N=1, n=1$): $E_{\\text{leaf}} = \\frac{1 - 1 + 1}{1 + 2} = \\frac{1}{3} \\approx 0.3333$.\n- Backed-up sub-tree error:\n  $$E_{\\text{sub-tree}} = \\frac{2}{3}\\cdot\\frac{1}{2} + \\frac{1}{3}\\cdot\\frac{1}{3} = \\frac{1}{3} + \\frac{1}{9} = \\frac{4}{9} \\approx 0.4444$$\n- Collapsed leaf `Yes` $(2, 1)$ ($N=3, n=2$):\n  $$E_{\\text{leaf}} = \\frac{3 - 2 + 1}{3 + 2} = \\frac{2}{5} = 0.4000$$\n- Comparison: $E_{\\text{leaf}} = 0.4000 \\le 0.4444 = E_{\\text{sub-tree}} \\implies$ **PRUNE!**',
              result: '**PRUNE** sub-tree `(Tarde, Short) → Cereal` and replace it with leaf **`Yes` (2, 1)** ($E = 2/5 = 0.4000$).',
            },
            {
              title: 'Deepest Sub-Tree #2: (Time = Tarde, Height = Tall) → Cereal',
              methodUsed: 'Laplace Sub-Tree Replacement',
              unitRef: 'unit-10',
              explanation:
                'Evaluate the sub-tree rooted at `Cereal` under `(Time = Tarde, Height = Tall)` with $N = 5$ examples (1 `Yes`, 4 `No`). Note that `Cereal = Oats` has $N_j = 0$, so its weight in the sub-tree sum is $0/5 = 0$:',
              calculation:
                '- Leaf `Cereal = Oats` $(0, 0)$ ($N=0$): weight $= 0/5 = 0$ (its Laplace error is $(0-0+1)/(0+2) = 1/2$, contributing $0 \\cdot 1/2 = 0$).\n- Leaf `Cereal = Wheat` $(1, 4)$ ($N=5, n=4$): $E_{\\text{leaf}} = \\frac{5 - 4 + 1}{5 + 2} = \\frac{2}{7} \\approx 0.2857$.\n- Backed-up sub-tree error:\n  $$E_{\\text{sub-tree}} = \\frac{0}{5}\\cdot\\frac{1}{2} + \\frac{5}{5}\\cdot\\frac{2}{7} = \\frac{2}{7} \\approx 0.2857$$\n- Collapsed leaf `No` $(1, 4)$ ($N=5, n=4$):\n  $$E_{\\text{leaf}} = \\frac{5 - 4 + 1}{5 + 2} = \\frac{2}{7} \\approx 0.2857$$\n- Comparison: $E_{\\text{leaf}} = \\frac{2}{7} \\le \\frac{2}{7} = E_{\\text{sub-tree}}$ (exact tie; non-strict $\\le$ prunes by Ockham\'s Razor — both branches predicted `No` anyway!) $\\implies$ **PRUNE!**',
              result: '**PRUNE** sub-tree `(Tarde, Tall) → Cereal` and replace it with leaf **`No` (1, 4)** ($E = 2/7 \\approx 0.2857$).',
            },
            {
              title: 'Higher-Level Verification & Final Pruned Tree',
              methodUsed: 'Bottom-Up Completeness Check',
              unitRef: 'unit-10',
              explanation:
                'Although part (b) only asks to apply pruning to the two deepest sub-trees, checking the remaining upper nodes confirms that **no further pruning occurs** even if bottom-up pruning continues to the root:',
              calculation:
                '- **Parent `Height` under `Time = Tarde`** ($N=8$: 3 Yes, 5 No):\n  - $E_{\\text{sub-tree}}(\\text{Height}) = \\frac{3}{8}\\cdot\\frac{2}{5} + \\frac{5}{8}\\cdot\\frac{2}{7} = \\frac{3}{20} + \\frac{5}{28} = \\frac{23}{70} \\approx 0.3286$.\n  - $E_{\\text{leaf}}(\\text{Tarde}) = \\frac{8 - 5 + 1}{8 + 2} = \\frac{4}{10} = 0.4000 > 0.3286 \\implies$ **KEEP**.\n- **Root `Time`** ($N=16$: 11 Yes, 5 No):\n  - $E_{\\text{leaf}}(\\text{Night}) = \\frac{8 - 8 + 1}{8 + 2} = \\frac{1}{10} = 0.1000$.\n  - $E_{\\text{sub-tree}}(\\text{Time}) = \\frac{8}{16}\\cdot\\frac{23}{70} + \\frac{8}{16}\\cdot\\frac{1}{10} = \\frac{3}{14} \\approx 0.2143$.\n  - $E_{\\text{leaf}}(\\text{Root}) = \\frac{16 - 11 + 1}{16 + 2} = \\frac{1}{3} \\approx 0.3333 > 0.2143 \\implies$ **KEEP**.',
              diagram: `                         [Time] (11 Yes, 5 No)
                      _____________|_____________
                     |                           |
                   Tarde                       Night
                     |                           |
               [Height] (3, 5)             Leaf: Yes (8, 0)
            _________|_________
           |                   |
         Short                Tall
           |                   |
     Leaf: Yes (2, 1)    Leaf: No (1, 4)`,
              result: 'Both deepest `Cereal` sub-trees are pruned! Final compact tree uses only `Time` and `Height` (3 leaves, same $2/16$ training error, lower Laplace error $3/14 \\approx 0.2143$).',
            },
          ],
          finalAnswer:
            '**Both deepest sub-trees (the two `Cereal` splits) are pruned**:\n1. `(Time = Tarde, Height = Short)`: $E_{\\text{leaf}} = 2/5 = 0.4000 \\le 4/9 \\approx 0.4444 = E_{\\text{sub-tree}} \\implies$ **PRUNE** to leaf **`Yes` (2, 1)**.\n2. `(Time = Tarde, Height = Tall)`: $E_{\\text{leaf}} = 2/7 \\approx 0.2857 \\le 2/7 = E_{\\text{sub-tree}} \\implies$ **PRUNE** to leaf **`No` (1, 4)**.\n\nThe resulting pruned tree has 3 leaves: `Night → Yes`, `Tarde ∧ Short → Yes`, `Tarde ∧ Tall → No` (and neither `Height` nor `Time` would be pruned above them).',
        },
      ],
    },
  ],
};

// ============================================================================
// 3. PROBLEM SHEET 1 (2017/2018) — CROSS-VERIFIED WITH SolucionesProblemasSSII.pdf
// ============================================================================

const EX_SHEET1_1718: ProblemCollection = {
  id: 'ex-sheet1-1718',
  kind: 'exercise',
  title: 'Problem Sheet 1: Uninformed & Informed Search (2017/2018)',
  subtitle: 'Search Conventions, Undirected/Directed Graphs & 2-SAT (Units 1–3)',
  year: '2017/2018',
  sourceFile: 'Sheet1.pdf',
  description:
    'Classic UCLM Problem Sheet 1 covering the official search-tree conventions (worked example), 8 uninformed search algorithms on an undirected graph, 7 uninformed/informed algorithms plus admissibility on a directed graph, and 2-SAT as state-space search. Every path and node count is verified in Python and cross-checked against `SolucionesProblemasSSII.pdf`.',
  problems: [
    {
      id: 's1-example',
      number: 'Worked Example',
      title: 'Official UCLM Search Conventions — BFS (Tree) vs. DFS (Graph)',
      topics: ['BFS', 'DFS', 'Course Conventions', 'Tree-Search vs. Graph-Search'],
      unitIds: ['unit-2'],
      statement:
        'Consider the undirected unit-cost graph with edges $\\{A\\text{-}B,\\; A\\text{-}D,\\; B\\text{-}C,\\; B\\text{-}E,\\; D\\text{-}E\\}$, initial state $A$, and goal state $E$. Solve the problem using (1) **Tree-Search BFS** and (2) **Graph-Search DFS**, reporting the solution path, cost, depth, and Generated / Explored / Expanded node counts.\n\n**Key UCLM rules illustrated here:**\n- Root has depth $0$ and index $1$ (`A1`); every generated successor gets the next consecutive integer in lexicographical order.\n- Goal test and repeated-state check both happen **upon extraction** from `open` (never at generation).\n- In DFS, successors are generated alphabetically and prepended to the front of `open` preserving alphabetical order (left-to-right recursive DFS).',
      figures: [
        {
          src: '/figures/exercises/prac_sheet1_example_graph.png',
          caption: 'Sheet 1 Worked Example: Undirected unit-cost graph (A = initial, E = final).',
        },
      ],
      subQuestions: [
        {
          id: 's1-example-a',
          label: 'Comparison: Tree-Search BFS vs. Graph-Search DFS',
          prompt: 'Trace both algorithms and compare their solution metrics.',
          steps: [
            {
              title: 'Tree-Search BFS & Graph-Search DFS Traces',
              methodUsed: 'BFS (Tree) & DFS (Graph)',
              unitRef: 'unit-2',
              explanation:
                'In **Tree-Search BFS** (`open` = FIFO), `E6` is generated when `B2` expands, but the goal test waits until `E6` is extracted after `D3`, `A4`, and `C5` are expanded. In **Graph-Search DFS** (`open` = LIFO, left-to-right), `A4` and `B7` are extracted, recognized as already in `explored`, and closed without expansion.',
              calculation:
                '- **BFS (Tree-Search):**\n  1. Expand `A1` $\\to$ `B2, D3`.\n  2. Expand `B2` $\\to$ `A4, C5, E6`.\n  3. Expand `D3` $\\to$ `A7, E8`.\n  4. Expand `A4` $\\to$ `B9, D10`.\n  5. Expand `C5` $\\to$ `B11`.\n  6. Extract **`E6`** $\\to$ **GOAL!**\n  - Explored: `A1, B2, D3, A4, C5, E6` (**6**); Expanded: `A1, B2, D3, A4, C5` (**5**); Generated: **11**.\n- **DFS (Graph-Search):**\n  1. Expand `A1` (`explored={A}`) $\\to$ prepend `B2, D3`.\n  2. Expand `B2` (`explored={A,B}`) $\\to$ prepend `A4, C5, E6`.\n  3. Extract `A4` $\\to$ already in `explored` (**closed path**, not expanded).\n  4. Expand `C5` (`explored={A,B,C}`) $\\to$ prepend `B7`.\n  5. Extract `B7` $\\to$ already in `explored` (**closed path**, not expanded).\n  6. Extract **`E6`** $\\to$ **GOAL!**\n  - Explored: `A1, B2, A4, C5, B7, E6` (**6**); Expanded: `A1, B2, C5` (**3**); Generated: **7**.',
              table: {
                caption: 'Worked Example official metrics',
                headers: ['Metric', 'BFS (Tree-Search)', 'DFS (Graph-Search)'],
                rows: [
                  ['Solution path', '$A \\to B \\to E$', '$A \\to B \\to E$'],
                  ['Solution cost / depth', '$2$ / $2$', '$2$ / $2$'],
                  ['Generated nodes', '$11$', '$7$'],
                  ['Explored nodes', '$6$', '$6$'],
                  ['Expanded nodes', '$5$', '$3$'],
                ],
              },
              result: 'Both find `A → B → E` (cost 2, depth 2); Graph-Search DFS generates 7 nodes vs. 11 for Tree-Search BFS.',
            },
          ],
          finalAnswer:
            '**BFS (Tree):** Path `ABE`, Cost 2, Depth 2, Generated 11, Explored 6, Expanded 5. **DFS (Graph):** Path `ABE`, Cost 2, Depth 2, Generated 7, Explored 6, Expanded 3.',
        },
      ],
    },
    {
      id: 's1-p1',
      number: 'Exercise 1',
      title: 'Uninformed Search Strategies on an Undirected Graph (8 Algorithms)',
      topics: ['DFS', 'BFS', 'IDS', 'UCS', 'Tree-Search vs. Graph-Search'],
      unitIds: ['unit-2'],
      crossRef: 'Cross-verified against SolucionesProblemasSSII.pdf (Hoja 1, Ejercicio 1, pp. 1–4).',
      statement:
        'The table below represents an **undirected (non-directed) graph**, with initial state **$A$** and goal state **$E$**. Solve the uninformed search problem with all 8 combinations — Tree/Graph DFS, Tree/Graph BFS, Tree/Graph IDS, and Tree/Graph UCS — and compare the results.\n\n**Crucial Official Convention (`SolucionesProblemasSSII.pdf`):** Notice that the table lists *both* `(B, C, 5)` and `(C, B, 1)`. Treating every row as an undirected edge yields an **undirected multigraph** with two parallel edges between $B$ and $C$ (costs $1$ and $5$). When generating successors in lexicographical order, the smaller-cost edge to the same neighbor is generated first:\n- $A \\to B(3),\\; C(2)$\n- $B \\to A(3),\\; C(1),\\; C(5),\\; D(3),\\; E(8)$\n- $C \\to A(2),\\; B(1),\\; B(5),\\; D(5),\\; E(11)$\n- $D \\to B(3),\\; C(5),\\; E(5)$\n- $E \\to B(8),\\; C(11),\\; D(5)$',
      dataTables: [
        {
          caption: 'Exercise 1 undirected edge table (each row is bidirectional)',
          headers: ['Tail', 'Head', 'Cost'],
          rows: [
            ['A', 'B', '3'],
            ['A', 'C', '2'],
            ['B', 'C', '5'],
            ['B', 'D', '3'],
            ['C', 'B', '1'],
            ['C', 'D', '5'],
            ['C', 'E', '11'],
            ['D', 'E', '5'],
            ['E', 'B', '8'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 's1-p1-a',
          label: '(a) Tree-Based Depth-First Search (DFS-Tree)',
          prompt: 'Solve using Tree-Search DFS.',
          steps: [
            {
              title: 'Trace Left-to-Right DFS Without Repeated-State Checking',
              methodUsed: 'DFS (Tree-Search)',
              unitRef: 'unit-2',
              explanation:
                'Tree-Search keeps no `explored` set. Because $A$ and $B$ are connected by an undirected edge and are each other\'s lexicographically first neighbor, DFS alternates forever between $A$ and $B$:',
              diagram: `A1(g=0)
 ├── B2(g=3)
 │    ├── A4(g=6)
 │    │    ├── B9(g=9)
 │    │    │    ├── A11(g=12) -> B16(g=15) -> ...  (INFINITE LOOP!)
 │    │    │    └── ...
 │    │    └── C10(g=8)
 │    ├── C5(g=4), C6(g=8), D7(g=6), E8(g=11)
 └── C3(g=2)`,
              result: 'Enters the infinite cycle $A \\to B \\to A \\to B \\to \\dots$; **no solution found** (DFS Tree-Search is incomplete on graphs with cycles).',
            },
          ],
          finalAnswer:
            '**No solution (infinite loop).** Tree-Search DFS loops indefinitely along $A_1 \\to B_2 \\to A_4 \\to B_9 \\to A_{11} \\to \\dots$ because undirected edges allow immediate backtracking without a closed set.',
        },
        {
          id: 's1-p1-b',
          label: '(b) Graph-Based Depth-First Search (DFS-Graph)',
          prompt: 'Solve using Graph-Search DFS.',
          steps: [
            {
              title: 'Trace Graph-Search DFS Step by Step',
              methodUsed: 'DFS (Graph-Search)',
              unitRef: 'unit-2',
              explanation:
                'With `explored` tracking already-expanded states, repeated states are extracted and discarded (closed paths, marked `=`). Successors are prepended to `open` preserving generation order.',
              calculation:
                '1. Extract `A1(0)` (`explored={A}`): expand $\\to$ `B2(3), C3(2)`. `open = [B2, C3]`.\n2. Extract `B2(3)` (`explored={A,B}`): expand $\\to$ `A4(6), C5(4), C6(8), D7(6), E8(11)`.\n3. Extract `A4(6)` $\\to$ $A \\in \\text{explored}$ (closed path `=`).\n4. Extract `C5(4)` (`explored={A,B,C}`): expand $\\to$ `A9(6), B10(5), B11(9), D12(9), E13(15)`.\n5. Extract `A9(6)` (`=`), `B10(5)` (`=`), `B11(9)` (`=`) — all already in `explored`.\n6. Extract `D12(9)` (`explored={A,B,C,D}`): expand $\\to$ `B14(12), C15(14), E16(14)`.\n7. Extract `B14(12)` (`=`), `C15(14)` (`=`) — already in `explored`.\n8. Extract **`E16(14)`** $\\to$ **GOAL!**',
              diagram: `A1(0)
 ├── B2(3)
 │    ├── A4(6) [=]
 │    ├── C5(4)
 │    │    ├── A9(6) [=]
 │    │    ├── B10(5) [=]
 │    │    ├── B11(9) [=]
 │    │    ├── D12(9)
 │    │    │    ├── B14(12) [=]
 │    │    │    ├── C15(14) [=]
 │    │    │    └── [E16(14)]  <-- GOAL!
 │    │    └── E13(15)
 │    ├── C6(8), D7(6), E8(11)
 └── C3(2)`,
              result: 'Path $A \\to B \\to C \\to D \\to E$, Depth $4$, Cost $14$ (suboptimal!), Gen $= 16$, Expl $= 11$, Expd $= 4$ (`A1, B2, C5, D12`).',
            },
          ],
          finalAnswer:
            'Solution: **$A \\to B \\to C \\to D \\to E$** (using the cost-1 edge $B\\text{-}C$: $3+1+5+5 = 14$). **Depth = 4, Cost = 14, Generated = 16, Explored = 11, Expanded = 4.**',
        },
        {
          id: 's1-p1-c',
          label: '(c) Tree-Based Breadth-First Search (BFS-Tree)',
          prompt: 'Solve using Tree-Search BFS.',
          steps: [
            {
              title: 'Trace FIFO Queue Level by Level (Extraction-Time Goal Test)',
              methodUsed: 'BFS (Tree-Search)',
              unitRef: 'unit-2',
              explanation:
                'Nodes are extracted in FIFO order (`1, 2, 3, 4, 5, 6, 7, 8`). Because goal testing happens upon **extraction**, nodes `A4, C5, C6, D7` are all expanded before `E8` is extracted!',
              calculation:
                '1. Expand `A1(0)` $\\to$ 2 children (`B2(3), C3(2)`) — total gen $= 3$.\n2. Expand `B2(3)` $\\to$ 5 children (`A4(6), C5(4), C6(8), D7(6), E8(11)`) — total gen $= 8$.\n3. Expand `C3(2)` $\\to$ 5 children (`A9(4), B10(3), B11(7), D12(7), E13(13)`) — total gen $= 13$.\n4. Expand `A4(6)` $\\to$ 2 children (#14–15) — total gen $= 15$.\n5. Expand `C5(4)` $\\to$ 5 children (#16–20) — total gen $= 20$.\n6. Expand `C6(8)` $\\to$ 5 children (#21–25) — total gen $= 25$.\n7. Expand `D7(6)` $\\to$ 3 children (`B26, C27, E28`) — total gen $= 28$.\n8. Extract **`E8(11)`** $\\to$ **GOAL!**',
              diagram: `Depth 0: A1(0)
Depth 1: B2(3)                          C3(2)
Depth 2: A4(6) C5(4) C6(8) D7(6) [E8(11)]  A9(4) B10(3) B11(7) D12(7) E13(13)
Depth 3: (2)   (5)   (5)   (3)  <-- 15 children generated (#14..#28) before E8 extracted!`,
              result: 'Path $A \\to B \\to E$, Depth $2$, Cost $11$, Gen $= 28$, Expl $= 8$, Expd $= 7$.',
            },
          ],
          finalAnswer:
            'Solution: **$A \\to B \\to E$**. **Depth = 2, Cost = 11, Generated = 28, Explored = 8, Expanded = 7.**',
        },
        {
          id: 's1-p1-d',
          label: '(d) Graph-Based Breadth-First Search (BFS-Graph)',
          prompt: 'Solve using Graph-Search BFS.',
          steps: [
            {
              title: 'Trace FIFO Queue with Explored Set',
              methodUsed: 'BFS (Graph-Search)',
              unitRef: 'unit-2',
              explanation:
                'After expanding `A1`, `B2`, and `C3`, we have `explored = {A, B, C}`. Therefore, when `A4`, `C5`, and `C6` are extracted, they are immediately closed without generating children. Only `D7` is expanded before `E8` is extracted!',
              calculation:
                '1. Expand `A1(0)` (`explored={A}`) $\\to$ `B2(3), C3(2)`.\n2. Expand `B2(3)` (`explored={A,B}`) $\\to$ `A4(6), C5(4), C6(8), D7(6), E8(11)`.\n3. Expand `C3(2)` (`explored={A,B,C}`) $\\to$ `A9(4), B10(3), B11(7), D12(7), E13(13)`.\n4. Extract `A4(6)` (`=`), `C5(4)` (`=`), `C6(8)` (`=`) — closed paths, not expanded.\n5. Expand `D7(6)` (`explored={A,B,C,D}`) $\\to$ `B14(9), C15(11), E16(11)` *(note: the official PDF diagram had a label typo showing `D15` instead of `C15`, but the cost $6+5=11$ and counts are identical)*.\n6. Extract **`E8(11)`** $\\to$ **GOAL!**',
              diagram: `A1(0)
 ├── B2(3)
 │    ├── A4(6)[=], C5(4)[=], C6(8)[=]
 │    ├── D7(6) --> B14(9), C15(11), E16(11)
 │    └── [E8(11)]  <-- GOAL!
 └── C3(2)
      └── A9(4), B10(3), B11(7), D12(7), E13(13)`,
              result: 'Path $A \\to B \\to E$, Depth $2$, Cost $11$, Gen $= 16$, Expl $= 8$, Expd $= 4$ (`A1, B2, C3, D7`).',
            },
          ],
          finalAnswer:
            'Solution: **$A \\to B \\to E$**. **Depth = 2, Cost = 11, Generated = 16, Explored = 8, Expanded = 4.**',
        },
        {
          id: 's1-p1-e',
          label: '(e) Tree-Based Iterative Deepening DFS (IDS-Tree)',
          prompt: 'Solve using Tree-Search IDS ($l = 0, 1, 2, \\dots$).',
          steps: [
            {
              title: 'Run Depth-Limited Search for l = 0, l = 1, and l = 2',
              methodUsed: 'IDS (Tree-Search)',
              unitRef: 'unit-2',
              explanation:
                'Recall that in DLS with limit $l$, nodes at depth $l$ are **explored** (goal-tested) and **not expanded** (marked `_`). Sum counts across all iterations:',
              calculation:
                '- **Iteration $l = 0$:** Extract `A1(0)` (depth $0 = l$, not expanded) $\\implies$ cutoff. Gen $= 1$, Expl $= 1$, Expd $= 0$.\n- **Iteration $l = 1$:** Expand `A1(0)` $\\to$ `B2(3), C3(2)`; extract `B2` (depth 1, cutoff), `C3` (depth 1, cutoff) $\\implies$ cutoff. Gen $= 3$, Expl $= 3$, Expd $= 1$.\n- **Iteration $l = 2$:**\n  1. Expand `A1(0)` $\\to$ `B2(3), C3(2)`.\n  2. Expand `B2(3)` $\\to$ `A4(6), C5(4), C6(8), D7(6), E8(11)`.\n  3. Extract `A4, C5, C6, D7` (all at depth $2 = l$, not expanded).\n  4. Extract **`E8(11)`** $\\to$ **GOAL!**\n  - Iteration $l = 2$ counts: Gen $= 8$, Expl $= 7$ (`A1, B2, A4, C5, C6, D7, E8`), Expd $= 2$ (`A1, B2`).\n- **Cumulative totals:**\n  - Generated $= 1 + 3 + 8 = \\mathbf{12}$\n  - Explored $= 1 + 3 + 7 = \\mathbf{11}$\n  - Expanded $= 0 + 1 + 2 = \\mathbf{3}$',
              diagram: `l = 0:  A1(0)_
l = 1:  A1(0) -> B2(3)_, C3(2)_
l = 2:  A1(0)
         ├── B2(3) -> A4(6)_, C5(4)_, C6(8)_, D7(6)_, [E8(11)] <-- GOAL!
         └── C3(2)  (unexplored)`,
              result: 'Path $A \\to B \\to E$, Depth $2$, Cost $11$, Gen $= 12$, Expl $= 11$, Expd $= 3$.',
            },
          ],
          finalAnswer:
            'Solution: **$A \\to B \\to E$**. **Depth = 2, Cost = 11, Generated = 12 $(1+3+8)$, Explored = 11 $(1+3+7)$, Expanded = 3 $(0+1+2)$.**',
        },
        {
          id: 's1-p1-f',
          label: '(f) Graph-Based Iterative Deepening DFS (IDS-Graph)',
          prompt: 'Solve using Graph-Search IDS ($l = 0, 1, 2, \\dots$).',
          steps: [
            {
              title: 'Compare Graph-Search IDS Against Tree-Search IDS',
              methodUsed: 'IDS (Graph-Search)',
              unitRef: 'unit-2',
              explanation:
                'Each iteration ($l = 0, 1, 2$) starts with a fresh `explored` set. The execution is **identical** to part (e) at every step! The sole conceptual difference occurs at depth 2 in iteration $l = 2$: when `A4(6)` is extracted, $A$ is already in `explored = {A, B}`, so `A4` is rejected as a **closed path (`=`)** before the depth-limit test is even needed. Because `A4` was not expanded in Tree-IDS either (due to depth $2 = l$), every single node count is unchanged.',
              result: 'Identical solution & counts to Tree-IDS: Path $A \\to B \\to E$, Depth $2$, Cost $11$, Gen $= 12$, Expl $= 11$, Expd $= 3$.',
            },
          ],
          finalAnswer:
            'Identical to part (e): Solution **$A \\to B \\to E$**, **Depth = 2, Cost = 11, Generated = 12, Explored = 11, Expanded = 3** (the only difference is that `A4` at $l=2$ is closed by `explored` rather than by depth cutoff).',
        },
        {
          id: 's1-p1-g',
          label: '(g) Tree-Based Uniform-Cost Search (UCS-Tree)',
          prompt: 'Solve using Tree-Search UCS (ordered by ascending $g(n)$, ties broken by oldest node).',
          steps: [
            {
              title: 'Why UCS-Tree Explodes on This Multigraph (Cost-1 B ↔ C Cycle)',
              methodUsed: 'UCS (Tree-Search)',
              unitRef: 'unit-2',
              formula: 'f(n) = g(n), \\qquad \\text{Optimal cost } C^* = 11, \\quad \\epsilon = 1 \\implies O\\!\\left(b^{1+\\lfloor C^*/\\epsilon\\rfloor}\\right)',
              explanation:
                '*(Note: `SolucionesProblemasSSII.pdf` omitted drawing 1.g by hand because of its size — we verified it exactly in Python!)* Because every step cost is strictly positive ($\\epsilon = 1$), Tree-Search UCS **is complete and optimal** (unlike DFS-Tree). However, without an `explored` set, the cheap cost-1 edge $B \\leftrightarrow C$ generates an exponential cascade of oscillating paths (`A-C-B-C-B-...` and `A-B-C-B-C-...`) at every integer cost $g = 2, 3, 4, \\dots, 10$ before any node of cost $11$ can be extracted!',
              calculation:
                '- **First few expansions ($g \\le 4$):**\n  1. `A1(g=0)` $\\to$ `B2(3), C3(2)`.\n  2. `C3(g=2)` $\\to$ `A4(4), B5(3), B6(7), D7(7), E8(13)`.\n  3. `B2(g=3)` (older than `B5(3)`) $\\to$ `A9(6), C10(4), C11(8), D12(6), E13(11)` *(goal `E13` is already generated at step 3, waiting in `open` at cost 11!)*.\n  4. `B5(g=3)` $\\to$ `A14(6), C15(4), C16(8), D17(6), E18(11)`.\n  5. `A4(g=4)`, `C10(g=4)`, `C15(g=4)` all expand next, spawning cost-5 `B` nodes, cost-6 `A/C/D` nodes, etc.\n- **Count of expanded nodes by cost contour $g$:**\n  - $g=0$: 1 node; $g=2$: 1; $g=3$: 2; $g=4$: 3; $g=5$: 2; $g=6$: 9; $g=7$: 6; $g=8$: 18; $g=9$: 21; $g=10$: 48 $\\implies$ **111 expanded nodes** with $g \\le 10$!\n- **At $g = 11$:** The oldest node in `open` with $g = 11$ is **`E13(g=11, depth=2)`** (`A → B → E`), which is extracted as the **112th explored node** $\\to$ **GOAL!**',
              result: 'Path $A \\to B \\to E$, Depth $2$, Cost $11$ (optimal), **Generated $= 451$, Explored $= 112$, Expanded $= 111$**.',
            },
          ],
          finalAnswer:
            'Solution: **$A \\to B \\to E$**. **Depth = 2, Cost = 11, Generated = 451, Explored = 112, Expanded = 111** (Python-verified; illustrates the severe $O(b^{1+\\lfloor C^*/\\epsilon\\rfloor})$ penalty of Tree-Search UCS when a cheap cycle $B \\leftrightarrow C$ of cost $\\epsilon = 1$ exists).',
        },
        {
          id: 's1-p1-h',
          label: '(h) Graph-Based Uniform-Cost Search (UCS-Graph) & Full Comparison',
          prompt: 'Solve using Graph-Search UCS and compare all 8 algorithms on Exercise 1.',
          steps: [
            {
              title: 'Trace Graph-Search UCS (Ascending g, Ties by Oldest Node)',
              methodUsed: 'UCS (Graph-Search)',
              unitRef: 'unit-2',
              explanation:
                'With `explored` preventing re-expansion of $A, B, C, D$, UCS expands only **4 nodes** total instead of 111!',
              calculation:
                '1. Extract `A1(0)` (`explored={A}`): expand $\\to$ `B2(3), C3(2)`.\n2. Extract `C3(2)` (`explored={A,C}`): expand $\\to$ `A4(4), B5(3), B6(7), D7(7), E8(13)`.\n3. Tie at $g=3$ between `B2(3)` and `B5(3)` $\\to$ oldest **`B2(3)`** (`explored={A,C,B}`): expand $\\to$ `A9(6), C10(4), C11(8), D12(6), E13(11)`.\n4. Extract `B5(3)` (`=`), `A4(4)` (`=`), `C10(4)` (`=`), `A9(6)` (`=`) — all already in `explored`.\n5. Extract `D12(6)` (`explored={A,C,B,D}`): expand $\\to$ `B14(9), C15(11), E16(11)`.\n6. Extract `B6(7)` (`=`), `D7(7)` (`=`), `C11(8)` (`=`), `B14(9)` (`=`) — all closed.\n7. Tie at $g=11$ among `E13(11)`, `C15(11)`, `E16(11)` $\\to$ oldest is **`E13(11)`** $\\to$ **GOAL!**',
              diagram: `A1(0)
 ├── B2(3)
 │    ├── A9(6)[=], C10(4)[=], C11(8)[=]
 │    ├── D12(6) --> B14(9)[=], C15(11), E16(11)
 │    └── [E13(11)]  <-- GOAL! (oldest at g=11)
 └── C3(2)
      └── A4(4)[=], B5(3)[=], B6(7)[=], D7(7)[=], E8(13)`,
              result: 'Path $A \\to B \\to E$, Depth $2$, Cost $11$, Gen $= 16$, Expl $= 13$, Expd $= 4$ (`A1, C3, B2, D12`).',
            },
            {
              title: 'Comparison of All 8 Uninformed Search Algorithms (Exercise 1)',
              methodUsed: 'Comparative Analysis',
              unitRef: 'unit-2',
              explanation:
                'Every optimal path has cost $C^* = 11$ (note there are multiple cost-11 optimal paths: `A-B-E`, `A-B-D-E`, `A-C-B-E`, `A-C-B-D-E`). Comparing all 8 algorithms shows how Graph-Search eliminates cycles/redundancy and how IDS achieves the fewest generated nodes here because the shallowest goal at depth 2 happens to have optimal cost $11$:',
              table: {
                caption: 'Exercise 1 — Full comparison of all 8 uninformed search strategies',
                headers: ['Part', 'Algorithm', 'Solution Path', 'Depth', 'Cost', 'Generated', 'Explored', 'Expanded'],
                rows: [
                  ['1.a', 'DFS (Tree)', 'Infinite loop ($A\\leftrightarrow B$)', '—', '—', '$\\infty$', '$\\infty$', '$\\infty$'],
                  ['1.b', 'DFS (Graph)', '$A \\to B \\to C \\to D \\to E$', '4', '14', '16', '11', '4'],
                  ['1.c', 'BFS (Tree)', '$A \\to B \\to E$', '2', '11', '28', '8', '7'],
                  ['1.d', 'BFS (Graph)', '$A \\to B \\to E$', '2', '11', '16', '8', '4'],
                  ['1.e', 'IDS (Tree)', '$A \\to B \\to E$', '2', '11', '12', '11', '3'],
                  ['1.f', 'IDS (Graph)', '$A \\to B \\to E$', '2', '11', '12', '11', '3'],
                  ['1.g', 'UCS (Tree)', '$A \\to B \\to E$', '2', '11', '451', '112', '111'],
                  ['1.h', 'UCS (Graph)', '$A \\to B \\to E$', '2', '11', '16', '13', '4'],
                ],
              },
              result: 'UCS is the only algorithm *guaranteed* optimal with non-uniform costs (BFS and IDS found cost 11 here only by coincidence because `A-B-E` is both shallowest and optimal); Graph-Search cuts UCS generation from 451 down to 16!',
            },
          ],
          finalAnswer:
            '**1.h UCS (Graph):** Solution **$A \\to B \\to E$**, **Depth = 2, Cost = 11, Generated = 16, Explored = 13, Expanded = 4**. Across all 8 methods, DFS-Tree fails in an infinite loop, DFS-Graph is suboptimal (cost 14), BFS/IDS find the shallowest path (coincidentally optimal here, with IDS generating the fewest nodes: 12), and UCS guarantees optimality (with Graph-Search dramatically outperforming Tree-Search: 16 vs. 451 generated nodes).',
        },
      ],
    },
    {
      id: 's1-p2',
      number: 'Exercise 2',
      title: 'Uninformed & Informed Search on a Directed Graph + Admissibility',
      topics: ['DFS', 'UCS', 'BFS', 'Greedy Best-First', 'A*', 'Admissibility', 'Consistency'],
      unitIds: ['unit-2', 'unit-3'],
      crossRef: 'Cross-verified against SolucionesProblemasSSII.pdf (Hoja 1, Ejercicio 2, pp. 4–7).',
      statement:
        'Now treat the exact same arc table as a **directed graph** (moving strictly from Tail to Head), with initial state **$A$**, goal state **$E$**, and two heuristic functions $h_1$ and $h_2$ shown below. Solve parts (a)–(g), compare the methods, and determine in (h) whether $h_1$ and $h_2$ are admissible.\n\nDirected adjacency (lexicographical order): $A \\to B(3), C(2)$; $B \\to C(5), D(3)$; $C \\to B(1), D(5), E(11)$; $D \\to E(5)$; $E \\to B(8)$.',
      dataTables: [
        {
          caption: 'Directed arcs (Tail → Head)',
          headers: ['Tail', 'Head', 'Cost'],
          rows: [
            ['A', 'B', '3'],
            ['A', 'C', '2'],
            ['B', 'C', '5'],
            ['B', 'D', '3'],
            ['C', 'B', '1'],
            ['C', 'D', '5'],
            ['C', 'E', '11'],
            ['D', 'E', '5'],
            ['E', 'B', '8'],
          ],
        },
        {
          caption: 'Heuristic functions h1 and h2',
          headers: ['State', '$h_1(n)$', '$h_2(n)$'],
          rows: [
            ['A', '8', '11'],
            ['B', '6', '8'],
            ['C', '6', '10'],
            ['D', '4', '5'],
            ['E', '0', '0'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 's1-p2-a',
          label: '(a) Tree-Based Depth-First Search (DFS-Tree)',
          prompt: 'Solve using Tree-Search DFS on the directed graph.',
          steps: [
            {
              title: 'Detect the Directed Cycle B → C → B',
              methodUsed: 'DFS (Tree-Search)',
              unitRef: 'unit-2',
              explanation:
                'Even on the directed graph, the cycle $B \\to C$ (cost 5) and $C \\to B$ (cost 1) traps Tree-Search DFS because `C` is the first successor of `B` and `B` is the first successor of `C`:',
              diagram: `A1(0) -> B2(3) -> C4(8) -> B6(9) -> C9(14) -> B11(15) -> ...  (INFINITE LOOP!)`,
              result: '**No solution** — Tree-Search DFS enters the infinite cycle $B \\to C \\to B \\to C \\to \\dots$.',
            },
          ],
          finalAnswer: '**No solution (infinite loop)** along $A_1 \\to B_2 \\to C_4 \\to B_6 \\to C_9 \\to \\dots$.',
        },
        {
          id: 's1-p2-b',
          label: '(b) Graph-Based Uniform-Cost Search (UCS-Graph)',
          prompt: 'Solve using Graph-Search UCS.',
          steps: [
            {
              title: 'Trace Graph-Search UCS on the Directed Graph',
              methodUsed: 'UCS (Graph-Search)',
              unitRef: 'unit-2',
              explanation: 'Extract the open node with lowest path cost $g(n)$, breaking ties by oldest node:',
              calculation:
                '1. Expand `A1(g=0)` (`explored={A}`) $\\to$ `B2(3), C3(2)`.\n2. Expand `C3(g=2)` (`explored={A,C}`) $\\to$ `B4(3), D5(7), E6(13)`.\n3. Tie at $g=3$ between `B2(3)` and `B4(3)` $\\to$ oldest **`B2(3)`** (`explored={A,C,B}`): expand $\\to$ `C7(8), D8(6)`.\n4. Extract `B4(3)` $\\to$ already in `explored` (`=`).\n5. Expand `D8(g=6)` (`explored={A,C,B,D}`) $\\to$ `E9(11)`.\n6. Extract `D5(7)` (`=`), `C7(8)` (`=`) — already in `explored`.\n7. Extract **`E9(g=11)`** (cheaper than `E6(13)`) $\\to$ **GOAL!**',
              diagram: `A1(0)
 ├── B2(3)
 │    ├── C7(8) [=]
 │    └── D8(6) --> [E9(11)]  <-- GOAL!
 └── C3(2)
      ├── B4(3) [=]
      ├── D5(7) [=]
      └── E6(13)`,
              result: 'Path $A \\to B \\to D \\to E$, Depth $3$, Cost $11$, Gen $= 9$, Expl $= 8$, Expd $= 4$ (`A1, C3, B2, D8`).',
            },
          ],
          finalAnswer:
            'Solution: **$A \\to B \\to D \\to E$**. **Depth = 3, Cost = 11, Generated = 9, Explored = 8, Expanded = 4.**',
        },
        {
          id: 's1-p2-c',
          label: '(c) Tree-Based Breadth-First Search (BFS-Tree)',
          prompt: 'Solve using Tree-Search BFS.',
          steps: [
            {
              title: 'Trace FIFO Queue Level by Level',
              methodUsed: 'BFS (Tree-Search)',
              unitRef: 'unit-2',
              explanation:
                'BFS expands all nodes at depths 0 and 1, and then all depth-2 nodes before `E8` (`C4, D5, B6, D7`), before extracting `E8` at depth 2:',
              calculation:
                '1. Expand `A1(0)` $\\to$ `B2(3), C3(2)`.\n2. Expand `B2(3)` $\\to$ `C4(8), D5(6)`.\n3. Expand `C3(2)` $\\to$ `B6(3), D7(7), E8(13)`.\n4. Expand `C4(8)` $\\to$ `B9(9), D10(13), E11(19)` *(note: official PDF diagram had a typo writing `C9` instead of `B9`)*.\n5. Expand `D5(6)` $\\to$ `E12(11)`.\n6. Expand `B6(3)` $\\to$ `C13(8), D14(6)`.\n7. Expand `D7(7)` $\\to$ `E15(12)`.\n8. Extract **`E8(13)`** $\\to$ **GOAL!** (Suboptimal! Cost $13 > 11$, because BFS optimizes depth, not weighted cost.)',
              result: 'Path $A \\to C \\to E$, Depth $2$, Cost $13$ (suboptimal!), Gen $= 15$, Expl $= 8$, Expd $= 7$.',
            },
          ],
          finalAnswer:
            'Solution: **$A \\to C \\to E$**. **Depth = 2, Cost = 13 (suboptimal), Generated = 15, Explored = 8, Expanded = 7.**',
        },
        {
          id: 's1-p2-d',
          label: '(d) Graph-Based Greedy Best-First Search with h1',
          prompt: 'Solve using Graph-Search Greedy Best-First Search ($f(n) = h_1(n)$).',
          steps: [
            {
              title: 'Trace GBFS(h1) Ordering Frontier by h1(n)',
              methodUsed: 'Greedy Best-First Search (Graph)',
              unitRef: 'unit-3',
              formula: 'f(n) = h_1(n)',
              explanation: 'Extract the open node with minimum $h_1(n)$ (ties broken by oldest node):',
              calculation:
                '1. Expand `A1` ($h_1=8$) $\\to$ `B2` ($h_1=6$), `C3` ($h_1=6$). Tie at $h_1=6 \\implies$ oldest **`B2`**!\n2. Expand `B2` ($h_1=6$) $\\to$ `C4` ($h_1=6$), `D5` ($h_1=4$). Minimum is **`D5`** ($h_1=4$).\n3. Expand `D5` ($h_1=4$) $\\to$ `E6` ($h_1=0$). Minimum is **`E6`** ($h_1=0$).\n4. Extract **`E6`** $\\to$ **GOAL!** (Path cost $= 3 + 3 + 5 = 11$.)',
              result: 'Path $A \\to B \\to D \\to E$, Depth $3$, Cost $11$, Gen $= 6$, Expl $= 4$, Expd $= 3$.',
            },
          ],
          finalAnswer:
            'Solution: **$A \\to B \\to D \\to E$**. **Depth = 3, Cost = 11, Generated = 6, Explored = 4, Expanded = 3.**',
        },
        {
          id: 's1-p2-e',
          label: '(e) Graph-Based Greedy Best-First Search with h2',
          prompt: 'Solve using Graph-Search Greedy Best-First Search ($f(n) = h_2(n)$).',
          steps: [
            {
              title: 'Trace GBFS(h2) Ordering Frontier by h2(n)',
              methodUsed: 'Greedy Best-First Search (Graph)',
              unitRef: 'unit-3',
              formula: 'f(n) = h_2(n)',
              explanation: 'Extract the open node with minimum $h_2(n)$:',
              calculation:
                '1. Expand `A1` ($h_2=11$) $\\to$ `B2` ($h_2=8$), `C3` ($h_2=10$). Minimum is **`B2`** ($8 < 10$).\n2. Expand `B2` ($h_2=8$) $\\to$ `C4` ($h_2=10$), `D5` ($h_2=5$). Minimum is **`D5`** ($5 < 10$).\n3. Expand `D5` ($h_2=5$) $\\to$ `E6` ($h_2=0$). Minimum is **`E6`** ($0$).\n4. Extract **`E6`** $\\to$ **GOAL!** (Path cost $= 3 + 3 + 5 = 11$.)',
              result: 'Exact same search tree as GBFS($h_1$): Path $A \\to B \\to D \\to E$, Depth $3$, Cost $11$, Gen $= 6$, Expl $= 4$, Expd $= 3$.',
            },
          ],
          finalAnswer:
            'Solution: **$A \\to B \\to D \\to E$**. **Depth = 3, Cost = 11, Generated = 6, Explored = 4, Expanded = 3.**',
        },
        {
          id: 's1-p2-f',
          label: '(f) Graph-Based A* Search with h1',
          prompt: 'Solve using Graph-Search A* ($f(n) = g(n) + h_1(n)$).',
          steps: [
            {
              title: 'Trace A*(Graph, h1) Ordering Frontier by f = g + h1',
              methodUsed: 'A* Search (Graph)',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h_1(n)',
              explanation: 'Extract the node with smallest $f(n) = g(n) + h_1(n)$ (ties broken by oldest node):',
              calculation:
                '1. Expand `A1` ($0+8=8$, `explored={A}`) $\\to$ `B2` ($3+6=9$), `C3` ($2+6=8$).\n2. Minimum $f=8$: expand `C3` (`explored={A,C}`) $\\to$ `B4` ($3+6=9$), `D5` ($7+4=11$), `E6` ($13+0=13$).\n3. Tie at $f=9$ between `B2(9)` and `B4(9)` $\\to$ oldest **`B2`** (`explored={A,C,B}`): expand $\\to$ `C7` ($8+6=14$), `D8` ($6+4=10$).\n4. Extract `B4` ($f=9$) $\\to$ $B \\in \\text{explored}$ (`=`, closed path).\n5. Minimum $f=10$: expand `D8` (`explored={A,C,B,D}`) $\\to$ `E9` ($11+0=11$).\n6. Tie at $f=11$ between `D5(11)` and `E9(11)` $\\to$ oldest **`D5`** $\\to$ $D \\in \\text{explored}$ (`=`, closed path).\n7. Minimum $f=11$: extract **`E9`** ($11+0=11$) $\\to$ **GOAL!**',
              diagram: `A1 (0+8=8)
 ├── B2 (3+6=9)
 │    ├── C7 (8+6=14)
 │    └── D8 (6+4=10) --> [E9 (11+0=11)]  <-- GOAL!
 └── C3 (2+6=8)
      ├── B4 (3+6=9) [=]
      ├── D5 (7+4=11) [=]
      └── E6 (13+0=13)`,
              result: 'Path $A \\to B \\to D \\to E$, Depth $3$, Cost $11$, Gen $= 9$, Expl $= 7$, Expd $= 4$ (`A1, C3, B2, D8`).',
            },
          ],
          finalAnswer:
            'Solution: **$A \\to B \\to D \\to E$**. **Depth = 3, Cost = 11, Generated = 9, Explored = 7, Expanded = 4.**',
        },
        {
          id: 's1-p2-g',
          label: '(g) Graph-Based A* Search with h2 & Full Comparison',
          prompt: 'Solve using Graph-Search A* ($f(n) = g(n) + h_2(n)$) and compare all 7 algorithms from (a)–(g).',
          steps: [
            {
              title: 'Trace A*(Graph, h2) Ordering Frontier by f = g + h2',
              methodUsed: 'A* Search (Graph)',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h_2(n)',
              explanation:
                'With $h_2$, `C3` has $f = 2 + 10 = 12 > 11$, so A* goes straight down `A → B → D → E` without ever expanding `C`!',
              calculation:
                '1. Expand `A1` ($0+11=11$) $\\to$ `B2` ($3+8=11$), `C3` ($2+10=12$).\n2. Minimum $f=11$: expand `B2` $\\to$ `C4` ($8+10=18$), `D5` ($6+5=11$).\n3. Minimum $f=11$: expand `D5` $\\to$ `E6` ($11+0=11$).\n4. Minimum $f=11$: extract **`E6`** $\\to$ **GOAL!**',
              result: 'Path $A \\to B \\to D \\to E$, Depth $3$, Cost $11$, Gen $= 6$, Expl $= 4$, Expd $= 3$.',
            },
            {
              title: 'Comparison of All 7 Search Methods on Exercise 2',
              methodUsed: 'Comparative Analysis',
              unitRef: 'unit-3',
              explanation:
                'Notice that although $h_2$ is **inadmissible** (shown in part h), on this specific instance A*($h_2$) still happened to find the optimal solution faster than A*($h_1$) (6 vs. 9 generated nodes) because $h_2$ is exact along the optimal path `A-B-D-E` and overestimates only off-path node `C`. In general, however, an inadmissible heuristic does **not** guarantee optimality!',
              table: {
                caption: 'Exercise 2 — Full comparison of all 7 search strategies',
                headers: ['Part', 'Algorithm', 'Solution Path', 'Depth', 'Cost', 'Generated', 'Explored', 'Expanded'],
                rows: [
                  ['2.a', 'DFS (Tree)', 'Infinite loop ($B\\leftrightarrow C$)', '—', '—', '$\\infty$', '$\\infty$', '$\\infty$'],
                  ['2.b', 'UCS (Graph)', '$A \\to B \\to D \\to E$', '3', '11', '9', '8', '4'],
                  ['2.c', 'BFS (Tree)', '$A \\to C \\to E$', '2', '13', '15', '8', '7'],
                  ['2.d', 'GBFS (Graph, $h_1$)', '$A \\to B \\to D \\to E$', '3', '11', '6', '4', '3'],
                  ['2.e', 'GBFS (Graph, $h_2$)', '$A \\to B \\to D \\to E$', '3', '11', '6', '4', '3'],
                  ['2.f', 'A* (Graph, $h_1$)', '$A \\to B \\to D \\to E$', '3', '11', '9', '7', '4'],
                  ['2.g', 'A* (Graph, $h_2$)', '$A \\to B \\to D \\to E$', '3', '11', '6', '4', '3'],
                ],
              },
              result: 'BFS-Tree is suboptimal (cost 13); UCS and A*($h_1$) guarantee optimality (cost 11); GBFS and A*($h_2$) are fastest here (6 generated) but lack optimality guarantees.',
            },
          ],
          finalAnswer:
            '**2.g A* (Graph, $h_2$):** Solution **$A \\to B \\to D \\to E$**, **Depth = 3, Cost = 11, Generated = 6, Explored = 4, Expanded = 3**. Informed search reduces exploration compared to UCS (8 explored) and BFS (15 generated, suboptimal cost 13).',
        },
        {
          id: 's1-p2-h',
          label: '(h) Admissibility (and Consistency) of h1 and h2',
          prompt: 'Are heuristics $h_1$ and $h_2$ admissible? Justify your answer rigorously.',
          steps: [
            {
              title: 'Compute Exact Optimal Remaining Cost h*(n) to Goal E',
              methodUsed: 'Admissibility & Consistency Check',
              unitRef: 'unit-3',
              formula: '\\text{Admissible: } \\forall n,\\; h(n) \\le h^*(n) \\qquad \\text{Consistent: } \\forall (u, v),\\; h(u) \\le c(u, v) + h(v)',
              explanation:
                'Compute the shortest directed path cost $h^*(n)$ from every state $n$ to goal $E$ and compare against $h_1(n)$ and $h_2(n)$:',
              table: {
                caption: 'Comparison of h1 and h2 against true optimal remaining cost h*(n)',
                headers: ['State $n$', 'Optimal Directed Path to $E$', '$h^*(n)$', '$h_1(n)$', '$h_1 \\le h^*$?', '$h_2(n)$', '$h_2 \\le h^*$?'],
                rows: [
                  ['$A$', '$A \\to B \\to D \\to E$ (or $A \\to C \\to B \\to D \\to E$)', '$11$', '$8$', 'Yes ($8 \\le 11$)', '$11$', 'Yes ($11 \\le 11$)'],
                  ['$B$', '$B \\to D \\to E$', '$8$', '$6$', 'Yes ($6 \\le 8$)', '$8$', 'Yes ($8 \\le 8$)'],
                  ['$C$', '$C \\to B \\to D \\to E$ ($1+3+5$)', '$9$', '$6$', 'Yes ($6 \\le 9$)', '**$10$**', '**NO ($10 > 9$)**'],
                  ['$D$', '$D \\to E$', '$5$', '$4$', 'Yes ($4 \\le 5$)', '$5$', 'Yes ($5 \\le 5$)'],
                  ['$E$', '(goal)', '$0$', '$0$', 'Yes ($0 \\le 0$)', '$0$', 'Yes ($0 \\le 0$)'],
                ],
              },
              calculation:
                '- **$h_1$**: Satisfies $h_1(n) \\le h^*(n)$ for every state $\\implies$ **$h_1$ is ADMISSIBLE**. Checking all 9 directed arcs also confirms $h_1(u) \\le c(u,v) + h_1(v)$ everywhere (e.g., $C \\to B$: $6 \\le 1 + 6 = 7$; $B \\to D$: $6 \\le 3 + 4 = 7$), so $h_1$ is also **consistent**, guaranteeing Graph-Search A* optimality without reopening!\n- **$h_2$**: Fails at state $C$ because $h_2(C) = 10 > h^*(C) = 9$ (the optimal path $C \\to B \\to D \\to E$ costs $1 + 3 + 5 = 9$). Therefore **$h_2$ is NOT admissible** (and not consistent: $h_2(C) = 10 > c(C,B) + h_2(B) = 1 + 8 = 9$).',
              result: '**$h_1$ is admissible** (and consistent); **$h_2$ is NOT admissible** because $h_2(C) = 10 > h^*(C) = 9$.',
            },
          ],
          finalAnswer:
            '**$h_1$ is admissible** (and consistent), since $h_1(n) \\le h^*(n)$ for all states ($8\\le 11,\\; 6\\le 8,\\; 6\\le 9,\\; 4\\le 5,\\; 0\\le 0$). **$h_2$ is NOT admissible**, because $h_2(C) = 10 > h^*(C) = 9$ (optimal path $C \\to B \\to D \\to E$ has cost $1 + 3 + 5 = 9$).',
        },
      ],
    },
    {
      id: 's1-p3',
      number: 'Exercise 3',
      title: '2-SAT as State-Space Search (DFS, Heuristic Design, Best-First & Properties)',
      topics: ['2-SAT Formulation', 'DFS', 'Greedy Best-First', 'Heuristic Design', 'Admissibility', 'DLS'],
      unitIds: ['unit-2', 'unit-3'],
      crossRef: 'Cross-verified against SolucionesProblemasSSII.pdf (Hoja 1, Ejercicio 3, pp. 7–9).',
      statement:
        'Consider the 2-SAT instance with $n = 5$ variables and $5$ clauses:\n$$F = (x_1 \\lor \\neg x_2) \\land (\\neg x_1 \\lor \\neg x_3) \\land (x_4 \\lor \\neg x_5) \\land (x_2 \\lor x_5) \\land (x_3 \\lor x_4)$$\nStates are length-5 vectors over $\\{-, 0, 1\\}$ (`-` unassigned, `0` false, `1` true), starting at `-----`. The only two actions assign the **first unassigned variable** (smallest index with `-`) to `0` first and then `1`, each with step cost $1$. Goal states have all 5 variables assigned and satisfy all 5 clauses. Ties are broken by oldest node.',
      subQuestions: [
        {
          id: 's1-p3-a',
          label: '(a) Tree-Based Depth-First Search (DFS-Tree)',
          prompt:
            'Solve the 2-SAT instance $F$ using Tree-Search DFS and report Generated, Explored, and Expanded nodes.',
          steps: [
            {
              title: 'Trace Left-to-Right DFS Assigning 0 Before 1',
              methodUsed: 'DFS (Tree-Search)',
              unitRef: 'unit-2',
              explanation:
                'DFS descends strictly along the `0` branch until reaching depth 5 (`00000`), tests goal, backtracks to `00001`, then `0001-`, `00010`, and succeeds at `00011`:\n- Check `00000`: fails $(x_2 \\lor x_5)$ and $(x_3 \\lor x_4)$.\n- Check `00001`: fails $(x_4 \\lor \\neg x_5)$ and $(x_3 \\lor x_4)$.\n- Check `00010`: fails $(x_2 \\lor x_5)$.\n- Check **`00011`**: $(0\\lor 1) \\land (1\\lor 1) \\land (1\\lor 0) \\land (0\\lor 1) \\land (0\\lor 1) = \\text{True}$ $\\implies$ **GOAL!**',
              diagram: `----- (1)
 ├── 0---- (2)
 │    ├── 00--- (4)
 │    │    ├── 000-- (6)
 │    │    │    ├── 0000- (8)
 │    │    │    │    ├── 00000 (10)  [False]
 │    │    │    │    └── 00001 (11)  [False]
 │    │    │    └── 0001- (9)
 │    │    │         ├── 00010 (12)  [False]
 │    │    │         └── [00011] (13) <-- GOAL!
 │    │    └── 001-- (7)
 │    └── 01--- (5)
 └── 1---- (3)`,
              calculation:
                '- **Generated nodes:** `1..13` $\\implies$ **13**.\n- **Explored nodes:** `1, 2, 4, 6, 8, 10, 11, 9, 12, 13` $\\implies$ **10**.\n- **Expanded nodes:** **9** (every non-goal explored node calls `Expand(node)` in `Tree-Search`: the 6 internal nodes `1, 2, 4, 6, 8, 9` plus the 3 depth-5 dead-end leaves `10, 11, 12` whose `Expand` call returns $\\emptyset$ — matching `SolucionesProblemasSSII.pdf` page 7!).',
              result: 'Solution $x_1=0, x_2=0, x_3=0, x_4=1, x_5=1$ (`00011`), Depth 5, Cost 5, Gen = 13, Expl = 10, Expd = 9.',
            },
          ],
          finalAnswer:
            'Solution: **$x_1=0,\\; x_2=0,\\; x_3=0,\\; x_4=1,\\; x_5=1$** (`00011`). **Depth = 5, Cost = 5, Generated = 13, Explored = 10, Expanded = 9** (6 internal expansions + 3 depth-5 `Expand` calls returning $\\emptyset$, matching the official solution).',
        },
        {
          id: 's1-p3-b',
          label: '(b) General Heuristic Function for 2-SAT',
          prompt: 'Define an appropriate general heuristic function $h(s)$ for 2-SAT (not specific to $F$).',
          steps: [
            {
              title: 'Define h(s) as the Number of Unsatisfied Clauses',
              methodUsed: 'Heuristic Design',
              unitRef: 'unit-3',
              formula: 'h(s) = \\text{number of clauses in } F \\text{ not yet satisfied by partial assignment } s',
              explanation:
                'A clause is satisfied as soon as at least one of its literals evaluates to `1` (`True`) under the variables assigned in $s$. Any clause with no satisfied literal (either undecided or falsified) contributes $+1$ to $h(s)$.\n\n**Sanity check on $F$:**\n- $h(\\texttt{-----}) = 5$ (no variable assigned, 0 clauses satisfied).\n- $h(\\texttt{0----}) = 4$ (setting $x_1 = 0$ satisfies $C_2 = (\\neg x_1 \\lor \\neg x_3)$, leaving 4 unsatisfied).\n- $h(\\texttt{01---}) = 3$ (setting $x_1 = 0, x_2 = 1$ satisfies $C_2 = (\\neg x_1 \\lor \\neg x_3)$ and $C_4 = (x_2 \\lor x_5)$, leaving 3 unsatisfied).\n- For any complete satisfying assignment (goal state), all clauses are satisfied, so $h(\\text{goal}) = 0$.',
              result: '$h(s) =$ number of clauses in $F$ not yet satisfied by $s$ ($h(\\text{goal}) = 0$, general for any 2-SAT formula).',
            },
          ],
          finalAnswer:
            'Define **$h(s) =$ the number of clauses in the formula not yet satisfied by the partial assignment $s$**. It is general for any 2-SAT instance, decreases as clauses become satisfied, and equals $0$ at every goal state.',
        },
        {
          id: 's1-p3-c',
          label: '(c) Tree-Based Greedy Best-First Search Using h(s)',
          prompt: 'Solve $F$ using Tree-Search Greedy Best-First Search ($f(n) = h(n)$) with the heuristic from (b).',
          steps: [
            {
              title: 'Trace GBFS(Tree) With Unsatisfied-Clause Heuristic',
              methodUsed: 'Greedy Best-First Search (Tree)',
              unitRef: 'unit-3',
              formula: 'f(n) = h(n) = |\\{C \\in F : C \\text{ not satisfied by } n\\}|',
              explanation:
                'At each step, extract the open node with smallest $h(n)$ (ties broken by oldest node):',
              table: {
                caption: 'Step-by-step GBFS trace on F',
                headers: ['Step', 'Extracted Node', '$h$', 'Generated Children (with $h$)', 'Satisfied Clauses at Extracted Node'],
                rows: [
                  ['1', '`-----` (1)', '5', '`0----`(2, $h=4$), `1----`(3, $h=4$)', 'None'],
                  ['2', '`0----` (2, tie → oldest)', '4', '`00---`(4, $h=3$), `01---`(5, $h=3$)', '$C_2$'],
                  ['3', '`00---` (4, tie → oldest)', '3', '`000--`(6, $h=3$), `001--`(7, $h=2$)', '$C_1, C_2$'],
                  ['4', '`001--` (7, min $h=2$)', '2', '`0010-`(8, $h=2$), `0011-`(9, $h=1$)', '$C_1, C_2, C_5$'],
                  ['5', '`0011-` (9, min $h=1$)', '1', '`00110`(10, $h=1$), `00111`(11, $h=0$)', '$C_1, C_2, C_3, C_5$'],
                  ['6', '**`00111` (11, min $h=0$)**', '**0**', '**GOAL!**', '$C_1, C_2, C_3, C_4, C_5$ (all 5)'],
                ],
              },
              diagram: `----- (1, h=5)
 ├── 0---- (2, h=4)
 │    ├── 00--- (4, h=3)
 │    │    ├── 000-- (6, h=3)
 │    │    └── 001-- (7, h=2)
 │    │         ├── 0010- (8, h=2)
 │    │         └── 0011- (9, h=1)
 │    │              ├── 00110 (10, h=1)
 │    │              └── [00111] (11, h=0)  <-- GOAL!
 │    └── 01--- (5, h=3)
 └── 1---- (3, h=4)`,
              result: 'Solution `00111` ($x_1=0, x_2=0, x_3=1, x_4=1, x_5=1$), Depth 5, Cost 5, Gen = 11, Expl = 6, Expd = 5 (zero backtracking!).',
            },
          ],
          finalAnswer:
            'Solution: **$x_1=0,\\; x_2=0,\\; x_3=1,\\; x_4=1,\\; x_5=1$** (`00111`). **Depth = 5, Cost = 5, Generated = 11, Explored = 6, Expanded = 5.**',
        },
        {
          id: 's1-p3-d',
          label: '(d) Admissibility of h(s) for F and for All 2-SAT Instances',
          prompt: 'Is $h(s)$ admissible for $F$? And for all 2-SAT instances?',
          steps: [
            {
              title: 'Counterexample Showing h(s) Can Overestimate h*(s)',
              methodUsed: 'Admissibility Proof by Counterexample',
              unitRef: 'unit-3',
              explanation:
                'Assigning **one** single variable can satisfy **more than one** clause simultaneously! Because every step assigns 1 variable (cost $1$), whenever $r$ remaining variables suffice to satisfy more than $r$ unsatisfied clauses, $h(s) > h^*(s)$.\n\n**Explicit counterexample on $F$:** Consider state $s = \\texttt{10---}$ ($x_1 = 1, x_2 = 0$):',
              calculation:
                '- Clauses satisfied by `10---`: ONLY $C_1 = (x_1 \\lor \\neg x_2)$ is satisfied $\\implies h(\\texttt{10---}) = 4$.\n- Yet the 3-step path $\\texttt{10---} \\to \\texttt{100--} \\to \\texttt{1001-} \\to \\texttt{10011}$ reaches a valid goal state (`10011` satisfies all 5 clauses: $C_1: 1\\lor 1$, $C_2: 0\\lor 1$, $C_3: 1\\lor 0$, $C_4: 0\\lor 1$, $C_5: 0\\lor 1$)!\n- Therefore $h^*(\\texttt{10---}) = 3$, whereas $h(\\texttt{10---}) = 4 > 3$.',
              result: '**NOT admissible for $F$**, and therefore **NOT admissible for all 2-SAT instances** either.',
            },
          ],
          finalAnswer:
            '**No — $h$ is NOT admissible for $F$, nor for all 2-SAT instances.** Counterexample: at state `10---`, only $(x_1 \\lor \\neg x_2)$ is satisfied so $h(\\texttt{10---}) = 4$, yet `10--- → 100-- → 1001- → 10011` reaches a solution in $h^*(\\texttt{10---}) = 3 < 4$ steps (setting $x_4=1$ simultaneously satisfies two clauses, $C_3$ and $C_5$).',
        },
        {
          id: 's1-p3-e',
          label: '(e) Tree Search vs. Graph Search for This 2-SAT Representation',
          prompt: 'Given this representation of 2-SAT (states and actions), is it better to use Tree-Search or Graph-Search?',
          steps: [
            {
              title: 'State Space Is Already a Tree (Zero Repeated States)',
              methodUsed: 'State-Space Structure Analysis',
              unitRef: 'unit-2',
              explanation:
                'Because every action deterministically fills the **leftmost `-`** with either `0` or `1`, there is a unique sequence of actions leading to any partial or complete vector. **No state can ever be generated twice**, and there are no cycles or redundant paths.\n\n1. **Efficiency / Memory:** Graph-Search maintains and queries an `explored` set that will **never** catch a duplicate state, adding memory and lookup overhead with zero benefit.\n2. **A* Optimality Condition:** In Tree-Search, A* only requires an **admissible** heuristic to guarantee optimality, whereas Graph-Search (without reopening) requires the stronger property of **consistency**.',
              result: '**Tree-Search is better** (same explored tree, less memory/overhead, and weaker optimality requirement for A*).',
            },
          ],
          finalAnswer:
            '**Tree-Search is preferable.** Because variables are always assigned strictly in order $x_1, x_2, \\dots, x_n$, the state space is already a tree with **no repeated states or cycles**. Graph-Search adds `explored`-set overhead without pruning anything, while Tree-Search is simpler and only requires heuristic admissibility (not consistency) for A* optimality.',
        },
        {
          id: 's1-p3-f',
          label: '(f) Does Depth-Limited Search (DLS) Make Sense Here?',
          prompt: 'Would it make sense to use Depth-Limited Search for this problem?',
          steps: [
            {
              title: 'Fixed Depth of Both Search Space and All Solutions',
              methodUsed: 'DLS Suitability Analysis',
              unitRef: 'unit-2',
              explanation:
                'DLS is designed to prevent DFS from descending into infinitely deep or excessively deep branches when shallow solutions may exist. Neither situation occurs in this 2-SAT formulation:\n\n1. **Finite, known maximum depth:** Every root-to-leaf path has length at most $n = 5$ (no infinite paths exist).\n2. **All solutions lie at depth $n = 5$:** A state is only a goal when **all $n$ variables** are assigned, so no solution can exist at any depth $d < n$.\n   - Choosing $l < 5$ **guarantees failure** (`cutoff`, zero solutions possible).\n   - Choosing $l \\ge 5$ has no effect at all — it behaves identically to ordinary DFS.',
              result: '**No** — DLS adds no value because every goal is strictly at depth $n = 5$, which is also the maximum tree depth.',
            },
          ],
          finalAnswer:
            '**No, Depth-Limited Search does not make sense for this problem.** The search tree has a known finite maximum depth $n = 5$ (no infinite paths), and every valid solution requires assigning all $n$ variables — so all goal states lie exclusively at depth $5$. Any limit $l < 5$ cannot find any solution, while $l \\ge 5$ simply reduces to standard DFS.',
        },
      ],
    },
  ],
};

export const EX_PRACTICE_AND_SHEET1: ProblemCollection[] = [
  EX_ALPHABETA_2021,
  EX_ML_2021,
  EX_SHEET1_1718,
];

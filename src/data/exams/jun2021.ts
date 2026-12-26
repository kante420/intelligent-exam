import { ProblemCollection } from '../../types';

export const EXAM_JUN_2021: ProblemCollection = {
  id: 'exam-jun-2021',
  kind: 'exam',
  title: 'June 2021 — Official Exam',
  subtitle: 'Intelligent Systems (2020/2021) · 25 June 2021',
  year: '2021',
  sourceFile: 'june2021.pdf',
  description:
    'Full official UCLM exam covering Labyrinth State-Space Formulation, DFS (Tree vs. Graph) & A* Search, Alpha-Beta Pruning & 3-Player Minimax, Q-Learning without terminal states, Genetic Algorithm design for Number Partitioning, and Decision Tree learning (with expert-forced root) & Laplace Pruning.',
  problems: [
    // =========================================================================
    // PROBLEM 1: Labyrinth State-Space Search
    // =========================================================================
    {
      id: 'jun2021-q1',
      number: 'Q.1',
      title: 'Labyrinth Navigation: Formulation, DFS (Tree/Graph) & A*',
      points: '3 points',
      topics: ['Problem Formulation', 'DFS Tree-Search', 'DFS Graph-Search', 'Manhattan Heuristic', 'A* Search'],
      unitIds: ['unit-2', 'unit-3'],
      statement:
        'An agent must exit the labyrinth shown in the figure below. Rows are indexed `0, 1, 2, 3` and columns `a, b, c, d, e`. The agent can move in four equal-cost directions, tested strictly in the order: **right ($\\to$), down ($\\downarrow$), left ($\\leftarrow$), up ($\\uparrow$)**. Moves hitting a wall are ineligible. Ties in `open` are broken by choosing the **oldest node**.',
      figures: [
        {
          src: '/figures/exams/jun2021_q1_labyrinth.png',
          caption: 'Labyrinth to be solved (start at c3, green exit arrow to b0) and movement examples 1 & 2.',
        },
      ],
      dataTables: [
        {
          caption: 'Legal moves per labyrinth cell in exact test order (→, ↓, ←, ↑)',
          headers: ['Cell', '→ (Right)', '↓ (Down)', '← (Left)', '↑ (Up)', 'Manhattan h to (b,0)'],
          rows: [
            ['(c, 3) [Start]', '(d, 3)', '—', '(b, 3)', '—', '4'],
            ['(d, 3)', '—', '—', '(c, 3)', '(d, 2)', '5'],
            ['(b, 3)', '(c, 3)', '—', '(a, 3)', '—', '3'],
            ['(a, 3)', '(b, 3)', '—', '—', '(a, 2)', '4'],
            ['(a, 2)', '—', '(a, 3)', '—', '—', '3'],
            ['(d, 2)', '—', '(d, 3)', '(c, 2)', '(d, 1)', '4'],
            ['(d, 1)', '—', '(d, 2)', '(c, 1)', '—', '3'],
            ['(c, 1)', '(d, 1)', '—', '—', '—', '2'],
            ['(c, 2)', '(d, 2)', '—', '(b, 2)', '—', '3'],
            ['(b, 2)', '(c, 2)', '—', '—', '(b, 1)', '2'],
            ['(b, 1)', '—', '(b, 2)', '(a, 1)', '(b, 0)', '1'],
            ['(a, 1)', '(b, 1)', '—', '—', '—', '2'],
            ['(b, 0) [Goal]', '—', '—', '—', '—', '0'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jun2021-q1a',
          label: '(a)',
          prompt: 'Formalise this situation as a state space search problem (states, actions, successor function, initial state, goal test, and path cost). [0.5p]',
          steps: [
            {
              title: 'Six-Component Search Problem Formulation',
              methodUsed: 'Formal Problem Formulation (Unit 2)',
              unitRef: 'unit-2',
              explanation:
                'Following UCLM Unit 2 (Slide 24):\n1. **State space:** Pairs $(col, row)$ giving the agent’s grid coordinates, where $col \\in \\{a, b, c, d\\}$ and $row \\in \\{1, 2, 3\\}$ inside the labyrinth, plus the exit cell $(b, 0)$ immediately outside the opening ($13$ reachable states total).\n2. **Initial state:** $s_0 = (c, 3)$.\n3. **Actions:** $\\text{PossibleActions}(s) \\subseteq \\{\\to, \\downarrow, \\leftarrow, \\uparrow\\}$, including only those directions not blocked by a labyrinth wall (tested in the order $\\to, \\downarrow, \\leftarrow, \\uparrow$).\n4. **Successor function:** Moving from $(col, row)$ applies unit coordinate shifts:\n   - $\\to$: $(col + 1, row)$\n   - $\\downarrow$: $(col, row + 1)$\n   - $\\leftarrow$: $(col - 1, row)$\n   - $\\uparrow$: $(col, row - 1)$\n   whenever no wall separates the two squares.\n5. **Goal test:** $\\text{TestGoal}(s) \\iff s = (b, 0)$ (the agent has exited through the opening above $(b, 1)$).\n6. **Path cost:** Additive unit step cost, $\\text{Cost}(s, a) = 1$ for every move, so $g(n) = \\text{depth}(n)$.',
            },
          ],
          finalAnswer:
            '**States:** $(col, row) \\in (\\{a,b,c,d\\}\\times\\{1,2,3\\}) \\cup \\{(b,0)\\}$ · **Initial:** $(c,3)$ · **Actions:** $\\{\\to,\\downarrow,\\leftarrow,\\uparrow\\}$ when not wall-blocked · **Successors:** unit grid step in the chosen direction · **Goal:** $(b,0)$ · **Step cost:** $1$ per move.',
        },
        {
          id: 'jun2021-q1b',
          label: '(b)',
          prompt: 'Apply depth-first search (DFS) in tree search. [0.5p]',
          steps: [
            {
              title: 'Trace DFS Tree-Search & Detect Infinite Cycle',
              methodUsed: 'DFS Tree-Search',
              unitRef: 'unit-2',
              explanation:
                'In **Tree-Search**, there is **no** `explored` set to reject repeated states. Because the action order is $(\\to, \\downarrow, \\leftarrow, \\uparrow)$ and DFS expands the first generated child first:\n- `c3₁` expands into `d3₂ (→)` and `b3₃ (←)`.\n- `d3₂` is extracted and expands into `c3₄ (←)` and `d2₅ (↑)` (note `←` precedes `↑`!).\n- `c3₄` is extracted and expands again into `d3₆ (→)` and `b3₇ (←)`.\n- `d3₆` is extracted and expands again into `c3₈ (←)` and `d2₉ (↑)` — repeating forever!',
              diagram: `DFS Tree-Search (Infinite Loop!):

(c3₁)
 ├── (d3₂) [→]
 │    ├── (c3₄) [←]
 │    │    ├── (d3₆) [→]
 │    │    │    ├── (c3₈) [←] → ... (infinite loop!)
 │    │    │    └── d2₉ [↑]
 │    │    └── b3₇ [←]
 │    └── d2₅ [↑]   (never reached!)
 └── b3₃ [←]        (never reached!)`,
              result:
                'DFS Tree-Search is INCOMPLETE here: it enters an infinite loop (c,3) → (d,3) → (c,3) → (d,3) → ... and NEVER reaches the exit (b,0).',
            },
          ],
          finalAnswer:
            '**No solution found (infinite loop).** Because DFS Tree-Search does not check for repeated states and action `←` precedes `↑`, the search oscillates indefinitely along $(c,3) \\xrightarrow{\\to} (d,3) \\xrightarrow{\\leftarrow} (c,3) \\xrightarrow{\\to} \\dots$, generating, exploring, and expanding infinitely many nodes.',
        },
        {
          id: 'jun2021-q1c',
          label: '(c)',
          prompt: 'Apply depth-first search (DFS) in graph search. [0.5p]',
          steps: [
            {
              title: 'Step-by-Step DFS Graph-Search Trace',
              methodUsed: 'DFS Graph-Search',
              unitRef: 'unit-2',
              explanation:
                'Adding the `explored` set breaks the $(c,3) \\leftrightarrow (d,3)$ cycle: when `c3₄` is extracted, $(c,3)$ is already in `explored` and is discarded, allowing DFS to proceed to `d2₅` and find the exit:',
              table: {
                caption: 'DFS Graph-Search execution trace (action order: →, ↓, ←, ↑)',
                headers: ['Step', 'Extracted', 'Action', 'Generated Children', 'Explored Set'],
                rows: [
                  ['1', 'c3₁ (d=0)', 'Expand', 'd3₂(→), b3₃(←)', '{c3}'],
                  ['2', 'd3₂ (d=1)', 'Expand', 'c3₄(←), d2₅(↑)', '{c3, d3}'],
                  ['3', 'c3₄', 'Closed (discard)', '—', '{c3, d3}'],
                  ['4', 'd2₅ (d=2)', 'Expand', 'd3₆(↓), c2₇(←), d1₈(↑)', '{c3, d3, d2}'],
                  ['5', 'd3₆', 'Closed (discard)', '—', '{c3, d3, d2}'],
                  ['6', 'c2₇ (d=3)', 'Expand', 'd2₉(→), b2₁₀(←)', '{c3, d3, d2, c2}'],
                  ['7', 'd2₉', 'Closed (discard)', '—', '{c3, d3, d2, c2}'],
                  ['8', 'b2₁₀ (d=4)', 'Expand', 'c2₁₁(→), b1₁₂(↑)', '{c3, d3, d2, c2, b2}'],
                  ['9', 'c2₁₁', 'Closed (discard)', '—', '{c3, d3, d2, c2, b2}'],
                  ['10', 'b1₁₂ (d=5)', 'Expand', 'b2₁₃(↓), a1₁₄(←), b0₁₅(↑)', '{c3, d3, d2, c2, b2, b1}'],
                  ['11', 'b2₁₃', 'Closed (discard)', '—', '{c3, d3, d2, c2, b2, b1}'],
                  ['12', 'a1₁₄ (d=6)', 'Expand', 'b1₁₆(→)', '{c3, d3, d2, c2, b2, b1, a1}'],
                  ['13', 'b1₁₆', 'Closed (discard)', '—', '{c3, d3, d2, c2, b2, b1, a1}'],
                  ['14', 'b0₁₅ (d=6)', 'GOAL!', '—', '{c3, d3, d2, c2, b2, b1, a1}'],
                ],
              },
              diagram: `Annotated DFS Graph-Search Tree:

(c3₁)
 ├── (d3₂) [→]
 │    ├── c3₄ [←] ══
 │    └── (d2₅) [↑]
 │         ├── d3₆ [↓] ══
 │         ├── (c2₇) [←]
 │         │    ├── d2₉ [→] ══
 │         │    └── (b2₁₀) [←]
 │         │         ├── c2₁₁ [→] ══
 │         │         └── (b1₁₂) [↑]
 │         │              ├── b2₁₃ [↓] ══
 │         │              ├── (a1₁₄) [←]
 │         │              │    └── b1₁₆ [→] ══
 │         │              └── [b0₁₅] [↑]  <-- GOAL (d=6, cost=6)
 │         └── d1₈ [↑] (open)
 └── b3₃ [←] (open)`,
              result:
                'Path: c3 → d3 → d2 → c2 → b2 → b1 → b0 (→, ↑, ←, ←, ↑, ↑) | Depth = 6 | Cost = 6 | Generated = 16 | Explored = 14 | Expanded = 7.',
            },
          ],
          finalAnswer:
            '**Path:** $(c,3) \\xrightarrow{\\to} (d,3) \\xrightarrow{\\uparrow} (d,2) \\xrightarrow{\\leftarrow} (c,2) \\xrightarrow{\\leftarrow} (b,2) \\xrightarrow{\\uparrow} (b,1) \\xrightarrow{\\uparrow} (b,0)$ · **Depth:** $6$ · **Cost:** $6$ · **Generated:** $16$ · **Explored:** $14$ · **Expanded:** $7$.',
        },
        {
          id: 'jun2021-q1d',
          label: '(d)',
          prompt: 'Propose one reasonable heuristic that is both admissible and consistent, and justify why both properties hold. [0.5p]',
          steps: [
            {
              title: 'Manhattan Distance Heuristic to the Exit (b, 0)',
              methodUsed: 'Relaxed-Problem Heuristic Design',
              unitRef: 'unit-3',
              formula: 'h(col, row) = |\\text{idx}(col) - \\text{idx}(b)| + |row - 0|',
              explanation:
                'Map columns to integers $a=1, b=2, c=3, d=4$, so the goal is $(2, 0)$ and $h(col, row) = |\\text{idx}(col) - 2| + row$.\n- **Admissibility ($h(n) \\le h^*(n)$):** Relaxing the labyrinth by removing all interior walls leaves a 4-connected grid where every move changes either column or row by $\\pm 1$ at cost $1$. The exact optimal cost in this relaxed problem is precisely the Manhattan distance $h(n)$. Because restoring the walls only restricts legal paths, the true cost $h^*(n)$ can never be smaller than $h(n)$ (and $h(b, 0) = 0$).\n- **Consistency ($h(n) \\le c(n, a, n\') + h(n\')$):** Every legal single-step move has cost $c(n, a, n\') = 1$ and changes exactly one coordinate by $\\pm 1$, so $|h(n) - h(n\')| = 1$. Hence $h(n) \\le 1 + h(n\')$ holds for every possible transition.',
            },
          ],
          finalAnswer:
            '**Manhattan distance** to the exit $(b, 0)$: $h(col, row) = |\\text{idx}(col) - \\text{idx}(b)| + |row - 0|$. It is **admissible** (exact cost of the relaxed wall-free grid, never overestimates) and **consistent** (each cost-1 orthogonal move changes $h$ by at most $1$, so $h(n) \\le 1 + h(n\')$ for every step).',
        },
        {
          id: 'jun2021-q1e',
          label: '(e)',
          prompt: 'Apply A* in graph search using the heuristic chosen in part (d). [1p]',
          steps: [
            {
              title: 'Step-by-Step A* Graph-Search Trace (Manhattan h)',
              methodUsed: 'A* Graph-Search',
              unitRef: 'unit-3',
              formula: 'f(n) = g(n) + h(n)',
              explanation:
                'Because Manhattan distance is **consistent**, A* Graph-Search is guaranteed to find the optimal path without needing node reopening. Ties in $f(n)$ are broken by choosing the **oldest node** (smallest generation number):',
              table: {
                caption: 'A* Graph-Search trace using Manhattan distance to (b, 0)',
                headers: ['Step', 'Extracted (g+h=f)', 'Status', 'Generated Children (g+h=f)', 'Explored'],
                rows: [
                  ['1', 'c3₁ (0+4=4)', 'Expand', 'd3₂(1+5=6), b3₃(1+3=4)', '{c3}'],
                  ['2', 'b3₃ (1+3=4)', 'Expand', 'c3₄(2+4=6), a3₅(2+4=6)', '{c3, b3}'],
                  ['3', 'd3₂ (1+5=6)', 'Expand', 'c3₆(2+4=6), d2₇(2+4=6)', '{c3, b3, d3}'],
                  ['4', 'c3₄ (2+4=6)', 'Closed (discard)', '—', '{c3, b3, d3}'],
                  ['5', 'a3₅ (2+4=6)', 'Expand', 'b3₈(3+3=6), a2₉(3+3=6)', '{c3, b3, d3, a3}'],
                  ['6', 'c3₆ (2+4=6)', 'Closed (discard)', '—', '{c3, b3, d3, a3}'],
                  ['7', 'd2₇ (2+4=6)', 'Expand', 'd3₁₀(3+5=8), c2₁₁(3+3=6), d1₁₂(3+3=6)', '{c3, b3, d3, a3, d2}'],
                  ['8', 'b3₈ (3+3=6)', 'Closed (discard)', '—', '{c3, b3, d3, a3, d2}'],
                  ['9', 'a2₉ (3+3=6)', 'Expand', 'a3₁₃(4+4=8)', '{c3, b3, d3, a3, d2, a2}'],
                  ['10', 'c2₁₁ (3+3=6)', 'Expand', 'd2₁₄(4+4=8), b2₁₅(4+2=6)', '{…, a2, c2}'],
                  ['11', 'd1₁₂ (3+3=6)', 'Expand', 'd2₁₆(4+4=8), c1₁₇(4+2=6)', '{…, c2, d1}'],
                  ['12', 'b2₁₅ (4+2=6)', 'Expand', 'c2₁₈(5+3=8), b1₁₉(5+1=6)', '{…, d1, b2}'],
                  ['13', 'c1₁₇ (4+2=6)', 'Expand', 'd1₂₀(5+3=8)', '{…, b2, c1}'],
                  ['14', 'b1₁₉ (5+1=6)', 'Expand', 'b2₂₁(6+2=8), a1₂₂(6+2=8), b0₂₃(6+0=6)', '{…, c1, b1}'],
                  ['15', 'b0₂₃ (6+0=6)', 'GOAL!', '—', '{…, c1, b1}'],
                ],
              },
              diagram: `Annotated A* Graph-Search Tree (f = g + h):

(c3₁) [0+4=4]
 ├── (d3₂) [1+5=6]
 │    ├── c3₆ [2+4=6] ══
 │    └── (d2₇) [2+4=6]
 │         ├── d3₁₀ [3+5=8] (open)
 │         ├── (c2₁₁) [3+3=6]
 │         │    ├── d2₁₄ [4+4=8] (open)
 │         │    └── (b2₁₅) [4+2=6]
 │         │         ├── c2₁₈ [5+3=8] (open)
 │         │         └── (b1₁₉) [5+1=6]
 │         │              ├── b2₂₁ [6+2=8] (open)
 │         │              ├── a1₂₂ [6+2=8] (open)
 │         │              └── [b0₂₃] [6+0=6] <-- GOAL (d=6, cost=6)
 │         └── (d1₁₂) [3+3=6]
 │              ├── d2₁₆ [4+4=8] (open)
 │              └── (c1₁₇) [4+2=6]
 │                   └── d1₂₀ [5+3=8] (open)
 └── (b3₃) [1+3=4]
      ├── c3₄ [2+4=6] ══
      └── (a3₅) [2+4=6]
           ├── b3₈ [3+3=6] ══
           └── (a2₉) [3+3=6]
                └── a3₁₃ [4+4=8] (open)`,
              result:
                'All nodes with f = 4 and f = 6 older than b0₂₃ are processed first; every f = 8 node is pruned!',
            },
          ],
          finalAnswer:
            '**Optimal Path:** $(c,3) \\xrightarrow{\\to} (d,3) \\xrightarrow{\\uparrow} (d,2) \\xrightarrow{\\leftarrow} (c,2) \\xrightarrow{\\leftarrow} (b,2) \\xrightarrow{\\uparrow} (b,1) \\xrightarrow{\\uparrow} (b,0)$ · **Depth:** $6$ · **Cost:** $6$ · **Generated:** $23$ · **Explored:** $15$ · **Expanded:** $11$.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 2: Alpha-Beta Pruning & 3-Player Minimax
    // =========================================================================
    {
      id: 'jun2021-q2',
      number: 'Q.2',
      title: 'Alpha-Beta Pruning & 3-Player Minimax',
      points: '1.5 points',
      topics: ['Alpha-Beta Pruning', 'Multiplayer Minimax', 'Adversarial Search'],
      unitIds: ['unit-4'],
      statement:
        'Part (a) applies 2-player Minimax with $\\alpha$-$\\beta$ pruning to Figure 1 (32 nodes). Part (b) applies the 3-player vector-utility Minimax adaptation to Figure 2, where a leaf with score $v$ at player $i$’s turn gives $v$ points to player $i$ and $v/2$ points to each of the other two players.',
      figures: [
        {
          src: '/figures/exams/jun2021_q2a_gametree.png',
          caption: 'Figure 1 (oriented upright): Two-player MAX/MIN game tree (32 nodes total).',
        },
        {
          src: '/figures/exams/jun2021_q2b_3player_tree.png',
          caption: 'Figure 2 (oriented upright): Three-player game tree (players 1, 2, 3 alternating).',
        },
      ],
      subQuestions: [
        {
          id: 'jun2021-q2a',
          label: '(a)',
          prompt: 'Apply Minimax with Alpha-Beta pruning to Figure 1. Annotate the process and report the number of nodes saved compared to regular Minimax.',
          steps: [
            {
              title: 'Node Labelling & Left-to-Right Alpha-Beta Execution',
              methodUsed: 'Alpha-Beta Search (Non-Strict α ≥ β)',
              unitRef: 'unit-4',
              explanation:
                'Since Figure 1 has unlabelled internal nodes, we label them systematically level-by-level left-to-right: root `A` (MAX); depth-1 MIN nodes `B, C, D`; depth-2 MAX nodes `E, F, G[16]` (under `B`), `H, I[12]` (under `C`), `J, K` (under `D`); depth-3 MIN internal nodes `M` (under `F`), `N, O` (under `H`), `P` (under `J`). Total nodes in Figure 1 = **$32$** ($1 + 3 + 7 + 12 + 9$).',
              table: {
                caption: 'Step-by-step Alpha-Beta trace on Figure 1',
                headers: ['Branch', 'Node (Type)', 'Incoming (α, β)', 'Evaluations & Cutoffs', 'Value / Pruned Nodes'],
                rows: [
                  ['Left (B)', 'E (MAX)', '(-∞, +∞)', '4, 13 → max = 13', 'E = 13 (B sets β = 13)'],
                  ['Left (B)', 'M (MIN)', '(-∞, 13)', '5, 10 → min = 5', 'M = 5 (F sets α = 5)'],
                  ['Left (B)', 'F (MAX)', '(-∞, 13)', 'M = 5, leaf 11 → max = 11 (< β=13)', 'F = 11 (B sets β = 11)'],
                  ['Left (B)', 'B (MIN)', '(-∞, +∞)', 'E=13, F=11, G=16 → min = 11', 'B = 11 → A sets α = 11'],
                  ['Mid (C)', 'N (MIN)', '(11, +∞)', 'First leaf = 1 → β = 1 ≤ α = 11 → PRUNE!', 'N = 1; PRUNES leaf [8]'],
                  ['Mid (C)', 'H (MAX)', '(11, +∞)', 'N = 1, leaf 9 → v = 9 (α stays 11). Call O(11, +∞).', 'Continues'],
                  ['Mid (C)', 'O (MIN)', '(11, +∞)', 'First leaf = 6 → β = 6 ≤ α = 11 → PRUNE!', 'O = 6; PRUNES leaf [12]'],
                  ['Mid (C)', 'C (MIN)', '(11, +∞)', 'H = max(1, 9, 6) = 9 → β = 9 ≤ α = 11 → PRUNE!', 'C = 9; PRUNES leaf I[12]'],
                  ['Right (D)', 'P (MIN)', '(11, +∞)', 'Under J(11,+∞): leaves 10, 8 (v=10); call P(11,+∞): first leaf = 2 → β = 2 ≤ α = 11 → PRUNE!', 'P = 2; PRUNES leaves [5], [7]'],
                  ['Right (D)', 'D (MIN)', '(11, +∞)', 'J = max(10, 8, 2) = 10 → β = 10 ≤ α = 11 → PRUNE!', 'D = 10; PRUNES K and its leaves [7], [4]'],
                ],
              },
              diagram: `Annotated Alpha-Beta Tree (32 nodes total; 24 visited; 8 saved = X):

                              A (MAX) = 11  [α: -∞→11]  ★ Choose B (left)
            ┌───────────────────────────┼─────────────────────────────┐
       B (MIN) = 11                C (MIN) = 9                   D (MIN) = 10
       [β: 13→11]                 [α=11, β=9 ≤ α!]              [α=11, β=10 ≤ α!]
      ┌─────┼──────┐               ┌────────┴────────┐           ┌───────┴───────┐
    E=13  F=11   G[16]           H=9               X I[12]     J=10            X K
    ┌─┴─┐ ┌─┴──┐               ┌──┼──┐                        ┌─┼──┐          ┌─┴─┐
   [4][13]M=5 [11]           N=1 [9] O=6                   [10][8] P=2       X[7] X[4]
          ┌┴┐                ┌┴┐     ┌┴┐                          ┌┼─┐
         [5][10]           [1]X[8] [6]X[12]                     [2]X[5]X[7]

Pruned (saved) nodes = 8:  { leaf 8 (under N), leaf 12 (under O), leaf 12 (I),
                             leaf 5 & leaf 7 (under P), internal node K, leaf 7 & leaf 4 (under K) }`,
              result: 'Root value = 11 (left branch B). Exactly 8 of 32 nodes are pruned (24 explored vs. 32 in regular Minimax).',
            },
          ],
          finalAnswer:
            '**Root Value:** $11$ (**left branch** from the root) · **Nodes Saved:** **$8$ nodes** out of $32$ total ($24$ explored vs. $32$ in standard Minimax): leaf `8` under `N`, leaf `12` under `O`, leaf `12` (`I`) under `C`, leaves `5` and `7` under `P`, and the entire subtree `K` (internal node `K` plus leaves `7` and `4`).',
        },
        {
          id: 'jun2021-q2b',
          label: '(b)',
          prompt: 'Apply the 3-player adaptation of Minimax to Figure 2, showing all backed-up utility vectors and identifying the action chosen by Player 1.',
          steps: [
            {
              title: 'Convert Every Leaf Scalar to a 3-Player Utility Vector ⟨P1, P2, P3⟩',
              methodUsed: 'Multiplayer Minimax (Unit 4, Slides 24–25)',
              unitRef: 'unit-4',
              explanation:
                'In multiplayer Minimax, each node backs up a vector $\\langle v_1, v_2, v_3 \\rangle$, and when it is Player $p$’s turn, Player $p$ chooses the child maximizing component $v_p$ (with **no** $\\alpha$-$\\beta$ pruning). By the problem’s rule, a leaf with value $v$ at Player $i$’s level receives $v$ for Player $i$ and $v/2$ for the other two players:',
              table: {
                caption: 'Leaf utility vectors ⟨P1, P2, P3⟩ for all 12 leaves in Figure 2',
                headers: ['Leaf (Parent)', 'Turn Level', 'Raw Value', 'Vector ⟨P1, P2, P3⟩'],
                rows: [
                  ['Left-most 4 (under E)', 'Player 1', '4', '⟨4, 2, 2⟩'],
                  ['13 (under E)', 'Player 1', '13', '⟨13, 6.5, 6.5⟩'],
                  ['5 (under M)', 'Player 2', '5', '⟨2.5, 5, 2.5⟩'],
                  ['10 (under M)', 'Player 2', '10', '⟨5, 10, 5⟩'],
                  ['11 (under F)', 'Player 1', '11', '⟨11, 5.5, 5.5⟩'],
                  ['16 (under B)', 'Player 3', '16', '⟨8, 8, 16⟩'],
                  ['1 (under N)', 'Player 2', '1', '⟨0.5, 1, 0.5⟩'],
                  ['8 (under N)', 'Player 2', '8', '⟨4, 8, 4⟩'],
                  ['9 (under H)', 'Player 1', '9', '⟨9, 4.5, 4.5⟩'],
                  ['6 (under O)', 'Player 2', '6', '⟨3, 6, 3⟩'],
                  ['12 (under O)', 'Player 2', '12', '⟨6, 12, 6⟩'],
                  ['12 (under C)', 'Player 3', '12', '⟨6, 6, 12⟩'],
                ],
              },
            },
            {
              title: 'Bottom-Up Vector Propagation',
              methodUsed: 'Component-Wise Maximization per Player',
              unitRef: 'unit-4',
              explanation:
                'Propagate vectors bottom-up (no ties occur at any internal node):',
              calculation:
                'Depth 3 — Player 1 maximizes 1st component (v₁):\n  • M: max_P1(⟨2.5, 5, 2.5⟩, ⟨5, 10, 5⟩)   → ⟨5, 10, 5⟩     (5 > 2.5)\n  • N: max_P1(⟨0.5, 1, 0.5⟩, ⟨4, 8, 4⟩)    → ⟨4, 8, 4⟩      (4 > 0.5)\n  • O: max_P1(⟨3, 6, 3⟩, ⟨6, 12, 6⟩)       → ⟨6, 12, 6⟩     (6 > 3)\n\nDepth 2 — Player 3 maximizes 3rd component (v₃):\n  • E: max_P3(⟨4, 2, 2⟩, ⟨13, 6.5, 6.5⟩)   → ⟨13, 6.5, 6.5⟩ (6.5 > 2)\n  • F: max_P3(M=⟨5, 10, 5⟩, ⟨11, 5.5, 5.5⟩) → ⟨11, 5.5, 5.5⟩ (5.5 > 5)\n  • H: max_P3(N=⟨4, 8, 4⟩, ⟨9, 4.5, 4.5⟩, O=⟨6, 12, 6⟩) → ⟨6, 12, 6⟩ (6 > 4.5 > 4)\n\nDepth 1 — Player 2 maximizes 2nd component (v₂):\n  • B (Left):  max_P2(E=⟨13, 6.5, 6.5⟩, F=⟨11, 5.5, 5.5⟩, 16=⟨8, 8, 16⟩) → ⟨8, 8, 16⟩  (8 > 6.5 > 5.5)\n  • C (Right): max_P2(H=⟨6, 12, 6⟩, 12=⟨6, 6, 12⟩)                        → ⟨6, 12, 6⟩  (12 > 6)\n\nDepth 0 (Root A) — Player 1 maximizes 1st component (v₁):\n  • A: max_P1(B=⟨8, 8, 16⟩, C=⟨6, 12, 6⟩)  → ⟨8, 8, 16⟩     (8 > 6)  ★ Player 1 chooses LEFT branch (B)!',
              diagram: `Annotated 3-Player Minimax Tree ⟨P1, P2, P3⟩:

                           Root A (P1): ⟨8, 8, 16⟩  ★ Choose LEFT (B)
                     ┌────────────────────┴────────────────────┐
              B (P2): ⟨8, 8, 16⟩                        C (P2): ⟨6, 12, 6⟩
         ┌───────────┼───────────┐                     ┌────────┴────────┐
    E (P3)        F (P3)       [16]               H (P3)               [12]
  ⟨13,6.5,6.5⟩ ⟨11,5.5,5.5⟩  ⟨8,8,16⟩           ⟨6,12,6⟩             ⟨6,6,12⟩
    ┌───┴───┐    ┌───┴───┐                  ┌──────┼──────┐
   [4]    [13] M(P1)    [11]              N(P1)   [9]   O(P1)
 ⟨4,2,2⟩⟨13,6.5,6.5⟩⟨5,10,5⟩⟨11,5.5,5.5⟩ ⟨4,8,4⟩⟨9,4.5,4.5⟩⟨6,12,6⟩
               ┌─┴─┐                     ┌─┴─┐          ┌─┴─┐
              [5] [10]                  [1] [8]        [6] [12]`,
              result: 'Root vector = ⟨8, 8, 16⟩; Player 1 chooses the LEFT branch (getting 8 vs. 6 on the right).',
            },
          ],
          finalAnswer:
            '**Root Utility Vector:** $\\langle 8,\\; 8,\\; 16 \\rangle$ · **Action chosen by Player 1:** the **left branch** (`A → B`), because Player 1’s payoff is $8$ on the left branch vs. $6$ on the right branch ($\\langle 6, 12, 6 \\rangle$).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 3: Q-Learning (5 steps, no terminal states)
    // =========================================================================
    {
      id: 'jun2021-q3',
      number: 'Q.3',
      title: 'Q-Learning Execution, Policy Evaluation & Exploration Need',
      points: '2 points',
      topics: ['Q-Learning', 'Reinforcement Learning', 'Exploration vs Exploitation', 'Discount Factor'],
      unitIds: ['unit-5'],
      statement:
        'Consider the deterministic 4-state transition graph `{A, B, C, D}` with actions `{a, b}` and no final states, together with the initial Q-table $\\hat{Q}(s, a)$ shown below. Using Q-Learning with $\\alpha = 0.5$ and $\\gamma = 1$, execute the first 5 steps of an episode starting in state $A$, keeping the Q-table updated at every step. Then extract the resulting policy, determine whether it is optimal, and reason whether executing more steps in this infinite episode would improve it or if additional decisions are required.',
      figures: [
        {
          src: '/figures/exams/jun2021_q3_qlearning.png',
          caption: 'Deterministic Q-Learning transition graph with local rewards and initial Q-table.',
        },
      ],
      dataTables: [
        {
          caption: 'Deterministic transition and reward model',
          headers: ['State s', 'Action a → (s′, r)', 'Action b → (s′, r)', 'Initial Q̂(s, a)', 'Initial Q̂(s, b)'],
          rows: [
            ['A', 'B (r = 10)', 'C (r = 20)', '1', '0'],
            ['B', 'C (r = 20)', 'D (r = 50)', '5', '2'],
            ['C', 'B (r = 60)', 'D (r = 30)', '1', '3'],
            ['D', 'A (r = 70)', 'B (r = 50)', '5', '2'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'jun2021-q3a',
          label: 'Part 1',
          prompt: 'Perform the first 5 steps of the episode starting at state A (α = 0.5, γ = 1) and show the updated Q-table.',
          steps: [
            {
              title: 'Q-Learning Update Formula (Non-Terminal Transitions)',
              methodUsed: 'Q-Learning (Greedy Action Selection)',
              unitRef: 'unit-5',
              formula: '\\hat{Q}(s, a) \\leftarrow (1 - \\alpha)\\hat{Q}(s, a) + \\alpha \\Big( r + \\gamma \\max_{a\'} \\hat{Q}(s\', a\') \\Big)',
              explanation:
                'With $\\alpha = 0.5$ and $\\gamma = 1$, each update simplifies to $\\hat{Q}(s, a) \\leftarrow 0.5\\,\\hat{Q}(s, a) + 0.5\\,(r + \\max_{a\'} \\hat{Q}(s\', a\'))$. Since no exploration parameter is given, the agent selects the greedy action $a = \\arg\\max_{a\'} \\hat{Q}(s, a\')$ at every step.',
            },
            {
              title: 'Step-by-Step 5-Step Execution Trace',
              methodUsed: 'Iterative TD Updates',
              unitRef: 'unit-5',
              explanation: 'Execute 5 consecutive transitions starting from $s_0 = A$:',
              calculation:
                'Step 1 (s = A): Q̂(A, a)=1 > Q̂(A, b)=0 ⇒ choose a → (s′ = B, r = 10)\n  max Q̂(B, ·) = max(5, 2) = 5  ⇒  y = 10 + 1·5 = 15\n  Q̂(A, a) ← 0.5(1) + 0.5(15) = 8.0\n\nStep 2 (s = B): Q̂(B, a)=5 > Q̂(B, b)=2 ⇒ choose a → (s′ = C, r = 20)\n  max Q̂(C, ·) = max(1, 3) = 3  ⇒  y = 20 + 1·3 = 23\n  Q̂(B, a) ← 0.5(5) + 0.5(23) = 14.0\n\nStep 3 (s = C): Q̂(C, b)=3 > Q̂(C, a)=1 ⇒ choose b → (s′ = D, r = 30)\n  max Q̂(D, ·) = max(5, 2) = 5  ⇒  y = 30 + 1·5 = 35\n  Q̂(C, b) ← 0.5(3) + 0.5(35) = 19.0\n\nStep 4 (s = D): Q̂(D, a)=5 > Q̂(D, b)=2 ⇒ choose a → (s′ = A, r = 70)\n  max Q̂(A, ·) = max(8.0, 0) = 8.0  ⇒  y = 70 + 1·8.0 = 78.0\n  Q̂(D, a) ← 0.5(5) + 0.5(78.0) = 41.5\n\nStep 5 (s = A): Q̂(A, a)=8.0 > Q̂(A, b)=0 ⇒ choose a → (s′ = B, r = 10)\n  max Q̂(B, ·) = max(14.0, 2) = 14.0  ⇒  y = 10 + 1·14.0 = 24.0\n  Q̂(A, a) ← 0.5(8.0) + 0.5(24.0) = 16.0',
              table: {
                caption: 'Updated Q-table after 5 steps',
                headers: ['State s', 'Q̂(s, a)', 'Q̂(s, b)', 'Greedy Policy π(s)'],
                rows: [
                  ['A', '16.0', '0.0', 'a (→ B)'],
                  ['B', '14.0', '2.0', 'a (→ C)'],
                  ['C', '1.0', '19.0', 'b (→ D)'],
                  ['D', '41.5', '2.0', 'a (→ A)'],
                ],
              },
              result: 'After 5 steps, the agent is in state B with Q̂(A,a)=16, Q̂(B,a)=14, Q̂(C,b)=19, Q̂(D,a)=41.5.',
            },
          ],
          finalAnswer:
            'Updated Q-values: **$\\hat{Q}(A,a)=16.0$**, **$\\hat{Q}(B,a)=14.0$**, **$\\hat{Q}(C,b)=19.0$**, **$\\hat{Q}(D,a)=41.5$** (all other entries unchanged: $\\hat{Q}(A,b)=0, \\hat{Q}(B,b)=2, \\hat{Q}(C,a)=1, \\hat{Q}(D,b)=2$).',
        },
        {
          id: 'jun2021-q3b',
          label: 'Part 2',
          prompt: 'What is the obtained policy? Is it optimal? Would running more steps improve it, or are additional decisions needed?',
          steps: [
            {
              title: 'Policy Optimality & Why Pure Greedy Execution Stalls',
              methodUsed: 'Exploration–Exploitation & Improper-Policy Analysis',
              unitRef: 'unit-5',
              explanation:
                '1. **Obtained policy:** $\\pi(A)=a,\\; \\pi(B)=a,\\; \\pi(C)=b,\\; \\pi(D)=a$, which traces the 4-step cycle $A \\xrightarrow{10} B \\xrightarrow{20} C \\xrightarrow{30} D \\xrightarrow{70} A$ with average reward $\\frac{10+20+30+70}{4} = 32.5$ per step.\n2. **Is it optimal? NO!** Higher-reward cycles exist immediately in the graph:\n   - Cycle $B \\xrightarrow{b, 50} D \\xrightarrow{b, 50} B$ earns **$50$ per step** (and from $A$, $A \\xrightarrow{b, 20} C \\xrightarrow{a, 60} B$ enters it with higher rewards than $A \\to B$!).\n   - Cycle $A \\xrightarrow{a, 10} B \\xrightarrow{b, 50} D \\xrightarrow{a, 70} A$ earns $130/3 \\approx 43.33$ per step, and $B \\xrightarrow{a, 20} C \\xrightarrow{a, 60} B$ earns $40$ per step.\n3. **Will executing more steps improve the policy? NO!** Because all rewards are strictly positive, every pass around the cycle $A \\to B \\to C \\to D \\to A$ strictly **increases** $\\hat{Q}(A,a), \\hat{Q}(B,a), \\hat{Q}(C,b), \\hat{Q}(D,a)$ further, while the untried actions $(A,b), (B,b), (C,a), (D,b)$ stay frozen at $(0, 2, 1, 2)$. A purely greedy agent will repeat this suboptimal loop forever and **never** discover the better actions.\n4. **Additional decisions required:**\n   - **Introduce an exploration mechanism** (e.g., $\\varepsilon$-greedy selection or an exploration function $f(u, n)$) so every state-action pair is tried sufficiently often.\n   - **Set a discount factor $\\gamma < 1$** (and/or decaying learning rate $\\alpha$): because there are **no terminal states** and all rewards are positive, with $\\gamma = 1$ every policy is *improper* and all Q-values diverge to $+\\infty$ instead of converging!',
            },
          ],
          finalAnswer:
            '**Policy:** $\\pi = \\{A\\!:\\!a,\\; B\\!:\\!a,\\; C\\!:\\!b,\\; D\\!:\\!a\\}$ (avg $32.5$/step). **Optimal?** **No** (e.g., $B \\leftrightarrow D$ via `b` yields $50$/step). **More steps enough?** **No** — greedy selection stays trapped in the $A\\to B\\to C\\to D\\to A$ loop forever. **Required changes:** add **exploration** ($\\varepsilon$-greedy or exploration function) and use **$\\gamma < 1$** so Q-values converge instead of diverging to $+\\infty$.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 4: Number Partitioning via Genetic Algorithms
    // =========================================================================
    {
      id: 'jun2021-q4',
      number: 'Q.4',
      title: 'Genetic Algorithm Formulation for Number Partitioning',
      points: '2 points',
      topics: ['Genetic Algorithms', 'Binary Representation', 'Fitness Conversion', 'Roulette Selection', 'Crossover'],
      unitIds: ['unit-6', 'unit-8'],
      statement:
        'Given $n$ natural numbers $R = \\{r_1, \\dots, r_n\\}$, partition $R$ into two disjoint sets $A$ and $B$ ($A \\cup B = R,\\; A \\cap B = \\emptyset$) minimizing $\\big|\\sum_{r_i \\in A} r_i - \\sum_{r_j \\in B} r_j\\big|$ using a Genetic Algorithm. Concrete instance: $R = \\{r_1=5, r_2=4, r_3=1, r_4=8, r_5=3, r_6=9, r_7=5\\}$ (total sum $35$).',
      subQuestions: [
        {
          id: 'jun2021-q4a',
          label: '(a)',
          prompt: 'Describe formally how to represent chromosomes and provide two detailed examples on R = {5, 4, 1, 8, 3, 9, 5}.',
          steps: [
            {
              title: 'Binary Vector Encoding & Two Concrete Chromosomes',
              methodUsed: 'Combinatorial Representation (Unit 6 & 8)',
              unitRef: 'unit-6',
              formula: 'c = (c_1, c_2, \\dots, c_n) \\in \\{0, 1\\}^n, \\qquad c_i = \\begin{cases} 0 & \\text{if } r_i \\in A \\\\ 1 & \\text{if } r_i \\in B \\end{cases}',
              explanation:
                'A **binary string of length $n$** guarantees that every element $r_i$ belongs to **exactly one** of $A$ or $B$, so $A \\cup B = R$ and $A \\cap B = \\emptyset$ hold automatically for all $|C| = 2^n$ configurations (no infeasible individuals exist). *(Optional note: fixing $c_1 = 0$ eliminates complement symmetry $c \\leftrightarrow \\bar{c}$ and halves $|C|$ to $2^{n-1}$.)*\n\nFor $R = (5, 4, 1, 8, 3, 9, 5)$ ($n = 7$):\n- **Individual $I_1 = (1, 0, 0, 1, 0, 0, 1)$:** $A_1 = \\{r_2=4, r_3=1, r_5=3, r_6=9\\}$ ($\\sum A_1 = 17$), $B_1 = \\{r_1=5, r_4=8, r_7=5\\}$ ($\\sum B_1 = 18$).\n- **Individual $I_2 = (1, 1, 0, 0, 1, 0, 0)$:** $A_2 = \\{r_3=1, r_4=8, r_6=9, r_7=5\\}$ ($\\sum A_2 = 23$), $B_2 = \\{r_1=5, r_2=4, r_5=3\\}$ ($\\sum B_2 = 12$).',
            },
          ],
          finalAnswer:
            'Binary vector $c \\in \\{0,1\\}^n$ ($0 \\Rightarrow A$, $1 \\Rightarrow B$). Examples on $R=(5,4,1,8,3,9,5)$: **$I_1 = (1,0,0,1,0,0,1)$** ($\\sum A=17, \\sum B=18$) and **$I_2 = (1,1,0,0,1,0,0)$** ($\\sum A=23, \\sum B=12$).',
        },
        {
          id: 'jun2021-q4b',
          label: '(b)',
          prompt: 'Describe formally the fitness function for this representation and apply it to the two individuals from part (a).',
          steps: [
            {
              title: 'Objective Function & Maximization Fitness Conversion',
              methodUsed: 'Fitness Design for Minimization GAs',
              unitRef: 'unit-8',
              formula: 'd(c) = \\left|\\sum_{i=1}^{n} (1 - c_i) r_i - \\sum_{i=1}^{n} c_i r_i\\right| = \\left|\\sum_{i=1}^{n} (1 - 2 c_i) r_i\\right|, \\qquad f\'(c) = \\frac{1}{1 + d(c)}',
              explanation:
                'The original problem **minimizes** $d(c) \\ge 0$ (whose theoretical optimum can be $d(c^*) = 0$). Because fitness-proportionate selection in a GA requires **maximizing** a positive fitness score, we apply the UCLM Unit 8 Slide 32 inverse conversion $f\'(c) = \\frac{1}{1 + d(c)} \\in (0, 1]$ (adding $1$ in the denominator prevents division by zero when $d(c) = 0$; higher $f\'(c)$ means a better partition). *(An equivalent alternative is $f\'(c) = S - d(c)$ where $S = \\sum_{i=1}^n r_i = 35$, which is also strictly non-negative and maximized at $d=0$.)*',
              calculation:
                '• For I₁ = (1,0,0,1,0,0,1):\n    d(I₁) = |17 - 18| = 1\n    f′(I₁) = 1 / (1 + 1) = 1/2 = 0.5000\n\n• For I₂ = (1,1,0,0,1,0,0):\n    d(I₂) = |23 - 12| = 11\n    f′(I₂) = 1 / (1 + 11) = 1/12 ≈ 0.0833',
            },
          ],
          finalAnswer:
            'Difference $d(c) = \\big|\\sum_{i=1}^n (1-2c_i)r_i\\big|$ (to minimize), converted to maximization fitness **$f\'(c) = \\frac{1}{1 + d(c)}$**. Evaluations: **$d(I_1)=1 \\Rightarrow f\'(I_1) = 0.5000$** and **$d(I_2)=11 \\Rightarrow f\'(I_2) = \\frac{1}{12} \\approx 0.0833$**.',
        },
        {
          id: 'jun2021-q4c',
          label: '(c)',
          prompt: 'If the population had only these two individuals, compute their selection probabilities under fitness-proportionate selection and justify.',
          steps: [
            {
              title: 'Roulette-Wheel Selection Probabilities',
              methodUsed: 'Fitness-Proportionate Selection (Unit 8)',
              unitRef: 'unit-8',
              formula: 'p_{\\text{sel}}(I_k) = \\frac{f\'(I_k)}{f\'(I_1) + f\'(I_2)}',
              explanation:
                'Using raw $d(c)$ directly would wrongly assign higher probability to the *worse* individual $I_2$ ($11/12$ vs. $1/12$), and using $f_{\\max} - d(c)$ with only 2 individuals would assign $p(I_2) = 0$ (zero diversity). Using our transformed maximization fitness $f\'(c) = \\frac{1}{1 + d(c)}$:',
              calculation:
                'Sum of fitnesses: f′(I₁) + f′(I₂) = 1/2 + 1/12 = 7/12 ≈ 0.5833\n\np_sel(I₁) = (1/2) / (7/12)  = 6/7 ≈ 0.8571  (85.71%)\np_sel(I₂) = (1/12) / (7/12) = 1/7 ≈ 0.1429  (14.29%)',
              result: 'Better individual I₁ (difference 1) is 6 times more likely to be selected than I₂ (difference 11), while I₂ still retains non-zero probability (14.29%) to preserve diversity.',
            },
          ],
          finalAnswer:
            '**$p_{\\text{sel}}(I_1) = \\frac{6}{7} \\approx 0.8571$ ($85.71\\%$)** and **$p_{\\text{sel}}(I_2) = \\frac{1}{7} \\approx 0.1429$ ($14.29\\%$)**.',
        },
        {
          id: 'jun2021-q4d',
          label: '(d)',
          prompt: 'Which crossover operator is most suitable for this problem? Apply it to I₁ and I₂ with detailed explanation.',
          steps: [
            {
              title: 'Binary Crossover Selection & Execution (One-Point Crossover)',
              methodUsed: 'One-Point Binary Crossover',
              unitRef: 'unit-8',
              explanation:
                'Because the chromosome is an **unconstrained binary vector** $\\{0,1\\}^7$, standard binary crossover operators — **one-point**, **two-point**, or **uniform crossover** — are all **closed** (they always produce valid partitions without needing repair). *(Uniform crossover is especially well-suited here because gene positions have no spatial adjacency meaning, while one-point crossover is the simplest classic choice.)*\n\nApplying **one-point crossover** at cut point $k = 3$ (between gene 3 and gene 4):',
              calculation:
                'Parent I₁ = (1, 0, 0 | 1, 0, 0, 1)\nParent I₂ = (1, 1, 0 | 0, 1, 0, 0)\n\nExchange tails (positions 4..7):\n• Child C₁ = (1, 0, 0 | 0, 1, 0, 0)  → A={4,1,8,9,5}=27, B={5,3}=8   ⇒ d(C₁)=19, f′(C₁)=1/20=0.05\n• Child C₂ = (1, 1, 0 | 1, 0, 0, 1)  → A={1,3,9}=13,     B={5,4,8,5}=22 ⇒ d(C₂)=9,  f′(C₂)=1/10=0.10',
            },
          ],
          finalAnswer:
            '**One-point (or uniform/two-point) binary crossover**, since every binary offspring is automatically a valid partition. With one-point crossover at $k=3$: **`C₁ = (1, 0, 0, 0, 1, 0, 0)`** ($d=19$) and **`C₂ = (1, 1, 0, 1, 0, 0, 1)`** ($d=9$).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 5: Plant Branch Decision Tree (Forced Root STALK) & Pruning
    // =========================================================================
    {
      id: 'jun2021-q5',
      number: 'Q.5',
      title: 'Decision Tree Learning (Expert Root) & Laplace Pruning',
      points: '2 points',
      topics: ['Decision Trees', 'Classification Error', 'Laplace Error Pruning'],
      unitIds: ['unit-10'],
      statement:
        'Consider the 15-instance plant-pruning dataset with attributes `GREEN` $\\in \\{\\text{YES}, \\text{NO}\\}$, `STALK` $\\in \\{\\text{long}, \\text{medium}, \\text{short}\\}$, `LEAF` $\\in \\{\\text{long}, \\text{short}\\}$, and target class `PRUNE` $\\in \\{\\text{YES}, \\text{NO}\\}$. An expert specifies that **`STALK` must be used as the root**. Break attribute ties in order `GREEN, STALK, LEAF`, and class ties in listed order (`YES` before `NO`).',
      dataTables: [
        {
          caption: 'Plant branch dataset (N = 15: 6 YES, 9 NO)',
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
          id: 'jun2021-q5a',
          label: '(a)',
          prompt: 'Construct the decision tree using STALK as the root and the Classification Error criterion for all remaining splits.',
          steps: [
            {
              title: 'Root Split on Expert-Selected Attribute STALK (N = 15)',
              methodUsed: 'Forced Root Split',
              unitRef: 'unit-10',
              explanation:
                'Partition the 15 instances by `STALK` (counts written `(#YES, #NO)`):\n- **`STALK = long`** (instances 1, 6, 12, 13): `0 YES, 4 NO` $\\implies$ **pure leaf `NO (0, 4)`**.\n- **`STALK = medium`** (instances 4, 5, 7, 9, 11, 15): `2 YES, 4 NO` ($N = 6$, impure $\\to$ split with `{GREEN, LEAF}`).\n- **`STALK = short`** (instances 2, 3, 8, 10, 14): `4 YES, 1 NO` ($N = 5$, impure $\\to$ split with `{GREEN, LEAF}`).',
            },
            {
              title: 'Branch STALK = medium (N = 6: 2 YES, 4 NO)',
              methodUsed: 'Classification Error Criterion',
              unitRef: 'unit-10',
              explanation: 'Evaluate `{GREEN, LEAF}` on `{4, 5, 7, 9, 11, 15}`:',
              table: {
                caption: 'Split comparison under STALK = medium (N = 6)',
                headers: ['Attribute', 'Branches: (YES, NO) → Majority (Errors)', 'Total Errors'],
                rows: [
                  ['GREEN', 'YES: (1, 2) → NO (1 err);  NO: (1, 2) → NO (1 err)', '2 / 6 (33.3%)'],
                  ['LEAF ★', 'long: (2, 1) → YES (1 err);  short: (0, 3) → NO (0 err)', '1 / 6 (16.7%)'],
                ],
              },
              calculation:
                'Select LEAF:\n  • LEAF = short (4, 5, 15): pure leaf NO (0, 3).\n  • LEAF = long  (7, 9, 11): 2 YES, 1 NO → only attribute GREEN remains:\n      - GREEN = YES (#7):      pure leaf YES (1, 0)\n      - GREEN = NO  (#9, #11): 1 YES, 1 NO (contradictory!) → tie-break picks YES (1, 1)',
            },
            {
              title: 'Branch STALK = short (N = 5: 4 YES, 1 NO)',
              methodUsed: 'Classification Error Criterion',
              unitRef: 'unit-10',
              explanation: 'Evaluate `{GREEN, LEAF}` on `{2, 3, 8, 10, 14}`:',
              table: {
                caption: 'Split comparison under STALK = short (N = 5)',
                headers: ['Attribute', 'Branches: (YES, NO) → Majority (Errors)', 'Total Errors'],
                rows: [
                  ['GREEN ★', 'YES: (2, 0) → YES (0 err);  NO: (2, 1) → YES (1 err)', '1 / 5 (20.0%)'],
                  ['LEAF', 'long: (2, 0) → YES (0 err);  short: (2, 1) → YES (1 err)', '1 / 5 (20.0%)'],
                ],
              },
              calculation:
                'Tie at 1/5 between GREEN and LEAF → tie-break order (GREEN, STALK, LEAF) selects GREEN:\n  • GREEN = YES (#2, #3): pure leaf YES (2, 0).\n  • GREEN = NO  (#8, #10, #14): 2 YES, 1 NO → only attribute LEAF remains:\n      - LEAF = long  (#8):        pure leaf YES (1, 0)\n      - LEAF = short (#10, #14):  1 YES, 1 NO (contradictory!) → tie-break picks YES (1, 1)',
              diagram: `Unpruned Decision Tree (2 training errors due to contradictory pairs #9/#11 and #10/#14):

                         [STALK] (root)
              ┌─────────────┼─────────────┐
            long         medium         short
              │             │             │
          NO (0, 4)      [LEAF]        [GREEN]
                        ┌───┴───┐     ┌───┴───┐
                      long    short  YES      NO
                       │        │     │        │
                    [GREEN]  NO(0,3) YES    [LEAF]
                    ┌──┴──┐         (2,0)   ┌──┴──┐
                   YES    NO              long   short
                    │      │                │      │
                  YES     YES              YES    YES
                 (1,0)   (1,1)            (1,0)  (1,1)`,
              result:
                'Notice that instances #9 & #11 (and #10 & #14) have identical attribute values with opposite class labels, so no consistent (0-error) tree is possible.',
            },
          ],
          finalAnswer:
            'Root `STALK`: `long` $\\to$ `NO (0,4)`; `medium` $\\to$ `LEAF` (`short` $\\to$ `NO (0,3)`; `long` $\\to$ `GREEN` [`YES` $\\to$ `YES (1,0)`, `NO` $\\to$ `YES (1,1)`]); `short` $\\to$ `GREEN` (`YES` $\\to$ `YES (2,0)`; `NO` $\\to$ `LEAF` [`long` $\\to$ `YES (1,0)`, `short` $\\to$ `YES (1,1)`]).',
        },
        {
          id: 'jun2021-q5b',
          label: '(b)',
          prompt: 'Apply bottom-up Laplace Error Post-Pruning to the tree obtained in part (a).',
          steps: [
            {
              title: 'Step 1 — Prune Deepest Internal Nodes (Depth 2)',
              methodUsed: 'Laplace Sub-Tree Replacement (k = 2)',
              unitRef: 'unit-10',
              formula: 'E_{\\text{leaf}} = \\frac{N - n + 1}{N + 2}, \\qquad \\text{Prune iff } E_{\\text{leaf}} \\le E_{\\text{sub-tree}}',
              explanation:
                'Evaluate both deepest sub-trees: `GREEN` under `(STALK=medium, LEAF=long)` and `LEAF` under `(STALK=short, GREEN=NO)`. Both have identical counts (`N=3: 2 YES, 1 NO`, children `(1,0)` and `(1,1)`):',
              calculation:
                '1) Node GREEN under (STALK=medium, LEAF=long) [N=3: 2 YES, 1 NO]:\n   • Child YES (1, 0): E = (1 - 1 + 1)/(1 + 2) = 1/3 ≈ 0.3333\n   • Child NO  (1, 1): E = (2 - 1 + 1)/(2 + 2) = 2/4 = 0.5000\n   • E_sub-tree = (1/3)(1/3) + (2/3)(1/2) = 1/9 + 1/3 = 4/9 ≈ 0.4444\n   • E_leaf [YES (2, 1)] = (3 - 2 + 1)/(3 + 2) = 2/5 = 0.4000\n   ⇒ 0.4000 ≤ 0.4444  →  PRUNE! Replace with leaf YES (2, 1) [E = 0.4000].\n\n2) Node LEAF under (STALK=short, GREEN=NO) [N=3: 2 YES, 1 NO]:\n   • Identical counts: E_sub-tree = 4/9 ≈ 0.4444, E_leaf = 2/5 = 0.4000\n   ⇒ 0.4000 ≤ 0.4444  →  PRUNE! Replace with leaf YES (2, 1) [E = 0.4000].',
              result: 'Both depth-2 sub-trees are pruned into leaves YES (2, 1) with Laplace error 0.4000.',
            },
            {
              title: 'Step 2 — Evaluate Depth-1 Internal Nodes (LEAF and GREEN)',
              methodUsed: 'Bottom-Up Laplace Check (Depth 1)',
              unitRef: 'unit-10',
              explanation: 'Using the newly pruned leaf errors ($0.4000$), evaluate the two depth-1 nodes:',
              calculation:
                '3) Node LEAF under (STALK = medium) [N=6: 2 YES, 4 NO]:\n   • Child long  [pruned YES (2, 1)]: N=3, E = 2/5 = 0.4000\n   • Child short [leaf   NO  (0, 3)]: N=3, E = (3 - 3 + 1)/(3 + 2) = 1/5 = 0.2000\n   • E_sub-tree = (3/6)(0.4000) + (3/6)(0.2000) = 0.3000\n   • E_leaf [NO (2, 4)] = (6 - 4 + 1)/(6 + 2) = 3/8 = 0.3750\n   ⇒ 0.3750 > 0.3000  →  DO NOT PRUNE! Keep LEAF [E = 0.3000].\n\n4) Node GREEN under (STALK = short) [N=5: 4 YES, 1 NO]:\n   • Child YES [leaf   YES (2, 0)]: N=2, E = (2 - 2 + 1)/(2 + 2) = 1/4 = 0.2500\n   • Child NO  [pruned YES (2, 1)]: N=3, E = 2/5 = 0.4000\n   • E_sub-tree = (2/5)(0.2500) + (3/5)(0.4000) = 0.10 + 0.24 = 0.3400\n   • E_leaf [YES (4, 1)] = (5 - 4 + 1)/(5 + 2) = 2/7 ≈ 0.2857\n   ⇒ 0.2857 ≤ 0.3400  →  PRUNE! Replace with leaf YES (4, 1) [E = 2/7 ≈ 0.2857].',
              result: 'STALK=medium (LEAF) is KEPT; STALK=short (GREEN) is PRUNED into a single leaf YES (4, 1)!',
            },
            {
              title: 'Step 3 — Evaluate Root Node STALK (N = 15: 6 YES, 9 NO)',
              methodUsed: 'Bottom-Up Laplace Check (Root)',
              unitRef: 'unit-10',
              explanation: 'Finally check whether root `STALK` itself should be pruned:',
              calculation:
                '5) Root STALK [N=15: 6 YES, 9 NO]:\n   • long   [NO  (0, 4)]: N=4, E = (4 - 4 + 1)/(4 + 2) = 1/6 ≈ 0.1667\n   • medium [kept LEAF]:  N=6, E = 0.3000\n   • short  [YES (4, 1)]: N=5, E = 2/7 ≈ 0.2857\n   • E_sub-tree = (4/15)(1/6) + (6/15)(0.3000) + (5/15)(2/7)\n                = 2/45 + 3/25 + 2/21 = 409/1575 ≈ 0.2597\n   • E_leaf [NO (6, 9)] = (15 - 9 + 1)/(15 + 2) = 7/17 ≈ 0.4118\n   ⇒ 0.4118 > 0.2597  →  DO NOT PRUNE root STALK!',
              diagram: `Final Post-Pruned Decision Tree (4 leaves, 2 training errors — much simpler!):

                         [STALK]
              ┌─────────────┼─────────────┐
            long         medium         short
              │             │             │
          NO (0, 4)      [LEAF]       YES (4, 1)
                        ┌───┴───┐
                      long    short
                       │        │
                   YES (2,1) NO (0,3)`,
              result: 'Three sub-trees pruned (both depth-2 nodes + STALK=short); final tree has 4 leaves and keeps the exact same 2/15 training error while removing redundant splits.',
            },
          ],
          finalAnswer:
            '**Three sub-trees are pruned:** `(STALK=medium, LEAF=long)` $\\to$ `YES (2,1)`, `(STALK=short, GREEN=NO)` $\\to$ `YES (2,1)`, and then `(STALK=short)` $\\to$ `YES (4,1)`. Root `STALK` and `STALK=medium → LEAF` are **kept**. Final pruned tree has 4 leaves: `long → NO (0,4)`, `medium & long → YES (2,1)`, `medium & short → NO (0,3)`, `short → YES (4,1)`.',
        },
      ],
    },
  ],
};

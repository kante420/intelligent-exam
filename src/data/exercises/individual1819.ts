import { ProblemCollection } from '../../types';

export const EX_INDIVIDUAL_1819: ProblemCollection = {
  id: 'ex-individual-1819',
  kind: 'exercise',
  title: 'Individual Deliverables (2018/2019)',
  subtitle: 'Uninformed Search, MDP & Q-Learning, Optimization (HC + GA) & Supervised Classification',
  year: '2018/2019',
  sourceFile:
    'Problem1.pdf, Problem4.pdf, 4.EjercicioEntregableTema5.pdf, Problem8.pdf, Exercises11.pdf',
  languageNote:
    'Problem4.pdf (English) and 4.EjercicioEntregableTema5.pdf (Spanish — mislabeled "Tema 4" in its PDF header) present the exact same 7-state MDP, parameters, and 22-number random sequence; both are solved jointly under Problem 4.',
  description:
    'Graded individual deliverable exercises from the 2018/2019 UCLM Intelligent Systems course covering Uninformed Search on an N-cell path, Value Iteration / Policy Iteration / Q-Learning on a 7-state MDP, Combinatorial Optimization (m-Hospital Location with Hill Climbing and Genetic Algorithms), and Supervised Classification (Federer vs. Nadal Decision Tree with Classification Error and Laplace Pruning).',
  problems: [
    // =========================================================================
    // PROBLEM 1: Path with N White/Black Cells (Problem1.pdf)
    // =========================================================================
    {
      id: 'ind1819-p1',
      number: 'Problem 1',
      title: 'Path with N White/Black Cells — Uninformed Search (BFS & DFS)',
      points: '0.15 pts',
      topics: ['State Formulation', 'BFS (Graph-Search)', 'DFS (Tree-Search)', 'Search Trees'],
      unitIds: ['unit-2'],
      statement:
        'There is a path with $N$ cells, numbered from $1$ (left) to $N$ (right). Cells can be either **white** or **black**. The value of $N$ and the distribution of colors define an instance of the problem. In the example below, $N = 16$ with black cells at $\\{2, 6, 9, 11, 14, 15\\}$ and white cells at $\\{1, 3, 4, 5, 7, 8, 10, 12, 13, 16\\}$.\n\nThe agent starts at cell `#1` and must reach cell `#N` (the goal) without moving out of the path ($x\' \\le N$). Possible actions (movements to the right) depend on the current cell color:\n- **White cell**: move $+2$ or $+1$ cells right (in that order).\n- **Black cell**: move $+4$ or $+1$ cells right (in that order; modified to $+4$ or $+2$ in part c).\n\nAll actions have equal unit cost ($1$). Follow the course conventions (action order: $+2$ or $+4$ before $+1$; goal test and explored check upon extraction from `open`).',
      figures: [
        {
          src: '/figures/exercises/ind1819_p1_cells.png',
          caption: 'Problem 1 instance (N = 16): black cells at positions 2, 6, 9, 11, 14, 15.',
        },
      ],
      subQuestions: [
        {
          id: 'ind1819-p1-a',
          label: 'Part (a) — State Representation & Final State(s)',
          prompt:
            'Describe the representation of the states used to formalize the problem as a search problem. Indicate the final state(s).',
          steps: [
            {
              title: 'Identify Minimal Dynamic State Information',
              methodUsed: 'Search Problem Formalization',
              unitRef: 'unit-2',
              formula: 's = x \\in \\{1, 2, \\dots, N\\}',
              explanation:
                'The path length $N$ and the color assignment $\\text{color}(x) \\in \\{\\text{White}, \\text{Black}\\}$ for every cell $x \\in \\{1,\\dots,N\\}$ are **static properties** of the problem instance — they never change when the agent moves. The only information that changes over time is the agent\'s current position along the path. Therefore, a state is minimally represented by a single integer $x \\in \\{1, 2, \\dots, N\\}$ denoting the cell currently occupied by the agent.',
              result: 'State space $S = \\{1, 2, \\dots, N\\}$ (size $|S| = N$; for the instance, $S = \\{1, \\dots, 16\\}$).',
            },
            {
              title: 'Complete Formal Search Specification & Final State',
              methodUsed: '6-Component Search Formulation',
              unitRef: 'unit-2',
              explanation:
                'Using the 6-component UCLM Unit 2 formulation:\n1. **State space**: $S = \\{1, 2, \\dots, N\\}$, where state $x$ means the agent is at cell $x$.\n2. **Initial state**: $s_0 = 1$.\n3. **Actions**: $\\text{Move}(+k)$ where $k \\in \\{2, 1\\}$ if $\\text{color}(x) = \\text{White}$ and $k \\in \\{4, 1\\}$ if $\\text{color}(x) = \\text{Black}$ (or $\\{4, 2\\}$ in part c), subject to the boundary precondition $x + k \\le N$.\n4. **Successor function**: $\\text{ApplyAction}(x, \\text{Move}(+k)) = x + k$.\n5. **Goal test (Final state)**: $\\text{TestGoal}(x) \\iff (x = N)$. There is a **single unique final (goal) state**: $s_{\\text{goal}} = N$ ($x = 16$ for the given instance).\n6. **Path cost**: Additive unit step cost $\\text{Cost}(x, \\text{Move}(+k)) = 1$, so $g(n) = \\text{depth}(n)$.',
              result: 'Initial state: $s_0 = 1$. Unique final (goal) state: $s_{\\text{goal}} = N$ ($16$ in this instance).',
            },
          ],
          finalAnswer:
            'A state is represented by a single integer $x \\in \\{1, 2, \\dots, N\\}$ indicating the agent\'s current cell (since $N$ and cell colors are fixed by the instance). Initial state: $x = 1$. Unique final (goal) state: $x = N$ (cell $16$ for the given instance).',
        },
        {
          id: 'ind1819-p1-b',
          label: 'Part (b) — Breadth-First Search (Graph Version)',
          prompt:
            'Apply breadth-first search (graph version) to the $N = 16$ instance. Indicate the solution obtained, cost, and number of expanded, generated, and explored nodes, with a fully annotated search tree.',
          steps: [
            {
              title: 'Course BFS Graph-Search Rules',
              methodUsed: 'BFS (Graph-Search)',
              unitRef: 'unit-2',
              explanation:
                'In UCLM Graph-Search BFS:\n- `open` is a **FIFO queue** initialized with root `1#1` (depth $0$, cost $0$).\n- Both the **goal test** ($x = 16$) and the **`explored`-set duplicate check** happen **upon extraction** from `open` (never at generation time).\n- When a node is expanded, all valid successors ($x + k \\le 16$) are **generated** in order ($+2$ before $+1$ on white cells; $+4$ before $+1$ on black cells) and appended to the back of `open`, even if their state was already explored or is already in `open`.\n- Notation: `x#id` denotes state `x` with generation order `id`; `[CLOSED]` marks an extracted duplicate state (explored, not expanded); `[GOAL]` marks the extracted goal node (explored, not expanded).',
            },
            {
              title: 'Step-by-Step BFS Extraction & Expansion Trace',
              methodUsed: 'FIFO Queue Trace',
              unitRef: 'unit-2',
              explanation:
                'Executing `Graph-Search` with FIFO `open` extracts nodes level by level ($d = 0, 1, \\dots, 6$). Notice that every cell $1 \\dots 15$ is expanded exactly once, while `16#29` is generated from `15#24` at depth $5$ and extracted at depth $6$:',
              table: {
                caption: 'Complete BFS (Graph-Search) Execution Trace (N = 16)',
                headers: ['Step', 'Extracted', 'Depth', 'Status / Action', 'Generated Successors', 'Explored Set Size'],
                rows: [
                  ['1', '`1#1` (W)', '0', 'Expand', '`+2->3#2`, `+1->2#3`', '1'],
                  ['2', '`3#2` (W)', '1', 'Expand', '`+2->5#4`, `+1->4#5`', '2'],
                  ['3', '`2#3` (B)', '1', 'Expand', '`+4->6#6`, `+1->3#7`', '3'],
                  ['4', '`5#4` (W)', '2', 'Expand', '`+2->7#8`, `+1->6#9`', '4'],
                  ['5', '`4#5` (W)', '2', 'Expand', '`+2->6#10`, `+1->5#11`', '5'],
                  ['6', '`6#6` (B)', '2', 'Expand', '`+4->10#12`, `+1->7#13`', '6'],
                  ['7', '`3#7`', '2', 'Closed path (`3` $\\in$ explored)', '—', '6'],
                  ['8', '`7#8` (W)', '3', 'Expand', '`+2->9#14`, `+1->8#15`', '7'],
                  ['9–11', '`6#9`, `6#10`, `5#11`', '3', 'Closed paths (`6, 5` $\\in$ explored)', '—', '7'],
                  ['12', '`10#12` (W)', '3', 'Expand', '`+2->12#16`, `+1->11#17`', '8'],
                  ['13', '`7#13`', '3', 'Closed path (`7` $\\in$ explored)', '—', '8'],
                  ['14', '`9#14` (B)', '4', 'Expand', '`+4->13#18`, `+1->10#19`', '9'],
                  ['15', '`8#15` (W)', '4', 'Expand', '`+2->10#20`, `+1->9#21`', '10'],
                  ['16', '`12#16` (W)', '4', 'Expand', '`+2->14#22`, `+1->13#23`', '11'],
                  ['17', '`11#17` (B)', '4', 'Expand', '`+4->15#24`, `+1->12#25`', '12'],
                  ['18', '`13#18` (W)', '5', 'Expand', '`+2->15#26`, `+1->14#27`', '13'],
                  ['19–21', '`10#19`, `10#20`, `9#21`', '5', 'Closed paths (`10, 9` $\\in$ explored)', '—', '13'],
                  ['22', '`14#22` (B)', '5', 'Expand ($14+4=18>16$ invalid)', '`+1->15#28`', '14'],
                  ['23', '`13#23`', '5', 'Closed path (`13` $\\in$ explored)', '—', '14'],
                  ['24', '`15#24` (B)', '5', 'Expand ($15+4=19>16$ invalid)', '`+1->16#29`', '15'],
                  ['25', '`12#25`', '5', 'Closed path (`12` $\\in$ explored)', '—', '15'],
                  ['26–28', '`15#26`, `14#27`, `15#28`', '6', 'Closed paths (`15, 14` $\\in$ explored)', '—', '15'],
                  ['29', '`16#29`', '6', '**GOAL FOUND!**', '— (not expanded)', '15'],
                ],
                highlightLastRow: true,
              },
              result:
                'Goal `16#29` is extracted at step 29 (depth 6), leaving `open` empty (`0` unextracted nodes).',
            },
            {
              title: 'Annotated BFS Search Tree & Summary Counts',
              methodUsed: 'Search Tree Diagram',
              unitRef: 'unit-2',
              explanation:
                'Every node is annotated as `state#genOrder` with edge labels `(+k)`. `[CLOSED]` denotes a closed path (double underline in hand-drawn notation), and `[GOAL]` denotes the goal box:',
              diagram:
                '1#1 (d=0)\n' +
                '├─(+2) 3#2\n' +
                '│  ├─(+2) 5#4\n' +
                '│  │  ├─(+2) 7#8\n' +
                '│  │  │  ├─(+2) 9#14\n' +
                '│  │  │  │  ├─(+4) 13#18\n' +
                '│  │  │  │  │  ├─(+2) 15#26 [CLOSED]\n' +
                '│  │  │  │  │  └─(+1) 14#27 [CLOSED]\n' +
                '│  │  │  │  └─(+1) 10#19 [CLOSED]\n' +
                '│  │  │  └─(+1) 8#15\n' +
                '│  │  │     ├─(+2) 10#20 [CLOSED]\n' +
                '│  │  │     └─(+1) 9#21  [CLOSED]\n' +
                '│  │  └─(+1) 6#9  [CLOSED]\n' +
                '│  └─(+1) 4#5\n' +
                '│     ├─(+2) 6#10 [CLOSED]\n' +
                '│     └─(+1) 5#11 [CLOSED]\n' +
                '└─(+1) 2#3\n' +
                '   ├─(+4) 6#6\n' +
                '   │  ├─(+4) 10#12\n' +
                '   │  │  ├─(+2) 12#16\n' +
                '   │  │  │  ├─(+2) 14#22\n' +
                '   │  │  │  │  └─(+1) 15#28 [CLOSED]\n' +
                '   │  │  │  └─(+1) 13#23 [CLOSED]\n' +
                '   │  │  └─(+1) 11#17\n' +
                '   │  │     ├─(+4) 15#24\n' +
                '   │  │     │  └─(+1) 16#29 [GOAL]  <== SOLUTION\n' +
                '   │  │     └─(+1) 12#25 [CLOSED]\n' +
                '   │  └─(+1) 7#13 [CLOSED]\n' +
                '   └─(+1) 3#7  [CLOSED]',
              calculation:
                '- **Solution path**: $1 \\xrightarrow{+1} 2 \\xrightarrow{+4} 6 \\xrightarrow{+4} 10 \\xrightarrow{+1} 11 \\xrightarrow{+4} 15 \\xrightarrow{+1} 16$\n- **Actions**: `(+1, +4, +4, +1, +4, +1)`\n- **Cost = Depth**: $6$ (guaranteed optimal since all step costs equal $1$)\n- **Generated nodes**: $29$ (`1#1` through `16#29`)\n- **Explored nodes**: $29$ ($15$ expanded $+ 13$ closed duplicates $+ 1$ goal `16#29`)\n- **Expanded nodes**: $15$ (one expansion per non-goal state $1\\dots 15$)',
              result: 'Cost = $6$, Generated = $29$, Explored = $29$, Expanded = $15$.',
            },
          ],
          finalAnswer:
            '**BFS (Graph-Search) Solution**: $1 \\xrightarrow{+1} 2 \\xrightarrow{+4} 6 \\xrightarrow{+4} 10 \\xrightarrow{+1} 11 \\xrightarrow{+4} 15 \\xrightarrow{+1} 16$ (actions: $+1, +4, +4, +1, +4, +1$). **Cost**: $6$ (optimal). **Generated**: $29$ | **Explored**: $29$ | **Expanded**: $15$.',
        },
        {
          id: 'ind1819-p1-c',
          label: 'Part (c) — Depth-First Search (Tree Version, Black: +4 or +2)',
          prompt:
            'Apply depth-first search (tree version) to the same $N = 16$ instance, with black-cell actions changed to moving $+4$ or $+2$ cells right (order: $+4$ before $+2$). Indicate solution, cost, expanded/generated/explored counts, and the annotated search tree.',
          steps: [
            {
              title: 'Modified Action Rules & Course DFS Insertion Convention',
              methodUsed: 'DFS (Tree-Search)',
              unitRef: 'unit-2',
              explanation:
                'With black-cell moves changed to $\\{+4, +2\\}$ (white cells remain $\\{+2, +1\\}$):\n- Because every move strictly increases the cell number ($x\' > x$), the state space is a finite DAG (no loops), so Tree-Search DFS is guaranteed to terminate.\n- Per UCLM DFS convention (`CollectionOfProposedProblems` worked example), successors are generated in the specified order ($+2$ before $+1$ for white; $+4$ before $+2$ for black) and **prepended to the front of `open` preserving that order** (so the first-generated child is extracted next, matching standard left-to-right recursive DFS).\n- Watch out for boundary dead ends on black cells near $16$: from cell `14` (Black), $+4 \\to 18 > 16$ is illegal, leaving only $+2 \\to 16$; from cell `15` (Black), both $+4 \\to 19$ and $+2 \\to 17$ exceed $16$, so cell `15` has **no valid actions (dead end)**!',
            },
            {
              title: 'Step-by-Step DFS Trace & Backtracking at Cell 15',
              methodUsed: 'LIFO Stack Trace',
              unitRef: 'unit-2',
              explanation:
                'Tracing `Tree-Search` DFS (no `explored` set) from root `1#1`:',
              table: {
                caption: 'Complete DFS (Tree-Search) Trace with Black = {+4, +2}',
                headers: ['Step', 'Extracted', 'Depth', 'Generated Successors', '`open` Queue After Step (front $\\to$ back)'],
                rows: [
                  ['1', '`1#1` (W)', '0', '`+2->3#2`, `+1->2#3`', '`[3#2, 2#3]`'],
                  ['2', '`3#2` (W)', '1', '`+2->5#4`, `+1->4#5`', '`[5#4, 4#5, 2#3]`'],
                  ['3', '`5#4` (W)', '2', '`+2->7#6`, `+1->6#7`', '`[7#6, 6#7, 4#5, 2#3]`'],
                  ['4', '`7#6` (W)', '3', '`+2->9#8`, `+1->8#9`', '`[9#8, 8#9, 6#7, 4#5, 2#3]`'],
                  ['5', '`9#8` (B)', '4', '`+4->13#10`, `+2->11#11`', '`[13#10, 11#11, 8#9, 6#7, 4#5, 2#3]`'],
                  ['6', '`13#10` (W)', '5', '`+2->15#12`, `+1->14#13`', '`[15#12, 14#13, 11#11, 8#9, 6#7, 4#5, 2#3]`'],
                  ['7', '`15#12` (B)', '6', '$\\emptyset$ (**Dead end**: $15+4, 15+2 > 16$)', '`[14#13, 11#11, 8#9, 6#7, 4#5, 2#3]`'],
                  ['8', '`14#13` (B)', '6', '`+2->16#14` ($14+4=18>16$ invalid)', '`[16#14, 11#11, 8#9, 6#7, 4#5, 2#3]`'],
                  ['9', '`16#14`', '7', '**GOAL FOUND!** (not expanded)', '`[11#11, 8#9, 6#7, 4#5, 2#3]`'],
                ],
                highlightLastRow: true,
              },
              result:
                'DFS hits a dead end at `15#12`, backtracks to sibling `14#13`, generates `16#14`, and reaches the goal at depth $7$.',
            },
            {
              title: 'Annotated DFS Search Tree & Node Counts',
              methodUsed: 'Search Tree Diagram',
              unitRef: 'unit-2',
              explanation:
                'Annotated DFS tree (`(open)` denotes generated nodes still sitting in `open` when the goal is extracted):',
              diagram:
                '1#1 (d=0)\n' +
                '├─(+2) 3#2\n' +
                '│  ├─(+2) 5#4\n' +
                '│  │  ├─(+2) 7#6\n' +
                '│  │  │  ├─(+2) 9#8\n' +
                '│  │  │  │  ├─(+4) 13#10\n' +
                '│  │  │  │  │  ├─(+2) 15#12 [DEAD END]\n' +
                '│  │  │  │  │  └─(+1) 14#13\n' +
                '│  │  │  │  │     └─(+2) 16#14 [GOAL]  <== SOLUTION\n' +
                '│  │  │  │  └─(+2) 11#11 (open)\n' +
                '│  │  │  └─(+1) 8#9  (open)\n' +
                '│  │  └─(+1) 6#7  (open)\n' +
                '│  └─(+1) 4#5  (open)\n' +
                '└─(+1) 2#3  (open)',
              calculation:
                '- **Solution path**: $1 \\xrightarrow{+2} 3 \\xrightarrow{+2} 5 \\xrightarrow{+2} 7 \\xrightarrow{+2} 9 \\xrightarrow{+4} 13 \\xrightarrow{+1} 14 \\xrightarrow{+2} 16$\n- **Actions**: `(+2, +2, +2, +2, +4, +1, +2)`\n- **Cost = Depth**: $7$ (suboptimal — e.g. $1 \\to 2 \\to 6 \\to 10 \\to 12 \\to 14 \\to 16$ has cost $6$, confirming DFS is not optimal!)\n- **Generated nodes**: $14$ (`1#1` through `16#14`)\n- **Explored nodes**: $9$ (`1#1, 3#2, 5#4, 7#6, 9#8, 13#10, 15#12, 14#13, 16#14`)\n- **Expanded nodes**: $8$ calls to `Expand(node)` ($7$ nodes generating $\\ge 1$ successor + $1$ dead-end node `15#12` returning $\\emptyset$; note that under the stricter convention counting only nodes that produce children, Expanded $= 7$)',
              result: 'Cost = $7$, Generated = $14$, Explored = $9$, Expanded = $8$ ($7$ non-empty expansions + $1$ dead-end `15#12`).',
            },
          ],
          finalAnswer:
            '**DFS (Tree-Search) Solution**: $1 \\xrightarrow{+2} 3 \\xrightarrow{+2} 5 \\xrightarrow{+2} 7 \\xrightarrow{+2} 9 \\xrightarrow{+4} 13 \\xrightarrow{+1} 14 \\xrightarrow{+2} 16$ (actions: $+2, +2, +2, +2, +4, +1, +2$). **Cost**: $7$. **Generated**: $14$ | **Explored**: $9$ | **Expanded**: $8$ ($7$ producing successors $+ 1$ dead-end `15#12`).',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 4 / 4.EjercicioEntregableTema5: 7-State MDP & Q-Learning
    // =========================================================================
    {
      id: 'ind1819-p4',
      number: 'Problem 4',
      title: '7-State MDP — Value Iteration, Policy Iteration & Q-Learning',
      topics: ['MDP', 'Value Iteration', 'Policy Iteration', 'Q-Learning', 'Bellman Equations'],
      unitIds: ['unit-5'],
      crossRef:
        'Published in both English (Problem4.pdf) and Spanish (4.EjercicioEntregableTema5.pdf — mislabeled "Tema 4" in its PDF title). Both files contain the identical 7-state MDP, rewards, parameters, and 22-number random sequence; the Spanish version explicitly asks to return the resulting policy in Part 3.',
      statement:
        'Consider the Markov Decision Process (MDP) in the figure, where $S_4, S_5, S_6$ are **terminal states** with associated rewards $R(S_4) = -10$, $R(S_5) = +10$, and $R(S_6) = -10$, and every **non-terminal state** $s \\in \\{S_0, S_1, S_2, S_3\\}$ has step reward $R(s, a) = -1$.\n\n**Course Conventions (from Problem Note)**:\n- Ties among actions are broken **alphanumerically** (`A` $\\prec$ `B` $\\prec$ `C`).\n- Non-deterministic transition outcomes are ordered **alphanumerically by destination state** (e.g., for $(S_3, B)$, if $u < 0.1$ go to $S_5$, else go to $S_6$).\n- Given random number sequence: `0.18, 0.73, 0.12, 0.67, 0.43, 0.72, 0.81, 0.39, 0.42, 0.79, 0.07, 0.54, 0.89, 0.04, 0.21, 0.28, 0.34, 0.51, 0.57, 0.25, 0.37, 0.24`.',
      dataTables: [
        {
          caption: 'Exact MDP Transition Model T(s, a, s\') and Rewards',
          headers: ['State $s$', 'Step Reward $R(s,a)$', 'Action $a$', 'Outcome Distribution (Alphanumeric Order)'],
          rows: [
            ['$S_0$', '$-1$', '`A`', '$S_0$ ($p=0.5$), $S_1$ ($p=0.5$)'],
            ['$S_0$', '$-1$', '`B`', '$S_1$ ($p=0.9$), $S_2$ ($p=0.1$)'],
            ['$S_0$', '$-1$', '`C`', '$S_3$ ($p=1.0$, deterministic)'],
            ['$S_1$', '$-1$', '`A`', '$S_4$ ($p=0.9$), $S_5$ ($p=0.1$)'],
            ['$S_1$', '$-1$', '`C`', '$S_2$ ($p=0.1$), $S_5$ ($p=0.9$)'],
            ['$S_2$', '$-1$', '`A`', '$S_3$ ($p=1.0$, deterministic)'],
            ['$S_2$', '$-1$', '`B`', '$S_1$ ($p=1.0$, deterministic)'],
            ['$S_3$', '$-1$', '`A`', '$S_0$ ($p=0.5$), $S_2$ ($p=0.5$)'],
            ['$S_3$', '$-1$', '`B`', '$S_5$ ($p=0.1$), $S_6$ ($p=0.9$)'],
            ['$S_4, S_5, S_6$', 'Terminal', '—', 'Fixed utilities: $U(S_4)=-10,\\; U(S_5)=+10,\\; U(S_6)=-10$'],
          ],
          highlightLastRow: true,
        },
      ],
      figures: [
        {
          src: '/figures/exercises/ind1819_p4_mdp.png',
          caption: '7-State MDP from Problem4.pdf / 4.EjercicioEntregableTema5.pdf.',
        },
      ],
      subQuestions: [
        {
          id: 'ind1819-p4-1',
          label: 'Part 1 — Value Iteration ($\\gamma = 1$, max 4 iterations)',
          prompt:
            'Find the optimal policy with the Value Iteration algorithm considering $\\gamma = 1$, using at most four iterations.',
          steps: [
            {
              title: 'Initialization & Synchronous Bellman Optimality Update',
              methodUsed: 'Value Iteration (UCLM Unit 5)',
              unitRef: 'unit-5',
              formula:
                'U_{i+1}(s) = \\max_{a \\in A(s)} \\left( R(s, a) + \\gamma \\sum_{s\'} T(s, a, s\')\\, U_i(s\') \\right)',
              explanation:
                'Per UCLM Unit 5 Slide 28, initialize non-terminal states to $U_0(S_0) = U_0(S_1) = U_0(S_2) = U_0(S_3) = 0$ and fix terminal states forever at their terminal rewards: $U(S_4) = -10$, $U(S_5) = +10$, $U(S_6) = -10$. Updates are **synchronous** (each iteration $U_{i+1}$ uses strictly $U_i$ from the previous iteration) with $\\gamma = 1$ and $R(s, a) = -1$.',
            },
            {
              title: 'Iterations 1 and 2',
              methodUsed: 'Bellman Synchronous Sweeps',
              unitRef: 'unit-5',
              explanation:
                'Compute $Q_i(s, a) = -1 + \\sum_{s\'} T(s, a, s\') U_{i-1}(s\')$ for every non-terminal state and take the maximum:',
              calculation:
                '**Iteration 1** (using $U_0 = [0, 0, 0, 0]$):\n' +
                '- $S_0$: $A = -1 + 0 = -1$; $B = -1$; $C = -1 \\implies U_1(S_0) = -1$ (`A`)\n' +
                '- $S_1$: $A = -1 + 0.9(-10) + 0.1(10) = -9$; $C = -1 + 0.1(0) + 0.9(10) = +8 \\implies U_1(S_1) = 8$ (`C`)\n' +
                '- $S_2$: $A = -1$; $B = -1 \\implies U_1(S_2) = -1$ (`A`)\n' +
                '- $S_3$: $A = -1$; $B = -1 + 0.1(10) + 0.9(-10) = -9 \\implies U_1(S_3) = -1$ (`A`)\n\n' +
                '**Iteration 2** (using $U_1 = [-1, 8, -1, -1]$):\n' +
                '- $S_0$: $A = -1 + 0.5(-1) + 0.5(8) = 2.5$; $B = -1 + 0.9(8) + 0.1(-1) = 6.1$; $C = -1 + (-1) = -2 \\implies U_2(S_0) = 6.1$ (`B`)\n' +
                '- $S_1$: $A = -9$; $C = -1 + 0.1(-1) + 0.9(10) = 7.9 \\implies U_2(S_1) = 7.9$ (`C`)\n' +
                '- $S_2$: $A = -1 + (-1) = -2$; $B = -1 + 8 = 7.0 \\implies U_2(S_2) = 7.0$ (`B`)\n' +
                '- $S_3$: $A = -1 + 0.5(-1) + 0.5(-1) = -2$; $B = -9 \\implies U_2(S_3) = -2.0$ (`A`)',
              result: '$U_1 = (-1, 8, -1, -1)$, $U_2 = (6.1, 7.9, 7.0, -2.0)$.',
            },
            {
              title: 'Iterations 3 and 4',
              methodUsed: 'Bellman Synchronous Sweeps',
              unitRef: 'unit-5',
              explanation:
                'Continue synchronous updates for Iterations 3 and 4:',
              calculation:
                '**Iteration 3** (using $U_2 = [6.1, 7.9, 7.0, -2.0]$):\n' +
                '- $S_0$: $A = -1 + 0.5(6.1) + 0.5(7.9) = 6.0$; $B = -1 + 0.9(7.9) + 0.1(7.0) = 6.81$; $C = -1 + (-2.0) = -3.0 \\implies U_3(S_0) = 6.81$ (`B`)\n' +
                '- $S_1$: $A = -9$; $C = -1 + 0.1(7.0) + 0.9(10) = 8.70 \\implies U_3(S_1) = 8.70$ (`C`)\n' +
                '- $S_2$: $A = -1 + (-2.0) = -3.0$; $B = -1 + 7.9 = 6.90 \\implies U_3(S_2) = 6.90$ (`B`)\n' +
                '- $S_3$: $A = -1 + 0.5(6.1) + 0.5(7.0) = 5.55$; $B = -9 \\implies U_3(S_3) = 5.55$ (`A`)\n\n' +
                '**Iteration 4** (using $U_3 = [6.81, 8.70, 6.90, 5.55]$):\n' +
                '- $S_0$: $A = -1 + 0.5(6.81) + 0.5(8.70) = 6.755$; $B = -1 + 0.9(8.70) + 0.1(6.90) = 7.52$; $C = -1 + 5.55 = 4.55 \\implies U_4(S_0) = 7.52$ (`B`)\n' +
                '- $S_1$: $A = -9$; $C = -1 + 0.1(6.90) + 0.9(10) = 8.69 \\implies U_4(S_1) = 8.69$ (`C`)\n' +
                '- $S_2$: $A = -1 + 5.55 = 4.55$; $B = -1 + 8.70 = 7.70 \\implies U_4(S_2) = 7.70$ (`B`)\n' +
                '- $S_3$: $A = -1 + 0.5(6.81) + 0.5(6.90) = 5.855$; $B = -9 \\implies U_4(S_3) = 5.855$ (`A`)',
              table: {
                caption: 'Value Iteration Utility Table (gamma = 1, 4 Iterations + Exact Limit U*)',
                headers: ['Iter $i$', '$U_i(S_0)$', '$U_i(S_1)$', '$U_i(S_2)$', '$U_i(S_3)$', '$\\delta = \\max|U_i - U_{i-1}|$'],
                rows: [
                  ['$0$', '$0.000$', '$0.000$', '$0.000$', '$0.000$', '—'],
                  ['$1$', '$-1.000$', '$8.000$', '$-1.000$', '$-1.000$', '$8.000$'],
                  ['$2$', '$6.100$', '$7.900$', '$7.000$', '$-2.000$', '$8.000$'],
                  ['$3$', '$6.810$', '$8.700$', '$6.900$', '$5.550$', '$7.550$'],
                  ['$4$', '$7.520$', '$8.690$', '$7.700$', '$5.855$', '$0.800$'],
                  ['Exact $U^*$', '$7.6778$', '$8.7778$', '$7.7778$', '$6.7278$', '$0$'],
                ],
                highlightLastRow: true,
              },
              result: '$U_4 = (7.52,\\; 8.69,\\; 7.70,\\; 5.855)$.',
            },
            {
              title: 'Extract Optimal Policy $\\pi^*$ from $U_4$',
              methodUsed: 'Greedy Policy Extraction',
              unitRef: 'unit-5',
              formula:
                '\\pi^*(s) = \\arg\\max_{a} \\left[ R(s, a) + \\gamma \\sum_{s\'} T(s, a, s\')\\, U_4(s\') \\right]',
              explanation:
                'Evaluating each action with $U_4 = (7.52, 8.69, 7.70, 5.855)$ confirms that the policy stabilized by Iteration 2 and already matches the exact optimal policy:',
              calculation:
                '- $S_0$: $A = 7.105$, **$B = 7.591$**, $C = 4.855 \\implies \\pi^*(S_0) = B$\n' +
                '- $S_1$: $A = -9.000$, **$C = 8.770$** $\\implies \\pi^*(S_1) = C$\n' +
                '- $S_2$: $A = 4.855$, **$B = 7.690$** $\\implies \\pi^*(S_2) = B$\n' +
                '- $S_3$: **$A = 6.610$**, $B = -9.000 \\implies \\pi^*(S_3) = A$',
              result: '$\\pi^* = \\{S_0 \\to B,\\; S_1 \\to C,\\; S_2 \\to B,\\; S_3 \\to A\\}$.',
            },
          ],
          finalAnswer:
            'After 4 iterations of Value Iteration ($\\gamma = 1$), $U_4 = (7.52,\\; 8.69,\\; 7.70,\\; 5.855)$ and the extracted **optimal policy** is $\\pi^*(S_0) = B,\\; \\pi^*(S_1) = C,\\; \\pi^*(S_2) = B,\\; \\pi^*(S_3) = A$ (identical to the exact converged optimal policy).',
        },
        {
          id: 'ind1819-p4-2',
          label: 'Part 2 — Policy Iteration ($\\gamma = 1$, max 4 eval iterations)',
          prompt:
            'Find the optimal policy with the Policy Iteration algorithm considering $\\gamma = 1$, using at most four iterations for Policy Evaluation.',
          steps: [
            {
              title: 'Initialize Policy $\\pi_0$ (Alphanumeric Convention)',
              methodUsed: 'Policy Iteration (UCLM Unit 5)',
              unitRef: 'unit-5',
              formula:
                'U_{i+1}^{\\pi}(s) = R(s, \\pi(s)) + \\gamma \\sum_{s\'} T(s, \\pi(s), s\')\\, U_i^{\\pi}(s\')',
              explanation:
                'Following the problem\'s alphanumeric tie-breaking rule, start with the alphabetically first action in every state: $\\pi_0 = (A, A, A, A)$. In each outer step, run `PolicyEvaluation` (UCLM Slide 33: initialize $U_0(s) = 0$ for $s \\in S$, $U(f) = R(f)$ for $f \\in F$) for at most $4$ synchronous iterations, then perform `PolicyImprovement` until $\\pi_{k} = \\pi_{k-1}$.',
            },
            {
              title: 'Outer Step 1: Evaluate $\\pi_0 = (A, A, A, A)$ & Improve to $\\pi_1$',
              methodUsed: 'Policy Evaluation + Improvement',
              unitRef: 'unit-5',
              explanation:
                'Evaluate $\\pi_0$: $S_0 \\xrightarrow{A} 0.5 S_0 + 0.5 S_1$, $S_1 \\xrightarrow{A} 0.9 S_4 + 0.1 S_5$ (always $-9$), $S_2 \\xrightarrow{A} S_3$, $S_3 \\xrightarrow{A} 0.5 S_0 + 0.5 S_2$:',
              table: {
                caption: 'Policy Evaluation of pi_0 = (A, A, A, A) — 4 Iterations',
                headers: ['Eval Iter', '$U(S_0)$', '$U(S_1)$', '$U(S_2)$', '$U(S_3)$'],
                rows: [
                  ['$0$', '$0.00$', '$0.00$', '$0.00$', '$0.00$'],
                  ['$1$', '$-1.00$', '$-9.00$', '$-1.00$', '$-1.00$'],
                  ['$2$', '$-6.00$', '$-9.00$', '$-2.00$', '$-2.00$'],
                  ['$3$', '$-8.50$', '$-9.00$', '$-3.00$', '$-5.00$'],
                  ['$4$', '$-9.75$', '$-9.00$', '$-6.00$', '$-6.75$'],
                ],
                highlightLastRow: true,
              },
              calculation:
                '**Policy Improvement from $U^{\\pi_0}_4 = (-9.75, -9.00, -6.00, -6.75)$**:\n' +
                '- $S_0$: $A = -1 + 0.5(-9.75)+0.5(-9) = -10.375$; $B = -1 + 0.9(-9)+0.1(-6) = -9.70$; **$C = -1 + (-6.75) = -7.75$** $\\implies \\pi_1(S_0) = C$\n' +
                '- $S_1$: $A = -9.00$; **$C = -1 + 0.1(-6) + 0.9(10) = +7.40$** $\\implies \\pi_1(S_1) = C$\n' +
                '- $S_2$: **$A = -1 + (-6.75) = -7.75$**; $B = -1 + (-9) = -10.00 \\implies \\pi_1(S_2) = A$\n' +
                '- $S_3$: **$A = -1 + 0.5(-9.75)+0.5(-6) = -8.875$**; $B = -9.00 \\implies \\pi_1(S_3) = A$',
              result: '$\\pi_1 = (C, C, A, A) \\ne \\pi_0$ — continue.',
            },
            {
              title: 'Outer Step 2: Evaluate $\\pi_1 = (C, C, A, A)$ & Improve to $\\pi_2$',
              methodUsed: 'Policy Evaluation + Improvement',
              unitRef: 'unit-5',
              explanation:
                'Notice that $\\pi_1 = (C, C, A, A)$ is an **improper policy** on $\\{S_0, S_2, S_3\\}$ (it loops endlessly among $S_0, S_2, S_3$ with step reward $-1$ and never terminates!). That is precisely why capping Policy Evaluation at **4 iterations** with $\\gamma = 1$ is essential: it prevents divergence to $-\\infty$ while still revealing that $S_1$ is vastly better ($+7.70$ vs $-4.00$):',
              table: {
                caption: 'Policy Evaluation of pi_1 = (C, C, A, A) — 4 Iterations',
                headers: ['Eval Iter', '$U(S_0)$', '$U(S_1)$', '$U(S_2)$', '$U(S_3)$'],
                rows: [
                  ['$0$', '$0.00$', '$0.00$', '$0.00$', '$0.00$'],
                  ['$1$', '$-1.00$', '$8.00$', '$-1.00$', '$-1.00$'],
                  ['$2$', '$-2.00$', '$7.90$', '$-2.00$', '$-2.00$'],
                  ['$3$', '$-3.00$', '$7.80$', '$-3.00$', '$-3.00$'],
                  ['$4$', '$-4.00$', '$7.70$', '$-4.00$', '$-4.00$'],
                ],
                highlightLastRow: true,
              },
              calculation:
                '**Policy Improvement from $U^{\\pi_1}_4 = (-4.00, 7.70, -4.00, -4.00)$**:\n' +
                '- $S_0$: $A = -1 + 0.5(-4)+0.5(7.7) = 0.85$; **$B = -1 + 0.9(7.7)+0.1(-4) = 5.53$**; $C = -5.00 \\implies \\pi_2(S_0) = B$\n' +
                '- $S_1$: $A = -9.00$; **$C = -1 + 0.1(-4)+0.9(10) = 7.60$** $\\implies \\pi_2(S_1) = C$\n' +
                '- $S_2$: $A = -5.00$; **$B = -1 + 7.70 = 6.70$** $\\implies \\pi_2(S_2) = B$\n' +
                '- $S_3$: **$A = -1 + 0.5(-4)+0.5(-4) = -5.00$**; $B = -9.00 \\implies \\pi_2(S_3) = A$',
              result: '$\\pi_2 = (B, C, B, A) \\ne \\pi_1$ — continue.',
            },
            {
              title: 'Outer Step 3: Evaluate $\\pi_2 = (B, C, B, A)$ & Verify Convergence',
              methodUsed: 'Policy Evaluation + Convergence Check',
              unitRef: 'unit-5',
              explanation:
                'Evaluating $\\pi_2 = (B, C, B, A)$ for $4$ iterations produces the exact same utilities as Value Iteration $U_4$, and Policy Improvement leaves every action unchanged:',
              table: {
                caption: 'Policy Evaluation of pi_2 = (B, C, B, A) — 4 Iterations',
                headers: ['Eval Iter', '$U(S_0)$', '$U(S_1)$', '$U(S_2)$', '$U(S_3)$'],
                rows: [
                  ['$0$', '$0.000$', '$0.000$', '$0.000$', '$0.000$'],
                  ['$1$', '$-1.000$', '$8.000$', '$-1.000$', '$-1.000$'],
                  ['$2$', '$6.100$', '$7.900$', '$7.000$', '$-2.000$'],
                  ['$3$', '$6.810$', '$8.700$', '$6.900$', '$5.550$'],
                  ['$4$', '$7.520$', '$8.690$', '$7.700$', '$5.855$'],
                ],
                highlightLastRow: true,
              },
              calculation:
                '**Policy Improvement from $U^{\\pi_2}_4 = (7.52, 8.69, 7.70, 5.855)$**:\n' +
                '- $S_0$: $A = 7.105$, **$B = 7.591$**, $C = 4.855 \\implies \\pi_3(S_0) = B$\n' +
                '- $S_1$: $A = -9.000$, **$C = 8.770$** $\\implies \\pi_3(S_1) = C$\n' +
                '- $S_2$: $A = 4.855$, **$B = 7.690$** $\\implies \\pi_3(S_2) = B$\n' +
                '- $S_3$: **$A = 6.610$**, $B = -9.000 \\implies \\pi_3(S_3) = A$\n' +
                'Since $\\pi_3 = \\pi_2$, Policy Iteration terminates!',
              result: 'Converged in 3 policy steps: $\\pi^* = (B, C, B, A)$.',
            },
          ],
          finalAnswer:
            'Starting from $\\pi_0 = (A, A, A, A)$, Policy Iteration progresses $\\pi_0 = (A, A, A, A) \\to \\pi_1 = (C, C, A, A) \\to \\pi_2 = (B, C, B, A) = \\pi_3$ and converges to the optimal policy **$\\pi^*(S_0) = B,\\; \\pi^*(S_1) = C,\\; \\pi^*(S_2) = B,\\; \\pi^*(S_3) = A$**.',
        },
        {
          id: 'ind1819-p4-3',
          label: 'Part 3 — Q-Learning (3 Episodes, $\\alpha = 0.5, \\gamma = 1$)',
          prompt:
            'Carry out 3 episodes of the Q-learning algorithm with $\\alpha = 0.5$ and $\\gamma = 1$, using the given random number sequence for non-deterministic transitions, and return the resulting policy.',
          steps: [
            {
              title: 'UCLM Q-Learning Update Rule (Terminal Target Convention)',
              methodUsed: 'Off-Policy Q-Learning',
              unitRef: 'unit-5',
              formula:
                '\\hat{Q}(s, a) \\leftarrow (1 - \\alpha)\\hat{Q}(s, a) + \\alpha\\, y, \\qquad y = \\begin{cases} r + \\gamma R(s\'), & s\' \\in F \\\\ r + \\gamma \\max_{a\'} \\hat{Q}(s\', a\'), & s\' \\in S \\end{cases}',
              explanation:
                'Initialize $\\hat{Q}(s, a) = 0$ for all $(s, a)$. Each episode starts at $S_0$ and selects actions **greedily** ($a = \\arg\\max_{a\'} \\hat{Q}(s, a\')$, ties broken alphabetically `A` $\\prec$ `B` $\\prec$ `C`). Because no $\\varepsilon$ is specified, random numbers are consumed **only** on non-deterministic transitions (ordered alphanumerically by destination state). **Critical UCLM convention**: on entering a terminal state $s\' \\in F$, the target includes both the step reward $r = -1$ and the discounted terminal reward $\\gamma R(s\')$: $y = r + \\gamma R(s\')$.',
            },
            {
              title: 'Episode 1 (Consumes $u_1 = 0.18, u_2 = 0.73, u_3 = 0.12$)',
              methodUsed: 'Q-Learning Episode Trace',
              unitRef: 'unit-5',
              explanation:
                'Starting at $S_0$ with all $\\hat{Q} = 0$:',
              calculation:
                '1. **$S_0$**: tie $(A,B,C)=0 \\implies$ pick `A`. Non-deterministic ($0.5\\,S_0, 0.5\\,S_1$), $u_1 = 0.18 < 0.5 \\implies s\' = S_0$.\n' +
                '   $y = -1 + 1\\cdot\\max \\hat{Q}(S_0,\\cdot) = -1 + 0 = -1 \\implies \\hat{Q}(S_0, A) = 0.5(0) + 0.5(-1) = -0.5$.\n' +
                '2. **$S_0$**: $\\hat{Q}(S_0)=\\{-0.5, 0, 0\\}$, tie $(B,C) \\implies$ pick `B`. Non-deterministic ($0.9\\,S_1, 0.1\\,S_2$), $u_2 = 0.73 < 0.9 \\implies s\' = S_1$.\n' +
                '   $y = -1 + 0 = -1 \\implies \\hat{Q}(S_0, B) = 0.5(0) + 0.5(-1) = -0.5$.\n' +
                '3. **$S_1$**: tie $(A,C)=0 \\implies$ pick `A`. Non-deterministic ($0.9\\,S_4, 0.1\\,S_5$), $u_3 = 0.12 < 0.9 \\implies s\' = S_4$ (**terminal**, $R(S_4)=-10$).\n' +
                '   $y = -1 + 1(-10) = -11 \\implies \\hat{Q}(S_1, A) = 0.5(0) + 0.5(-11) = -5.5$. Episode 1 ends.',
              result:
                'After Ep. 1: $\\hat{Q}(S_0,A)=-0.5,\\; \\hat{Q}(S_0,B)=-0.5,\\; \\hat{Q}(S_1,A)=-5.5$ (all others $0$).',
            },
            {
              title: 'Episode 2 (Consumes $u_4 = 0.67, u_5 = 0.43$)',
              methodUsed: 'Q-Learning Episode Trace',
              unitRef: 'unit-5',
              explanation:
                'Reset to $S_0$. Deterministic transitions (`(S0,C)->S3` and `(S2,A)->S3`) do not consume random numbers:',
              calculation:
                '1. **$S_0$**: $\\hat{Q}(S_0)=\\{A:-0.5, B:-0.5, C:0\\} \\implies$ pick `C`. Deterministic ($p=1$) $\\implies s\' = S_3$.\n' +
                '   $y = -1 + \\max \\hat{Q}(S_3,\\cdot) = -1 + 0 = -1 \\implies \\hat{Q}(S_0, C) = 0.5(0) + 0.5(-1) = -0.5$.\n' +
                '2. **$S_3$**: tie $(A,B)=0 \\implies$ pick `A`. Non-deterministic ($0.5\\,S_0, 0.5\\,S_2$), $u_4 = 0.67 \\ge 0.5 \\implies s\' = S_2$.\n' +
                '   $y = -1 + \\max \\hat{Q}(S_2,\\cdot) = -1 + 0 = -1 \\implies \\hat{Q}(S_3, A) = 0.5(0) + 0.5(-1) = -0.5$.\n' +
                '3. **$S_2$**: tie $(A,B)=0 \\implies$ pick `A`. Deterministic ($p=1$) $\\implies s\' = S_3$.\n' +
                '   $y = -1 + \\max\\{-0.5, 0\\} = -1 + 0 = -1 \\implies \\hat{Q}(S_2, A) = 0.5(0) + 0.5(-1) = -0.5$.\n' +
                '4. **$S_3$**: $\\hat{Q}(S_3)=\\{A:-0.5, B:0\\} \\implies$ pick `B`. Non-deterministic ($0.1\\,S_5, 0.9\\,S_6$), $u_5 = 0.43 \\ge 0.1 \\implies s\' = S_6$ (**terminal**, $R(S_6)=-10$).\n' +
                '   $y = -1 + 1(-10) = -11 \\implies \\hat{Q}(S_3, B) = 0.5(0) + 0.5(-11) = -5.5$. Episode 2 ends.',
              result:
                'After Ep. 2: $\\hat{Q}(S_0,C)=-0.5,\\; \\hat{Q}(S_3,A)=-0.5,\\; \\hat{Q}(S_2,A)=-0.5,\\; \\hat{Q}(S_3,B)=-5.5$.',
            },
            {
              title: 'Episode 3 (Consumes $u_6 = 0.72, u_7 = 0.81$) & Final Greedy Policy',
              methodUsed: 'Q-Learning Episode Trace & Policy Extraction',
              unitRef: 'unit-5',
              explanation:
                'Reset to $S_0$ for Episode 3 (consuming only 7 random numbers in total across all 3 episodes):',
              calculation:
                '1. **$S_0$**: 3-way tie $\\hat{Q}(S_0)=\\{-0.5, -0.5, -0.5\\} \\implies$ pick `A` (alphabetical). Non-deterministic ($0.5\\,S_0, 0.5\\,S_1$), $u_6 = 0.72 \\ge 0.5 \\implies s\' = S_1$.\n' +
                '   $\\max \\hat{Q}(S_1,\\cdot) = \\max\\{-5.5, 0\\} = 0 \\implies y = -1 + 0 = -1 \\implies \\hat{Q}(S_0, A) = 0.5(-0.5) + 0.5(-1) = -0.75$.\n' +
                '2. **$S_1$**: $\\hat{Q}(S_1)=\\{A:-5.5, C:0\\} \\implies$ pick `C`. Non-deterministic ($0.1\\,S_2, 0.9\\,S_5$), $u_7 = 0.81 \\ge 0.1 \\implies s\' = S_5$ (**terminal**, $R(S_5)=+10$).\n' +
                '   $y = -1 + 1(+10) = +9 \\implies \\hat{Q}(S_1, C) = 0.5(0) + 0.5(9) = +4.5$. Episode 3 ends.',
              table: {
                caption: 'Final Q-Table and Extracted Greedy Policy after 3 Episodes',
                headers: ['State $s$', '$\\hat{Q}(s, A)$', '$\\hat{Q}(s, B)$', '$\\hat{Q}(s, C)$', 'Greedy Policy $\\pi(s) = \\arg\\max_a \\hat{Q}(s,a)$'],
                rows: [
                  ['$S_0$', '$-0.75$', '**$-0.50$**', '$-0.50$', '**`B`** (tie `B, C` broken alphabetically)'],
                  ['$S_1$', '$-5.50$', '—', '**$+4.50$**', '**`C`**'],
                  ['$S_2$', '$-0.50$', '**$0.00$**', '—', '**`B`**'],
                  ['$S_3$', '**$-0.50$**', '$-5.50$', '—', '**`A`**'],
                ],
                highlightLastRow: false,
              },
              result:
                'Even after just 3 episodes, the extracted greedy policy $\\pi = (B, C, B, A)$ matches the exact optimal policy $\\pi^*$!',
            },
          ],
          finalAnswer:
            'After 3 episodes (consuming 7 random numbers: `0.18, 0.73, 0.12, 0.67, 0.43, 0.72, 0.81`), the Q-table is: $S_0: (-0.75, -0.50, -0.50)$, $S_1: (A:-5.50, C:+4.50)$, $S_2: (-0.50, 0.00)$, $S_3: (-0.50, -5.50)$. The resulting greedy policy is **$\\pi(S_0) = B,\\; \\pi(S_1) = C,\\; \\pi(S_2) = B,\\; \\pi(S_3) = A$**, matching the optimal policy $\\pi^*$ from Value Iteration and Policy Iteration.',
        },
      ],
    },

    // =========================================================================
    // PROBLEM 8 (Problem 5 inside PDF): m-Hospital Location Optimization
    // =========================================================================
    {
      id: 'ind1819-p8',
      number: 'Problem 8',
      title: 'm-Hospital Location (p-Median) — Local Search & Genetic Algorithms',
      topics: ['COP Representation', 'Hill Climbing', 'Closed Crossover', 'Genetic Algorithms'],
      unitIds: ['unit-6', 'unit-7', 'unit-8'],
      crossRef:
        'Archived as Problem8.pdf; titled "Problem 5: Optimization" (published 30/11/2018) inside the PDF.',
      statement:
        'Consider $n$ cities $c_1, \\dots, c_n$ in a region, where each city $c_i$ has $h(c_i)$ inhabitants and pairwise distances are given by a symmetric $n \\times n$ matrix $D(i, i\')$ with $D(i, i) = 0$. The government wants to build $m$ hospitals ($m \\ll n$), each in a **different city**, assigning each city\'s inhabitants to their **nearest hospital** (distance $0$ if the city has a hospital). The objective is to **minimize the average travel distance per inhabitant**.\n\nFigure 1 gives an instance with $n = 6$ cities of Castilla-La Mancha and total population $P = \\sum_{i=1}^{6} h(c_i) = 553{,}522$, where $m = 3$ hospitals are to be located.',
      dataTables: [
        {
          caption: 'Figure 1 Data — Symmetric Distance Matrix D (km) and Inhabitants h(c_i)',
          headers: ['City (Code)', 'AB', 'CR', 'CU', 'GU', 'TA', 'TO', 'Inhabitants $h(c_i)$'],
          rows: [
            ['Albacete (`AB`)', '0', '206', '142', '309', '313', '240', '172,816'],
            ['Ciudad Real (`CR`)', '206', '0', '241', '254', '200', '119', '74,641'],
            ['Cuenca (`CU`)', '142', '241', '0', '186', '253', '187', '54,876'],
            ['Guadalajara (`GU`)', '309', '254', '186', '0', '172', '129', '84,145'],
            ['Talavera (`TA`)', '313', '200', '253', '172', '0', '81', '83,303'],
            ['Toledo (`TO`)', '240', '119', '187', '129', '81', '0', '83,741'],
            ['**Total Regional Population $P$**', '—', '—', '—', '—', '—', '—', '**553,522**'],
          ],
          highlightLastRow: true,
        },
      ],
      figures: [
        {
          src: '/figures/exercises/ind1819_p8_table.png',
          caption: 'Figure 1 from Problem8.pdf: Distance matrix and inhabitants per city.',
        },
      ],
      subQuestions: [
        {
          id: 'ind1819-p8-1',
          label: 'Part 1 — Configuration Representation',
          prompt:
            'Propose a representation for the configurations and describe it clearly and concisely. Illustrate it using Figure 1.',
          steps: [
            {
              title: 'Fixed-Cardinality Binary Vector (Isomorphic to an m-Subset)',
              methodUsed: 'Constrained COP Representation',
              unitRef: 'unit-6',
              formula:
                'x = (x_1, x_2, \\dots, x_n) \\in \\{0, 1\\}^n \\quad \\text{subject to} \\quad \\sum_{i=1}^{n} x_i = m',
              explanation:
                'Each gene $x_i \\in \\{0, 1\\}$ indicates whether a hospital is built in city $c_i$ ($x_i = 1$) or not ($x_i = 0$). Equivalently, $x$ corresponds one-to-one to the $m$-element subset of selected cities $H(x) = \\{i \\in \\{1, \\dots, n\\} : x_i = 1\\}$ with $|H(x)| = m$.\n- **Built-in feasibility**: Every city receives at most one hospital (no duplicates), order does not matter (no $m!$ permutation redundancy), and exactly $m$ hospitals are placed.\n- **Search space size**: $|C| = \\binom{n}{m}$. For Figure 1 ($n = 6, m = 3$), $|C| = \\binom{6}{3} = 20$ valid configurations (compared to $2^6 = 64$ unconstrained binary vectors or $6^3 = 216$ ordered triples).',
              calculation:
                'Ordering cities alphabetically as `(AB, CR, CU, GU, TA, TO)`:\n- Starting configuration `{Guadalajara, Talavera, Toledo}` $\\leftrightarrow$ `x_0 = (0, 0, 0, 1, 1, 1)` $\\leftrightarrow$ $H(x_0) = \\{\\text{GU}, \\text{TA}, \\text{TO}\\}$.\n- Another example: `{Albacete, Guadalajara, Toledo}` $\\leftrightarrow$ `(1, 0, 0, 1, 0, 1)`.',
              result: 'Binary vector of length $n$ with exactly $m$ ones (equivalently an $m$-subset $H(x)$); $|C| = \\binom{n}{m} = 20$.',
            },
          ],
          finalAnswer:
            'Represent a configuration as a constrained binary vector $x = (x_1, \\dots, x_n) \\in \\{0, 1\\}^n$ with $\\sum_{i=1}^n x_i = m$ (equivalently the $m$-subset $H(x) = \\{i : x_i = 1\\}$), giving search-space size $\\binom{n}{m}$. For Figure 1 (`AB, CR, CU, GU, TA, TO`), `{GU, TA, TO}` is encoded as `(0, 0, 0, 1, 1, 1)`.',
        },
        {
          id: 'ind1819-p8-2',
          label: 'Part 2 — Evaluation Function',
          prompt:
            'From the representation above, formalize an evaluation function returning the average distance to the nearest hospital for all inhabitants, and illustrate it with an example.',
          steps: [
            {
              title: 'Population-Weighted Average Distance to Nearest Hospital',
              methodUsed: 'Objective Function Formalization',
              unitRef: 'unit-6',
              formula:
                'f(x) = \\frac{\\displaystyle\\sum_{i=1}^{n} h(c_i) \\cdot \\min_{j \\in H(x)} D(i, j)}{\\displaystyle\\sum_{i=1}^{n} h(c_i)}, \\qquad x^* = \\arg\\min_{x \\in C} f(x)',
              explanation:
                'Let $H(x) = \\{j : x_j = 1\\}$ be the set of $m$ cities with hospitals and $P = \\sum_{i=1}^{n} h(c_i)$ be the total population. Every inhabitant of city $c_i$ travels $d(c_i, H(x)) = \\min_{j \\in H(x)} D(i, j)$ (which is $0$ whenever $x_i = 1$ since $D(i, i) = 0$). Summing $h(c_i) \\cdot d(c_i, H(x))$ over all cities and dividing by $P$ yields the exact **mean travel distance per inhabitant**, which we seek to **minimize**.',
              calculation:
                '**Worked Example on $x_0 = (0,0,0,1,1,1) = \\{\\text{GU}, \\text{TA}, \\text{TO}\\}$** ($P = 553{,}522$):\n' +
                '- `AB` ($172{,}816$): $\\min(D_{\\text{AB,GU}}=309,\\; D_{\\text{AB,TA}}=313,\\; D_{\\text{AB,TO}}=240) = 240 \\implies 172{,}816 \\times 240 = 41{,}475{,}840$\n' +
                '- `CR` ($74{,}641$): $\\min(254, 200, 119) = 119 \\implies 74{,}641 \\times 119 = 8{,}882{,}279$\n' +
                '- `CU` ($54{,}876$): $\\min(186, 253, 187) = 186 \\implies 54{,}876 \\times 186 = 10{,}206{,}936$\n' +
                '- `GU`, `TA`, `TO`: hospital present $\\implies d = 0$\n' +
                '- Total weighted distance $= 41{,}475{,}840 + 8{,}882{,}279 + 10{,}206{,}936 = 60{,}565{,}055\\text{ inhabitant}\\cdot\\text{km}$\n' +
                '- $f(x_0) = \\dfrac{60{,}565{,}055}{553{,}522} \\approx 109.4176\\text{ km}$.',
              result: '$f(\\{\\text{GU}, \\text{TA}, \\text{TO}\\}) = 109.4176\\text{ km}$.',
            },
          ],
          finalAnswer:
            'Minimize $f(x) = \\dfrac{\\sum_{i=1}^{n} h(c_i) \\min_{j \\in H(x)} D(i, j)}{\\sum_{i=1}^{n} h(c_i)}$. For $x_0 = \\{\\text{GU}, \\text{TA}, \\text{TO}\\}$, $f(x_0) = \\dfrac{60{,}565{,}055}{553{,}522} \\approx 109.4176\\text{ km}$.',
        },
        {
          id: 'ind1819-p8-3',
          label: 'Part 3 — Neighborhood Operator for Local Search',
          prompt:
            'Describe a neighborhood operator that allows implementing Local Search methods and provide examples of application.',
          steps: [
            {
              title: '1-Swap (Single Hospital Relocation) Operator',
              methodUsed: 'Closed Neighborhood Operator',
              unitRef: 'unit-7',
              formula:
                'N(x) = \\Big\\{\\, (H(x) \\setminus \\{u\\}) \\cup \\{v\\} \\;:\\; u \\in H(x),\\; v \\notin H(x) \\,\\Big\\}, \\qquad |N(x)| = m(n - m)',
              explanation:
                'Because a single bit-flip would change the number of hospitals to $m \\pm 1$ (infeasible), we define the **1-Swap (relocate one hospital)** operator: pick one city $u$ currently hosting a hospital ($x_u = 1$) and one city $v$ without a hospital ($x_v = 0$), and swap their values ($x_u \\leftarrow 0$, $x_v \\leftarrow 1$).\n- **Closed**: Always preserves $\\sum x_i = m$ and distinct hospital locations.\n- **Size**: $|N(x)| = m(n - m)$. For $n = 6, m = 3$, every configuration has $3 \\times 3 = 9$ neighbors.\n- **Connected**: Any valid configuration can reach any other valid configuration in at most $\\min(m, n - m)$ swaps.',
              calculation:
                '**Examples from $x_0 = (0,0,0,1,1,1) = \\{\\text{GU}, \\text{TA}, \\text{TO}\\}$**:\n' +
                '- Swap `TA` $\\to$ `AB`: yields `(1,0,0,1,0,1)` $= \\{\\text{AB}, \\text{GU}, \\text{TO}\\}$ ($f = 42.3149\\text{ km}$).\n' +
                '- Swap `GU` $\\to$ `CR`: yields `(0,1,0,0,1,1)` $= \\{\\text{CR}, \\text{TA}, \\text{TO}\\}$ ($f = 102.4650\\text{ km}$).',
              result: '1-Swap (relocate 1 hospital): closed, connected, $|N(x)| = m(n-m) = 9$.',
            },
          ],
          finalAnswer:
            '**1-Swap (Relocate 1 Hospital)**: remove one hospital from $u \\in H(x)$ ($x_u: 1 \\to 0$) and place it in $v \\notin H(x)$ ($x_v: 0 \\to 1$). It is closed, connected, and generates $|N(x)| = m(n - m)$ neighbors ($9$ for $n = 6, m = 3$).',
        },
        {
          id: 'ind1819-p8-4',
          label: 'Part 4 — Closed Crossover & Mutation Operators for GAs',
          prompt:
            'Propose a closed crossover operator and a mutation operator for Genetic Algorithms to solve this problem, and describe examples of application.',
          steps: [
            {
              title: 'Closed Crossover: Common-Preserving Subset Recombination',
              methodUsed: 'Closed GA Crossover',
              unitRef: 'unit-8',
              formula:
                'I = H_1 \\cap H_2,\\quad U_1 = H_1 \\setminus I,\\quad U_2 = H_2 \\setminus I,\\quad r = |U_1| = |U_2| = m - |I|',
              explanation:
                'Standard 1-point binary crossover is **not closed** (it can produce children with $\\ne m$ ones). Instead, define **Common-Preserving Subset Crossover** on two parents $H_1, H_2$:\n1. Both offspring inherit every hospital shared by both parents: $I = H_1 \\cap H_2$.\n2. Order the remaining unique cities $U_1 = H_1 \\setminus I$ and $U_2 = H_2 \\setminus I$ (both have size $r = m - |I|$).\n3. If $r \\ge 2$, choose a cut point $c \\in \\{1, \\dots, r - 1\\}$ (e.g., $c = \\lfloor r/2 \\rfloor$) and exchange tails:\n   $$C_1 = I \\cup U_1[1..c] \\cup U_2[c+1..r], \\qquad C_2 = I \\cup U_2[1..c] \\cup U_1[c+1..r]$$\n4. If $r \\le 1$, no distinct common-preserving recombination exists, so $C_1 = H_1, C_2 = H_2$.\n- **Proof of closure**: Since $I, U_1, U_2$ are pairwise disjoint, both $C_1$ and $C_2$ contain exactly $|I| + c + (r - c) = m$ **distinct** cities.',
              calculation:
                '**Crossover Example**: $P_1 = \\{\\text{AB}, \\text{CR}, \\text{GU}\\}$ and $P_2 = \\{\\text{CU}, \\text{GU}, \\text{TO}\\}$.\n' +
                '- Shared: $I = \\{\\text{GU}\\}$; Unique: $U_1 = [\\text{AB}, \\text{CR}]$, $U_2 = [\\text{CU}, \\text{TO}]$ ($r = 2$, cut $c = 1$).\n' +
                '- $C_1 = \\{\\text{GU}\\} \\cup \\{\\text{AB}\\} \\cup \\{\\text{TO}\\} = \\{\\text{AB}, \\text{GU}, \\text{TO}\\}$ `(1,0,0,1,0,1)`.\n' +
                '- $C_2 = \\{\\text{GU}\\} \\cup \\{\\text{CU}\\} \\cup \\{\\text{CR}\\} = \\{\\text{CR}, \\text{CU}, \\text{GU}\\}$ `(0,1,1,1,0,0)`.',
              result: 'Common-Preserving Subset Crossover always produces valid $m$-hospital children.',
            },
            {
              title: 'Closed Mutation: Random 1-Swap Mutation',
              methodUsed: 'Closed GA Mutation',
              unitRef: 'unit-8',
              explanation:
                'With mutation probability $p_m$ (per individual), apply a random **1-Swap**: select one hospital city $u \\in H(x)$ uniformly at random and one non-hospital city $v \\notin H(x)$ uniformly at random, and form $H\' = (H(x) \\setminus \\{u\\}) \\cup \\{v\\}$.\n- Preserves exact cardinality $|H\'| = m$ (closed) and introduces cities missing from the current population, ensuring global reachability.',
              calculation:
                '**Mutation Example**: On $x = \\{\\text{CR}, \\text{CU}, \\text{GU}\\}$ `(0,1,1,1,0,0)`, randomly pick $u = \\text{CU}$ and $v = \\text{AB}$ $\\implies x\' = \\{\\text{AB}, \\text{CR}, \\text{GU}\\}$ `(1,1,0,1,0,0)`.',
              result: '1-Swap mutation is closed and restores lost genetic diversity.',
            },
          ],
          finalAnswer:
            '**Closed Crossover**: Common-Preserving Subset Crossover keeps $I = H_1 \\cap H_2$ and exchanges splits of $U_1 = H_1 \\setminus I$ and $U_2 = H_2 \\setminus I$ (always yielding $m$ distinct cities). **Closed Mutation**: Random 1-Swap replaces a random $u \\in H(x)$ with a random $v \\notin H(x)$.',
        },
        {
          id: 'ind1819-p8-5',
          label: 'Part 5 — Two Iterations of Hill Climbing ($m = 3$)',
          prompt:
            'Using Figure 1, execute two iterations of Hill Climbing to locate three hospitals starting from Toledo, Talavera, and Guadalajara.',
          steps: [
            {
              title: 'Initial State & Hill Climbing Iteration 1',
              methodUsed: 'Best-Improvement Hill Climbing',
              unitRef: 'unit-7',
              explanation:
                'Start at $x_0 = \\{\\text{GU}, \\text{TA}, \\text{TO}\\}$ `(0,0,0,1,1,1)` with $f(x_0) = \\dfrac{60{,}565{,}055}{553{,}522} = 109.4176\\text{ km}$. Following UCLM Unit 7 basic Hill Climbing (best-improvement / steepest descent for minimization), evaluate all $3 \\times 3 = 9$ neighbors in $N(x_0)$:',
              table: {
                caption: 'Hill Climbing Iteration 1 — Full Neighborhood N(x_0) of {GU, TA, TO}',
                headers: ['Move', 'Neighbor $x\'$', 'Binary', 'Weighted Sum ($\\text{inh}\\cdot\\text{km}$)', 'Avg Dist $f(x\')$ (km)'],
                rows: [
                  ['`GU` $\\to$ `AB`', '$\\{\\text{AB}, \\text{TA}, \\text{TO}\\}$', '`100011`', '27,529,376', '49.7349'],
                  ['`GU` $\\to$ `CR`', '$\\{\\text{CR}, \\text{TA}, \\text{TO}\\}$', '`010011`', '56,716,613', '102.4650'],
                  ['`GU` $\\to$ `CU`', '$\\{\\text{CU}, \\text{TA}, \\text{TO}\\}$', '`001011`', '44,276,856', '79.9911'],
                  ['**`TA` $\\to$ `AB`**', '**$\\{\\text{AB}, \\text{GU}, \\text{TO}\\}$**', '**`100101`**', '**23,422,214**', '**42.3149 (BEST)**'],
                  ['`TA` $\\to$ `CR`', '$\\{\\text{CR}, \\text{GU}, \\text{TO}\\}$', '`010101`', '52,554,575', '94.9458'],
                  ['`TA` $\\to$ `CU`', '$\\{\\text{CU}, \\text{GU}, \\text{TO}\\}$', '`001101`', '40,169,694', '72.5711'],
                  ['`TO` $\\to$ `AB`', '$\\{\\text{AB}, \\text{GU}, \\text{TA}\\}$', '`100110`', '29,503,613', '53.3016'],
                  ['`TO` $\\to$ `CR`', '$\\{\\text{CR}, \\text{GU}, \\text{TA}\\}$', '`010110`', '52,590,053', '95.0099'],
                  ['`TO` $\\to$ `CU`', '$\\{\\text{CU}, \\text{GU}, \\text{TA}\\}$', '`001110`', '46,251,093', '83.5578'],
                ],
                highlightLastRow: false,
              },
              calculation:
                'Best neighbor is $x_1 = \\{\\text{AB}, \\text{GU}, \\text{TO}\\}$ (`TA` $\\to$ `AB`): `CR` $\\to$ `TO` ($119$), `CU` $\\to$ `AB` ($142$), `TA` $\\to$ `TO` ($81$):\n' +
                '$74{,}641(119) + 54{,}876(142) + 83{,}303(81) = 8{,}882{,}279 + 7{,}792{,}392 + 6{,}747{,}543 = 23{,}422{,}214 \\implies f(x_1) = 42.3149\\text{ km} < 109.4176\\text{ km}$. Move to $x_1$!',
              result: 'Iteration 1 moves to $x_1 = \\{\\text{Albacete}, \\text{Guadalajara}, \\text{Toledo}\\}$ ($f = 42.3149\\text{ km}$).',
            },
            {
              title: 'Hill Climbing Iteration 2 & Optimality Check',
              methodUsed: 'Best-Improvement Hill Climbing',
              unitRef: 'unit-7',
              explanation:
                'Evaluate all $9$ neighbors of $x_1 = \\{\\text{AB}, \\text{GU}, \\text{TO}\\}$ `(1,0,0,1,0,1)`:',
              table: {
                caption: 'Hill Climbing Iteration 2 — Full Neighborhood N(x_1) of {AB, GU, TO}',
                headers: ['Move', 'Neighbor $x\'$', 'Binary', 'Weighted Sum ($\\text{inh}\\cdot\\text{km}$)', 'Avg Dist $f(x\')$ (km)'],
                rows: [
                  ['`GU` $\\to$ `CR`', '$\\{\\text{AB}, \\text{CR}, \\text{TO}\\}$', '`110001`', '25,394,640', '45.8783'],
                  ['`GU` $\\to$ `CU`', '$\\{\\text{AB}, \\text{CU}, \\text{TO}\\}$', '`101001`', '26,484,527', '47.8473'],
                  ['`GU` $\\to$ `TA`', '$\\{\\text{AB}, \\text{TA}, \\text{TO}\\}$', '`100011`', '27,529,376', '49.7349'],
                  ['`TO` $\\to$ `TA`', '$\\{\\text{AB}, \\text{GU}, \\text{TA}\\}$', '`100110`', '29,503,613', '53.3016'],
                  ['`TO` $\\to$ `CR`', '$\\{\\text{AB}, \\text{CR}, \\text{GU}\\}$', '`110100`', '32,085,687', '57.9664'],
                  ['`AB` $\\to$ `CU`', '$\\{\\text{CU}, \\text{GU}, \\text{TO}\\}$', '`001101`', '40,169,694', '72.5711'],
                  ['`TO` $\\to$ `CU`', '$\\{\\text{AB}, \\text{CU}, \\text{GU}\\}$', '`101100`', '40,506,751', '73.1800'],
                  ['`AB` $\\to$ `CR`', '$\\{\\text{CR}, \\text{GU}, \\text{TO}\\}$', '`010101`', '52,554,575', '94.9458'],
                  ['`AB` $\\to$ `TA`', '$\\{\\text{GU}, \\text{TA}, \\text{TO}\\}$', '`000111`', '60,565,055', '109.4176'],
                ],
                highlightLastRow: false,
              },
              calculation:
                'Best neighbor in $N(x_1)$ is $\\{\\text{AB}, \\text{CR}, \\text{TO}\\}$ with $f = 45.8783\\text{ km} > 42.3149\\text{ km}$. **No neighbor improves $x_1$**, so Hill Climbing stops at a local optimum. Exhaustive verification of all $\\binom{6}{3} = 20$ configurations confirms that $\\{\\text{AB}, \\text{GU}, \\text{TO}\\}$ is in fact the **unique global optimum**!',
              result: 'Iteration 2 finds no improving neighbor; Hill Climbing terminates at the global optimum $\\{\\text{AB}, \\text{GU}, \\text{TO}\\}$ ($42.3149\\text{ km}$).',
            },
          ],
          finalAnswer:
            '**Iteration 1**: Moves from $\\{\\text{GU}, \\text{TA}, \\text{TO}\\}$ ($109.4176\\text{ km}$) to **$x_1 = \\{\\text{Albacete}, \\text{Guadalajara}, \\text{Toledo}\\}$ ($42.3149\\text{ km}$)** via swap `TA` $\\to$ `AB`. **Iteration 2**: All 9 neighbors have $f \\ge 45.8783\\text{ km} > 42.3149\\text{ km}$, so Hill Climbing terminates at $\\{\\text{AB}, \\text{GU}, \\text{TO}\\}$ (which is also the unique global optimum).',
        },
        {
          id: 'ind1819-p8-6',
          label: 'Part 6 — One GA Generation from the HC Neighborhood',
          prompt:
            'Use the neighborhood obtained after two iterations of Hill Climbing as the initial population $P_0$: (a) order by decreasing fitness and cross consecutive pairs; (b) mutate two individuals; (c) evaluate and compare with $P_0$.',
          steps: [
            {
              title: 'Part (a): Order $P_0 = N(x_1)$ by Decreasing Fitness & Apply Pairwise Crossover',
              methodUsed: 'Ranking + Common-Preserving Crossover',
              unitRef: 'unit-8',
              explanation:
                'Since we **minimize** average distance $f(x)$, ordering by **decreasing fitness** means ordering by **increasing average distance** $f(x)$. The 9 individuals of $P_0 = N(x_1)$ (mean $67.2048\\text{ km}$, best $45.8783\\text{ km}$, worst $109.4176\\text{ km}$) are paired as $(I_1, I_2), (I_3, I_4), (I_5, I_6), (I_7, I_8)$, while the unpaired 9th individual $I_9$ passes unchanged to the next step:',
              calculation:
                '- **Pair $(I_1, I_2)$**: $\\{\\text{AB},\\text{CR},\\text{TO}\\} \\times \\{\\text{AB},\\text{CU},\\text{TO}\\}$ $\\implies I=\\{\\text{AB},\\text{TO}\\}, r=1 \\implies$ unchanged: $C_1 = \\{\\text{AB},\\text{CR},\\text{TO}\\}$, $C_2 = \\{\\text{AB},\\text{CU},\\text{TO}\\}$.\n' +
                '- **Pair $(I_3, I_4)$**: $\\{\\text{AB},\\text{TA},\\text{TO}\\} \\times \\{\\text{AB},\\text{GU},\\text{TA}\\}$ $\\implies I=\\{\\text{AB},\\text{TA}\\}, r=1 \\implies$ unchanged: $C_3 = \\{\\text{AB},\\text{TA},\\text{TO}\\}$, $C_4 = \\{\\text{AB},\\text{GU},\\text{TA}\\}$.\n' +
                '- **Pair $(I_5, I_6)$**: $\\{\\text{AB},\\text{CR},\\text{GU}\\} \\times \\{\\text{CU},\\text{GU},\\text{TO}\\}$ $\\implies I=\\{\\text{GU}\\}, U_1=[\\text{AB},\\text{CR}], U_2=[\\text{CU},\\text{TO}]$ ($c=1$):\n' +
                '  $C_5 = \\{\\text{AB}, \\text{GU}, \\text{TO}\\}$ (**$42.3149\\text{ km}$ — global optimum rediscovered!**), $C_6 = \\{\\text{CR}, \\text{CU}, \\text{GU}\\}$ ($88.2226\\text{ km}$).\n' +
                '- **Pair $(I_7, I_8)$**: $\\{\\text{AB},\\text{CU},\\text{GU}\\} \\times \\{\\text{CR},\\text{GU},\\text{TO}\\}$ $\\implies I=\\{\\text{GU}\\}, U_1=[\\text{AB},\\text{CU}], U_2=[\\text{CR},\\text{TO}]$ ($c=1$):\n' +
                '  $C_7 = \\{\\text{AB}, \\text{GU}, \\text{TO}\\}$ (**$42.3149\\text{ km}$**), $C_8 = \\{\\text{CR}, \\text{CU}, \\text{GU}\\}$ ($88.2226\\text{ km}$).\n' +
                '- **Unpaired $I_9$**: $C_9 = \\{\\text{GU}, \\text{TA}, \\text{TO}\\}$ ($109.4176\\text{ km}$).',
              result: 'Crossover recombines parental building blocks (`AB` + `GU` + `TO`) to discover the global optimum `42.3149 km` (not present in $P_0$!).',
            },
            {
              title: 'Part (b): Select Two Individuals & Apply 1-Swap Mutation',
              methodUsed: '1-Swap Mutation',
              unitRef: 'unit-8',
              explanation:
                'Select two individuals from the post-crossover population — e.g., $C_6 = \\{\\text{CR}, \\text{CU}, \\text{GU}\\}$ and $C_9 = \\{\\text{GU}, \\text{TA}, \\text{TO}\\}$ — and apply 1-Swap mutation:',
              calculation:
                '- Mutate $C_6 = \\{\\text{CR}, \\text{CU}, \\text{GU}\\}$: swap `CU` $\\to$ `AB` $\\implies M_6 = \\{\\text{AB}, \\text{CR}, \\text{GU}\\}$ ($57.9664\\text{ km}$).\n' +
                '- Mutate $C_9 = \\{\\text{GU}, \\text{TA}, \\text{TO}\\}$: swap `GU` $\\to$ `AB` $\\implies M_9 = \\{\\text{AB}, \\text{TA}, \\text{TO}\\}$ ($49.7349\\text{ km}$).\n' +
                '- All other individuals remain unchanged ($M_k = C_k$ for $k \\notin \\{6, 9\\}$).',
              result: 'Mutation yields $M_6 = \\{\\text{AB}, \\text{CR}, \\text{GU}\\}$ and $M_9 = \\{\\text{AB}, \\text{TA}, \\text{TO}\\}$.',
            },
            {
              title: 'Part (c): Full Evaluation & Comparison ($P_0$ vs. New Population $P_1$)',
              methodUsed: 'Population Fitness Comparison',
              unitRef: 'unit-8',
              explanation:
                'Evaluating every individual in the initial population $P_0$ and the new population $P_1$:',
              table: {
                caption: 'Initial Population P_0 vs. Post-Crossover/Mutation Population P_1',
                headers: ['#', '$P_0$ Individual', '$f(P_0)$ (km)', '$P_1$ Individual', '$f(P_1)$ (km)'],
                rows: [
                  ['1', '$\\{\\text{AB}, \\text{CR}, \\text{TO}\\}$', '45.8783', '$\\{\\text{AB}, \\text{CR}, \\text{TO}\\}$', '45.8783'],
                  ['2', '$\\{\\text{AB}, \\text{CU}, \\text{TO}\\}$', '47.8473', '$\\{\\text{AB}, \\text{CU}, \\text{TO}\\}$', '47.8473'],
                  ['3', '$\\{\\text{AB}, \\text{TA}, \\text{TO}\\}$', '49.7349', '$\\{\\text{AB}, \\text{TA}, \\text{TO}\\}$', '49.7349'],
                  ['4', '$\\{\\text{AB}, \\text{GU}, \\text{TA}\\}$', '53.3016', '$\\{\\text{AB}, \\text{GU}, \\text{TA}\\}$', '53.3016'],
                  ['5', '$\\{\\text{AB}, \\text{CR}, \\text{GU}\\}$', '57.9664', '**$\\{\\text{AB}, \\text{GU}, \\text{TO}\\}$** (cross)', '**42.3149**'],
                  ['6', '$\\{\\text{CU}, \\text{GU}, \\text{TO}\\}$', '72.5711', '$\\{\\text{AB}, \\text{CR}, \\text{GU}\\}$ (cross+mut)', '57.9664'],
                  ['7', '$\\{\\text{AB}, \\text{CU}, \\text{GU}\\}$', '73.1800', '**$\\{\\text{AB}, \\text{GU}, \\text{TO}\\}$** (cross)', '**42.3149**'],
                  ['8', '$\\{\\text{CR}, \\text{GU}, \\text{TO}\\}$', '94.9458', '$\\{\\text{CR}, \\text{CU}, \\text{GU}\\}$ (cross)', '88.2226'],
                  ['9', '$\\{\\text{GU}, \\text{TA}, \\text{TO}\\}$', '109.4176', '$\\{\\text{AB}, \\text{TA}, \\text{TO}\\}$ (mut)', '49.7349'],
                  ['**Summary**', 'Best / **Mean** / Worst', '45.88 / **67.20** / 109.42', 'Best / **Mean** / Worst', '**42.31** / **53.04** / **88.22**'],
                ],
                highlightLastRow: true,
              },
              calculation:
                '- **Best individual**: improved from $45.8783\\text{ km}$ to **$42.3149\\text{ km}$** (global optimum reached via crossover!).\n' +
                '- **Population mean**: improved from $67.2048\\text{ km}$ to **$53.0351\\text{ km}$** ($-21.1\\%$ reduction in average travel distance).\n' +
                '- **Worst individual**: improved from $109.4176\\text{ km}$ to **$88.2226\\text{ km}$**.',
              result: 'Yes — the new population strictly improves on best, mean, AND worst average distance!',
            },
          ],
          finalAnswer:
            '**Yes, results improved on every metric**: Best distance dropped from $45.8783\\text{ km}$ to **$42.3149\\text{ km}$** (global optimum $\\{\\text{AB}, \\text{GU}, \\text{TO}\\}$ discovered by crossover), mean distance dropped from **$67.2048\\text{ km}$ to $53.0351\\text{ km}$** ($-21.1\\%$), and worst distance dropped from $109.4176\\text{ km}$ to $88.2226\\text{ km}$.',
        },
      ],
    },

    // =========================================================================
    // EXERCISES 11: Federer vs. Nadal Supervised Classification (Exercises11.pdf)
    // =========================================================================
    {
      id: 'ind1819-ex11',
      number: 'Exercises 11',
      title: 'Federer vs. Nadal — ZeroR, OneR, Decision Tree & Laplace Pruning',
      topics: ['ZeroR & OneR', 'Decision Trees', 'Classification Error', 'Laplace Post-Pruning'],
      unitIds: ['unit-10'],
      statement:
        'A Swiss betting house has collected data on $N = 16$ matches between Federer (`F`) and Nadal (`N`), recorded in Table 1 with attributes `Time` $\\in \\{\\text{Morning, Afternoon, Evening}\\}$, `Kind` $\\in \\{\\text{Friendly, Master, Grand Slam}\\}$, `Surface` $\\in \\{\\text{Grass, Hard, Sand, Mixed}\\}$, and binary class `Winner` $\\in \\{F, N\\}$ ($k = 2$).\n\n- Build a decision tree predicting `Winner` using the greedy algorithm seen in class where the splitting criterion is **partition classification error** (ties broken by `Time` $\\prec$ `Kind` $\\prec$ `Surface` and `F` $\\prec$ `N`).\n- Prune the resulting tree using **bottom-up Laplace error estimation**.\n- For completeness and comparison, we also compute the **ZeroR** and **OneR** baseline classifiers from Unit 10.',
      dataTables: [
        {
          caption: 'Table 1: Federer vs. Nadal — 16 Matches (11 F, 5 N)',
          headers: ['#', 'Time', 'Kind', 'Surface', 'Winner'],
          rows: [
            ['1', 'Morning', 'Master', 'Grass', '`F`'],
            ['2', 'Morning', 'Master', 'Grass', '`F`'],
            ['3', 'Evening', 'Friendly', 'Hard', '`F`'],
            ['4', 'Evening', 'Friendly', 'Hard', '`F`'],
            ['5', 'Afternoon', 'Grand Slam', 'Hard', '`F`'],
            ['6', 'Afternoon', 'Grand Slam', 'Hard', '`F`'],
            ['7', 'Afternoon', 'Grand Slam', 'Hard', '`F`'],
            ['8', 'Afternoon', 'Grand Slam', 'Grass', '`F`'],
            ['9', 'Afternoon', 'Grand Slam', 'Sand', '`F`'],
            ['10', 'Afternoon', 'Grand Slam', 'Sand', '`F`'],
            ['11', 'Afternoon', 'Master', 'Grass', '`F`'],
            ['12', 'Morning', 'Grand Slam', 'Sand', '`N`'],
            ['13', 'Evening', 'Master', 'Mixed', '`N`'],
            ['14', 'Afternoon', 'Friendly', 'Mixed', '`N`'],
            ['15', 'Afternoon', 'Master', 'Sand', '`N`'],
            ['16', 'Afternoon', 'Master', 'Sand', '`N`'],
          ],
        },
      ],
      subQuestions: [
        {
          id: 'ind1819-ex11-baselines',
          label: 'Part (a) — Baseline Classifiers (ZeroR & OneR)',
          prompt:
            'Compute the ZeroR and OneR baseline classifiers on Table 1 to establish reference training accuracy and error rates.',
          steps: [
            {
              title: 'ZeroR Baseline',
              methodUsed: 'ZeroR (Majority Class)',
              unitRef: 'unit-10',
              formula: '\\text{acc} = \\frac{11}{16} = 68.75\\%, \\qquad \\epsilon = \\frac{5}{16} = 31.25\\%',
              explanation:
                'Counting class occurrences across all $16$ matches gives $11$ wins for `F` and $5$ wins for `N`. ZeroR ignores all attributes and always predicts the majority class **`Winner = F`**.',
              result: 'ZeroR: `Winner = F` — Accuracy $11/16 = 68.75\\%$, Error $5/16 = 31.25\\%$.',
            },
            {
              title: 'OneR Baseline (Single Best Attribute)',
              methodUsed: 'OneR (1-Rule Classifier)',
              unitRef: 'unit-10',
              explanation:
                'For each attribute, assign every value its majority class (breaking ties by `F` $\\prec$ `N`) and sum misclassified matches:',
              table: {
                caption: 'OneR Attribute Evaluation on Table 1 (N = 16)',
                headers: ['Attribute', 'Value Breakdown `(F, N) -> Maj [err]`', 'Total Errors', 'Accuracy'],
                rows: [
                  ['`Time`', 'Morning `(2,1)->F [1]`, Afternoon `(7,3)->F [3]`, Evening `(2,1)->F [1]`', '$5/16$ ($31.25\\%$)', '$11/16$ ($68.75\\%$)'],
                  ['`Kind`', 'Friendly `(2,1)->F [1]`, Master `(3,3)->F [3]`, Grand Slam `(6,1)->F [1]`', '$5/16$ ($31.25\\%$)', '$11/16$ ($68.75\\%$)'],
                  ['**`Surface`**', 'Grass `(4,0)->F [0]`, Hard `(5,0)->F [0]`, Sand `(2,3)->N [2]`, Mixed `(0,2)->N [0]`', '**$2/16$ ($12.50\\%$)**', '**$14/16$ ($87.50\\%$)**'],
                ],
                highlightLastRow: true,
              },
              result: 'OneR selects **`Surface`** (Accuracy $14/16 = 87.50\\%$, Error $2/16 = 12.50\\%$).',
            },
          ],
          finalAnswer:
            '**ZeroR**: always predict `F` ($11/16 = 68.75\\%$ acc). **OneR**: split on **`Surface`** (`Grass -> F`, `Hard -> F`, `Sand -> N`, `Mixed -> N`), achieving $14/16 = 87.50\\%$ accuracy ($2/16 = 12.50\\%$ error).',
        },
        {
          id: 'ind1819-ex11-tree',
          label: 'Part (b) — Decision Tree Construction (Classification Error)',
          prompt:
            'Build the decision tree predicting `Winner` using greedy top-down `ConstructTree` with partition classification error (ties: `Time` $\\prec$ `Kind` $\\prec$ `Surface`, `F` $\\prec$ `N`).',
          steps: [
            {
              title: 'Level 0 (Root Node, $N = 16$: 11 F, 5 N)',
              methodUsed: 'ConstructTree — Classification Error',
              unitRef: 'unit-10',
              formula:
                '\\text{Error}(T, A_k) = \\frac{1}{|T|} \\sum_{v \\in \\text{Val}(A_k)} \\left( |T_v| - \\max_{c \\in \\{F, N\\}} |\\{x \\in T_v : \\text{class}(x) = c\\}| \\right)',
              explanation:
                'Evaluating all three attributes $A = \\{\\text{Time, Kind, Surface}\\}$ at the root reproduces the OneR table above:\n- $\\text{Error}(T, \\text{Time}) = 5/16 = 31.25\\%$\n- $\\text{Error}(T, \\text{Kind}) = 5/16 = 31.25\\%$\n- $\\text{Error}(T, \\text{Surface}) = 2/16 = 12.50\\%$ (**minimum**).\n\nSelect **`Surface`** as the root! Three of its four branches are immediately pure:\n- `Surface = Grass`: `(4F, 0N)` $\\to$ **Leaf `F`**\n- `Surface = Hard`: `(5F, 0N)` $\\to$ **Leaf `F`**\n- `Surface = Mixed`: `(0F, 2N)` $\\to$ **Leaf `N`**\n- `Surface = Sand`: `(2F, 3N)` (impure, $N = 5$) $\\to$ recurse with $A = \\{\\text{Time, Kind}\\}$.',
              result: 'Root = `Surface`; only `Surface = Sand` ($N = 5$: rows #9, #10, #12, #15, #16) needs further splitting.',
            },
            {
              title: 'Level 1 (Node `Surface = Sand`, $N = 5$: 2 F, 3 N)',
              methodUsed: 'ConstructTree — Classification Error',
              unitRef: 'unit-10',
              explanation:
                'The 5 matches on `Sand` are: `#9 (Afternoon, Grand Slam, F)`, `#10 (Afternoon, Grand Slam, F)`, `#12 (Morning, Grand Slam, N)`, `#15 (Afternoon, Master, N)`, `#16 (Afternoon, Master, N)`. Evaluate remaining attributes `Time` and `Kind`:',
              table: {
                caption: 'Attribute Evaluation at Node Surface = Sand (N = 5: 2F, 3N)',
                headers: ['Attribute', 'Value Breakdown `(F, N) -> Maj [err]`', 'Error on Sub-Node'],
                rows: [
                  ['`Time`', 'Morning `(0,1)->N [0]`, Afternoon `(2,2)->F [2]` (tie `F` $\\prec$ `N`), Evening `(0,0)`', '$2/5 = 40.0\\%$'],
                  ['**`Kind`**', 'Friendly `(0,0)`, Master `(0,2)->N [0]`, Grand Slam `(2,1)->F [1]`', '**$1/5 = 20.0\\%$**'],
                ],
                highlightLastRow: true,
              },
              calculation:
                'Select **`Kind`** ($1/5 < 2/5$). Parent majority class at `Surface = Sand` is **`N`** (3N vs 2F):\n' +
                '- `Kind = Friendly`: empty ($T_i = \\emptyset$) $\\to$ **Leaf `N`** (parent majority class, `(0F, 0N)`).\n' +
                '- `Kind = Master`: pure `(0F, 2N)` $\\to$ **Leaf `N`**.\n' +
                '- `Kind = Grand Slam`: impure `(2F, 1N)` ($N = 3$) $\\to$ recurse with $A = \\{\\text{Time}\\}$.',
              result: 'Split `Surface = Sand` on **`Kind`**; recurse on `Kind = Grand Slam` ($N = 3$).',
            },
            {
              title: 'Level 2 (Node `Surface = Sand, Kind = Grand Slam`, $N = 3$: 2 F, 1 N) & Full Tree',
              methodUsed: 'ConstructTree — Final Split',
              unitRef: 'unit-10',
              explanation:
                'The 3 remaining matches are `#9 (Afternoon, F)`, `#10 (Afternoon, F)`, and `#12 (Morning, N)`. Splitting on the sole remaining attribute **`Time`** achieves $0/3 = 0\\%$ error (parent majority class is **`F`**):\n- `Time = Morning`: pure `(0F, 1N)` $\\to$ **Leaf `N`**.\n- `Time = Afternoon`: pure `(2F, 0N)` $\\to$ **Leaf `F`**.\n- `Time = Evening`: empty ($T_i = \\emptyset$) $\\to$ **Leaf `F`** (parent majority class, `(0F, 0N)`).',
              diagram:
                '[Surface]  (11F, 5N)\n' +
                '├─ Grass ──► LEAF: F  (4F, 0N)\n' +
                '├─ Hard  ──► LEAF: F  (5F, 0N)\n' +
                '├─ Mixed ──► LEAF: N  (0F, 2N)\n' +
                '└─ Sand  ──► [Kind]  (2F, 3N)\n' +
                '             ├─ Friendly   ──► LEAF: N  (0F, 0N)  [parent maj.]\n' +
                '             ├─ Master     ──► LEAF: N  (0F, 2N)\n' +
                '             └─ Grand Slam ──► [Time]  (2F, 1N)\n' +
                '                               ├─ Morning   ──► LEAF: N  (0F, 1N)\n' +
                '                               ├─ Afternoon ──► LEAF: F  (2F, 0N)\n' +
                '                               └─ Evening   ──► LEAF: F  (0F, 0N)  [parent maj.]',
              result: 'Consistent decision tree with 3 internal nodes, 8 leaves (6 populated + 2 empty default leaves), and $16/16 = 100\\%$ training accuracy.',
            },
          ],
          finalAnswer:
            'The constructed tree splits on **`Surface`** at the root (`Grass -> F`, `Hard -> F`, `Mixed -> N`), splits `Surface = Sand` on **`Kind`** (`Friendly -> N`, `Master -> N`), and splits `Kind = Grand Slam` on **`Time`** (`Morning -> N`, `Afternoon -> F`, `Evening -> F`), achieving $100\\%$ training accuracy ($0/16$ errors).',
        },
        {
          id: 'ind1819-ex11-prune',
          label: 'Part (c) — Bottom-Up Pruning (Laplace Error Estimation)',
          prompt:
            'Prune the constructed decision tree bottom-up using the Laplace error estimation rule seen in class ($k = 2$).',
          steps: [
            {
              title: 'UCLM Laplace Sub-Tree Replacement Rule ($k = 2$)',
              methodUsed: 'Laplace Error Estimation',
              unitRef: 'unit-10',
              formula:
                'E_{\\text{leaf}}(\\text{Node}) = \\frac{N - n + k - 1}{N + k} = \\frac{N - n + 1}{N + 2}, \\qquad E_{\\text{sub-tree}}(u) = \\sum_{j \\in \\text{children}(u)} \\frac{N_j}{N_u} E(j)',
              explanation:
                'Work **bottom-up** (deepest internal node first). For each internal node $u$, compare its collapsed single-leaf Laplace error $E_{\\text{leaf}}(u)$ against its frequency-weighted sub-tree error $E_{\\text{sub-tree}}(u)$ (empty branches have $N_j = 0$, contributing weight $0/N_u = 0$):\n- **Prune** $u$ (replace with majority-class leaf) iff $E_{\\text{leaf}}(u) \\le E_{\\text{sub-tree}}(u)$.\n- **Keep** $u$ otherwise, and propagate $E_{\\text{sub-tree}}(u)$ upward to $u$\'s parent.',
            },
            {
              title: 'Step 1 — Evaluate Deepest Sub-Tree `[Time]` under `Sand, Grand Slam` ($N = 3$)',
              methodUsed: 'Bottom-Up Pruning Step 1',
              unitRef: 'unit-10',
              explanation:
                'Evaluate the leaves of `[Time]` (`2F, 1N`):',
              calculation:
                '- Leaf `Morning` `(0F, 1N)` ($N=1, n=1$): $E = \\dfrac{1 - 1 + 1}{1 + 2} = \\dfrac{1}{3} \\approx 0.3333$.\n' +
                '- Leaf `Afternoon` `(2F, 0N)` ($N=2, n=2$): $E = \\dfrac{2 - 2 + 1}{2 + 2} = \\dfrac{1}{4} = 0.2500$.\n' +
                '- Leaf `Evening` `(0F, 0N)`: weight $0/3 = 0$.\n' +
                '- **Backed-up sub-tree error**:\n' +
                '  $$E_{\\text{sub-tree}}(\\text{Time}) = \\frac{1}{3}\\left(\\frac{1}{3}\\right) + \\frac{2}{3}\\left(\\frac{1}{4}\\right) = \\frac{1}{9} + \\frac{1}{6} = \\frac{5}{18} \\approx 0.2778$$\n' +
                '- **Collapsed leaf `F (2F, 1N)`** ($N=3, n=2$):\n' +
                '  $$E_{\\text{leaf}}(\\text{Time}) = \\frac{3 - 2 + 1}{3 + 2} = \\frac{2}{5} = 0.4000$$\n' +
                '- Compare: $E_{\\text{leaf}} = 0.4000 > E_{\\text{sub-tree}} = 0.2778 \\implies$ **DO NOT PRUNE** `[Time]`!',
              result: 'KEEP `[Time]` ($0.4000 > 0.2778$); propagate $E = 5/18 \\approx 0.2778$ upward.',
            },
            {
              title: 'Step 2 — Evaluate Sub-Tree `[Kind]` under `Surface = Sand` ($N = 5$)',
              methodUsed: 'Bottom-Up Pruning Step 2',
              unitRef: 'unit-10',
              explanation:
                'Now move up to `[Kind]` (`2F, 3N`), using $E(\\text{Grand Slam}) = 5/18$ from Step 1:',
              calculation:
                '- Leaf `Friendly` `(0F, 0N)`: weight $0/5 = 0$.\n' +
                '- Leaf `Master` `(0F, 2N)` ($N=2, n=2$): $E = \\dfrac{2 - 2 + 1}{2 + 2} = \\dfrac{1}{4} = 0.2500$.\n' +
                '- Sub-tree `Grand Slam` ($N=3$): $E = \\dfrac{5}{18} \\approx 0.2778$.\n' +
                '- **Backed-up sub-tree error**:\n' +
                '  $$E_{\\text{sub-tree}}(\\text{Kind}) = \\frac{2}{5}\\left(\\frac{1}{4}\\right) + \\frac{3}{5}\\left(\\frac{5}{18}\\right) = \\frac{1}{10} + \\frac{1}{6} = \\frac{4}{15} \\approx 0.2667$$\n' +
                '- **Collapsed leaf `N (2F, 3N)`** ($N=5, n=3$):\n' +
                '  $$E_{\\text{leaf}}(\\text{Kind}) = \\frac{5 - 3 + 1}{5 + 2} = \\frac{3}{7} \\approx 0.4286$$\n' +
                '- Compare: $E_{\\text{leaf}} = 0.4286 > E_{\\text{sub-tree}} = 0.2667 \\implies$ **DO NOT PRUNE** `[Kind]`!',
              result: 'KEEP `[Kind]` ($0.4286 > 0.2667$); propagate $E = 4/15 \\approx 0.2667$ upward.',
            },
            {
              title: 'Step 3 — Evaluate Root `[Surface]` ($N = 16$) & Summary Table',
              methodUsed: 'Bottom-Up Pruning Step 3',
              unitRef: 'unit-10',
              explanation:
                'Finally evaluate the root node `[Surface]` (`11F, 5N`), using $E(\\text{Sand}) = 4/15$ from Step 2:',
              calculation:
                '- Leaf `Grass` `(4F, 0N)`: $E = \\dfrac{1}{6} \\approx 0.1667$.\n' +
                '- Leaf `Hard` `(5F, 0N)`: $E = \\dfrac{1}{7} \\approx 0.1429$.\n' +
                '- Sub-tree `Sand` ($N=5$): $E = \\dfrac{4}{15} \\approx 0.2667$.\n' +
                '- Leaf `Mixed` `(0F, 2N)`: $E = \\dfrac{1}{4} = 0.2500$.\n' +
                '- **Backed-up sub-tree error**:\n' +
                '  $$E_{\\text{sub-tree}}(\\text{Root}) = \\frac{4}{16}\\cdot\\frac{1}{6} + \\frac{5}{16}\\cdot\\frac{1}{7} + \\frac{5}{16}\\cdot\\frac{4}{15} + \\frac{2}{16}\\cdot\\frac{1}{4} = \\frac{1}{24} + \\frac{5}{112} + \\frac{1}{12} + \\frac{1}{32} = \\frac{45}{224} \\approx 0.2009$$\n' +
                '- **Collapsed leaf `F (11F, 5N)`** ($N=16, n=11$):\n' +
                '  $$E_{\\text{leaf}}(\\text{Root}) = \\frac{16 - 11 + 1}{16 + 2} = \\frac{6}{18} = \\frac{1}{3} \\approx 0.3333$$\n' +
                '- Compare: $E_{\\text{leaf}} = 0.3333 > E_{\\text{sub-tree}} = 0.2009 \\implies$ **DO NOT PRUNE** `[Surface]`!',
              table: {
                caption: 'Bottom-Up Laplace Pruning Summary (k = 2)',
                headers: ['Internal Node', '$N$ `(F, N)`', '$E_{\\text{sub-tree}}$', '$E_{\\text{leaf}}$', 'Decision ($E_{\\text{leaf}} \\le E_{\\text{sub-tree}}$?)'],
                rows: [
                  ['`Sand -> Grand Slam -> [Time]`', '$3$ `(2F, 1N)`', '$5/18 \\approx 0.2778$', '$2/5 = 0.4000$', '**KEEP** ($0.4000 > 0.2778$)'],
                  ['`Sand -> [Kind]`', '$5$ `(2F, 3N)`', '$4/15 \\approx 0.2667$', '$3/7 \\approx 0.4286$', '**KEEP** ($0.4286 > 0.2667$)'],
                  ['`Root [Surface]`', '$16$ `(11F, 5N)`', '$45/224 \\approx 0.2009$', '$1/3 \\approx 0.3333$', '**KEEP** ($0.3333 > 0.2009$)'],
                ],
                highlightLastRow: true,
              },
              result: 'No node satisfies $E_{\\text{leaf}} \\le E_{\\text{sub-tree}}$ — the pruned tree is identical to the original tree.',
            },
          ],
          finalAnswer:
            '**No sub-tree is pruned** under bottom-up Laplace error estimation ($k = 2$): at every internal node, collapsing strictly increases estimated error (`[Time]`: $0.4000 > 0.2778$; `[Kind]`: $0.4286 > 0.2667$; `[Surface]`: $0.3333 > 0.2009$). The final tree remains unchanged with overall Laplace error $45/224 \\approx 20.09\\%$.',
        },
      ],
    },
  ],
};

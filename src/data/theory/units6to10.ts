import { TheoryUnit } from '../../types';

export const THEORY_UNITS_6_TO_10: TheoryUnit[] = [
  // =========================================================================
  // UNIT 6: COMBINATORIAL OPTIMIZATION PROBLEMS
  // =========================================================================
  {
    id: 'unit-6',
    number: 6,
    title: 'Combinatorial Optimization Problems',
    shortTitle: 'Unit 6 · Optimization',
    sourceFile: 'Lesson06-CO-Problems-EN-2627.pdf',
    summary:
      'Transition from systematic path-finding search to combinatorial and numerical optimization: formal $(C, f)$ problem modelling, representation design and search-space reduction (N-Queens), canonical NP-hard problems (SAT/MaxSAT, Graph Colouring, TSP, Load Balancing), computational complexity classes, and metaheuristic families.',
    keyConventions: [
      '**COP Notation**: The course formulates an optimization problem with configuration space $C$, candidate configurations $c_i \\in C$, and evaluation (objective) function $f : C \\rightarrow \\mathbb{R}$, seeking $c^* = \\arg\\max_{c_i \\in C} f(c_i)$ or $c^* = \\arg\\min_{c_i \\in C} f(c_i)$ (not the textbook triple $(S, f, \\Omega)$).',
      '**State-only solution**: Unlike systematic search ($A^*$), only the final configuration $c^*$ matters — the path of moves used to reach $c^*$ is irrelevant, and the optimal value $f(c^*)$ is generally unknown in advance.',
      '**Three mandatory formulation elements**: Every optimization problem requires defining (1) **Representation** (variables & domains), (2) **Evaluation function** $f(c)$, and (3) **Optimization criterion** (maximize or minimize).',
      '**Closed operators**: Encoding constraints directly into the representation (e.g. permutations for N-Queens or TSP) drastically shrinks $|C|$, but all search operators must remain **closed** (map valid encodings to valid encodings); otherwise invalid solutions require repair or penalisation.',
      '**Gradual vs. flat evaluation**: Prefer gradual objective functions (like MaxSAT counting $0 \\dots m$ satisfied clauses) over flat binary evaluations (like SAT returning only $0$ or $1$) so search algorithms receive guidance.',
      '**TSP tour redundancy**: An $N$-city permutation encoding has $N!$ states, whereas there are only $\\frac{(N-1)!}{2}$ distinct **symmetric** tours and $(N-1)!$ distinct **asymmetric** tours.',
    ],
    sections: [
      {
        id: 'u6-search-vs-opt',
        title: 'Optimization vs. Systematic Path-Finding Search',
        content:
          'In systematic search (Units 1–4, e.g., $A^*$), the solver explores a state space until it reaches a recognizable goal state and returns the **path** (sequence of actions), storing promising paths in memory. In **Combinatorial Optimization (CO)**, the solution is simply the **configuration (state) itself**; how we arrived at it does not matter.\n\n**Why $A^*$ is unsuitable for optimization:**\n- **Combinatorial explosion**: A problem with $100$ parameters discretized into $20$ values each has $20^{100}$ leaf configurations. Even with an effective branching factor $b^* = 2$, the tree has $2^{100} \\approx 1.27 \\times 10^{30}$ nodes. Continuous variables yield an infinite branching factor.\n- **Conceptual mismatch**: $A^*$ relies on a heuristic $h(n)$ estimating remaining path cost to a known goal. In optimization, the optimal configuration is unknown beforehand and $f(c)$ scores a complete configuration rather than remaining path cost.\n\n**Course motivating real-world problems:**\n- **F1 car parameter optimization**: Expensive evaluations (even in simulation) and noisy objective values requiring aggregated measures (max, min, etc.).\n- **BioBots (PNAS 2020)**: Designing an $8 \\times 8 \\times 7 = 448$-cube biological structure evaluated in a physical simulator before costly in vivo construction.\n- **NAO bipedal robot (NaoTH)**: Tuning $6$ continuous walking parameters (`singleSupportTime`, `stepHeight`, `maximumLength`, `bodyOffset`, `bodyPitchOffset`, `CoMHeight`) where each physical trial takes seconds.',
        table: {
          caption: 'Systematic Path-Finding Search vs. Combinatorial Optimization',
          headers: ['Aspect', 'Systematic Search (e.g., $A^*$)', 'Combinatorial Optimization'],
          rows: [
            ['What is a solution?', 'A **path** (sequence of actions) from start to goal', 'A single **configuration** $c \\in C$'],
            ['Goal recognition', 'Explicit goal test (`GoalTest(s)`)', 'Optimal $f(c^*)$ usually unknown in advance'],
            ['Role of evaluation', '$f(n) = g(n) + h(n)$ estimates total path cost', '$f(c)$ measures quality (score/fitness) of a complete state'],
            ['Memory usage', 'High (stores frontier / search tree paths)', 'Low (only current state, best state, or a fixed population)'],
            ['Typical guarantee', 'Optimal path (if heuristic is admissible/consistent)', 'Good high-quality solution quickly; rarely proved optimal'],
          ],
        },
        examTips: [
          'If asked why $A^*$ fails on an optimization problem, state BOTH reasons: (1) exponential/infinite search-space size and (2) conceptual mismatch (no path cost, unknown goal, $f(c)$ scores complete states rather than remaining distance).',
        ],
      },
      {
        id: 'u6-formalization',
        title: 'Formalization of Optimization Problems',
        content:
          'Informally, an optimization problem consists of finding a **configuration** (a sequence of values assigned to a set of variables) that optimizes a specific criterion.\n\n**Two main classes of optimization problems:**\n- **Combinatorial optimization**: Each variable takes values from a **finite** set (resource assignment, routing, scheduling, colouring, SAT).\n- **Numerical optimization**: Variables take numerical values from an **infinite** (continuous) set (simulation parameters, robotics control).\n\n**Three essential elements to formulate any optimization problem:**\n1. **Representation**: Number of variables and allowed domain/range per variable (binary, discrete, integer, real/numerical, mixed, or permutation; fixed or variable length).\n2. **Evaluation function**: Function $f : C \\rightarrow \\mathbb{R}$ assigning a numerical quality (**score** or **fitness**) to each candidate configuration $c_i \\in C$.\n3. **Optimization criterion**: Maximize or minimize $f(c)$. In some problems, optimality can be certified when a known bound is reached (e.g., $f(c^*) = 0$ conflicts or $f(c^*) = m$ satisfied clauses).\n\n**Handling constraints across Units 6–8:**\n- **Built-in representation**: Restrict $C$ so infeasible states cannot exist (e.g., permutations for N-Queens/TSP, unconstrained binary vectors for 2-processor balancing).\n- **Closed operators**: Design neighbourhood moves, crossovers, and mutations that preserve validity.\n- **Repair or penalisation**: When constraints remain outside $C$ or operators are non-closed, repair invalid offspring or penalize their objective value.',
        formulas: [
          {
            name: 'Maximization Problem',
            latex: 'c^* = \\arg\\max_{c_i \\in C} f(c_i)',
            meaning: 'Find a configuration $c^* \\in C$ that achieves the highest possible value of $f : C \\rightarrow \\mathbb{R}$.',
          },
          {
            name: 'Minimization Problem',
            latex: 'c^* = \\arg\\min_{c_i \\in C} f(c_i)',
            meaning: 'Find a configuration $c^* \\in C$ that achieves the lowest possible value of $f : C \\rightarrow \\mathbb{R}$.',
          },
        ],
        examTips: [
          'Whenever an exam asks you to "formulate an optimization problem", always structure your answer explicitly into the 3 course items: (1) Representation & search-space size $|C|$, (2) Objective function $f(c)$, and (3) Criterion (Max/Min) + known optimum bound if any.',
        ],
      },
      {
        id: 'u6-representations',
        title: 'Representations & Search-Space Reduction (N-Queens)',
        content:
          'Choosing the right representation can shrink the search space by orders of magnitude without altering the underlying set of valid solutions. The course illustrates this with the **N-Queens problem**: place $N$ queens on an $N \\times N$ chessboard so no two queens share the same row, column, or diagonal. For $N = 8$, all three representations below contain the exact same **92 valid solutions**, yet moving from Representation A to Representation C reduces $|C|$ by **more than $100{,}000\\times$**.\n\n**Key trade-off**: Tighter representations eliminate infeasible configurations automatically, **but** every search operator applied later (neighbourhood move, crossover, mutation) must **preserve the representation** (be a closed operator — e.g., an operator on permutations must never introduce duplicates or drop values).',
        table: {
          caption: 'N-Queens Search-Space Reduction Across Representations',
          headers: ['Representation', 'Encoding', 'Built-In Constraints', 'Conflicts Still Checked', 'Size ($N=8$)', 'Size ($N=4$)'],
          rows: [
            [
              '**A. Binary vector**',
              '$c = (c_{1,1}, \\dots, c_{N,N}) \\in \\{0,1\\}^{N^2}$, $\\sum c_{i,j} = N$',
              'Exactly $N$ queens on board',
              'Rows, columns, diagonals',
              '$\\binom{64}{8} = 4{,}426{,}165{,}368$',
              '$\\binom{16}{4} = 1{,}820$',
            ],
            [
              '**B. Integer vector**',
              '$c = (r_1, \\dots, r_N)$, $r_i \\in \\{1, \\dots, N\\}$ (row in col $i$)',
              '1 queen per column',
              'Rows (repeats allowed), diagonals',
              '$8^8 = 16{,}777{,}216$',
              '$4^4 = 256$',
            ],
            [
              '**C. Permutation**',
              'Permutation of $(1, \\dots, N)$ ($c_i \\neq c_j$ for $i \\neq j$)',
              '1 queen per column AND 1 per row',
              '**Only diagonals**',
              '$8! = 40{,}320$',
              '$4! = 24$',
            ],
          ],
          highlightLastRow: true,
        },
        examTips: [
          'In permutation-encoded N-Queens, two queens at columns $i$ and $j$ attack each other diagonally iff $|c_i - c_j| = |i - j|$. You never need to check row or column collisions!',
          'Know how to compute $|C|$ for every encoding: binary length $n \\rightarrow 2^n$; $k$ variables with $r$ values $\\rightarrow r^k$; permutation of $N$ items $\\rightarrow N!$; choosing $k$ ones in $m$ positions $\\rightarrow \\binom{m}{k}$.',
        ],
      },
      {
        id: 'u6-classic-problems',
        title: 'Canonical Optimization Problems in Unit 6',
        content:
          'The slides formulate five benchmark problems to demonstrate how representation, evaluation, redundancy, and symmetry work in practice:\n\n1. **SAT & $k$-SAT / 3-SAT**: Given a Boolean formula $F(x_1, \\dots, x_n)$ in CNF (at most $k$ literals per clause), find a truth assignment $c \\in \\{0,1\\}^n$ ($|C| = 2^n$) making $F = 1$. Any Boolean formula converts in polynomial time to an equisatisfiable 3-CNF (**3-SAT is NP-complete**). Binary evaluation $f_{\\text{SAT}}(c) \\in \\{0, 1\\}$ produces a **flat landscape** where satisfying 49/50 clauses scores the same ($0$) as satisfying $0$ clauses.\n2. **MaxSAT**: Same binary encoding $c \\in \\{0,1\\}^n$, but **gradual** evaluation counting satisfied clauses ($0 \\dots m$). Reaching $f(c^*) = m$ proves satisfiability; otherwise $f(c^*) < m$ gives the maximum simultaneously satisfiable clauses.\n3. **Graph Colouring (Fixed-$r$ formulation)**: Given $k$ vertices and $r$ colours, encode $c = (c_0, \\dots, c_{k-1}) \\in \\{0, \\dots, r-1\\}^k$ ($|C| = r^k$) and minimize conflicting edges. If $f(c^*) = 0$, a valid $r$-colouring exists; repeat with smaller $r$ to find the chromatic number.\n4. **Traveling Salesman Problem (TSP)**: $N$ cities with distance matrix $D = [d(i,j)]$. Encode as permutation $P = (c_0, \\dots, c_{N-1})$ ($|C| = N!$) and minimize cyclic tour length $d_P$. Because each tour has $N$ cyclic shifts (and $2$ directions if symmetric), distinct tours are $\\frac{(N-1)!}{2}$ (symmetric) or $(N-1)!$ (asymmetric). For $N = 100$, $99!/2 \\approx 4.67 \\times 10^{155}$ tours (at $10^6$ evals/s, exhaustive search needs $\\approx 3 \\times 10^{144}$ years).\n5. **2-Processor Job Balancing (Proposed Exercise)**: Assign $5$ jobs with times $(8, 7, 6, 5, 4)$ to identical processors $P_0, P_1$ via binary vector $c \\in \\{0,1\\}^5$ ($|C| = 32$). Workloads are $L_0(c) = \\sum t_i(1-c_i)$ and $L_1(c) = \\sum t_i c_i$. Minimize $|L_0 - L_1|$ (balance) or $\\max(L_0, L_1)$ (makespan; optimum $15$ via $\\{8,7\\}$ vs $\\{6,5,4\\}$). Because $c$ and its bitwise complement $\\bar{c}$ represent the exact same partition, **fixing one job** (e.g. $c_0 = 0$) removes symmetry and halves $|C|$ to $2^4 = 16$.',
        formulas: [
          {
            name: 'MaxSAT Gradual Objective (Maximize)',
            latex: 'f_{\\text{MaxSAT}}(c) = \\sum_{i=1}^{m} \\text{TruthValue}(\\text{clause}_i) \\in \\{0, 1, \\dots, m\\}',
            meaning: 'Counts how many of the $m$ CNF clauses evaluate to true under assignment $c \\in \\{0,1\\}^n$. Optimum $f(c^*) = m$ certifies satisfiability.',
          },
          {
            name: 'Fixed-r Graph Colouring Objective (Minimize)',
            latex: 'f(c) = \\sum_{(i,j) \\in E} \\mathbb{I}[c_i = c_j]',
            meaning: 'Counts edges whose endpoints share the same colour ($|C| = r^k$). Valid $r$-colouring achieved iff $f(c^*) = 0$.',
          },
          {
            name: 'TSP Cyclic Tour Length (Minimize)',
            latex: 'd_P = \\sum_{i=0}^{N-1} d\\bigl(c_i,\\, c_{(i+1) \\bmod N}\\bigr)',
            meaning: 'Total closed-loop tour distance for permutation $P = (c_0, \\dots, c_{N-1})$. Includes the return edge $d(c_{N-1}, c_0)$.',
          },
          {
            name: 'Distinct TSP Tours vs. Permutations',
            latex: '\\text{Symmetric: } \\frac{N!}{2N} = \\frac{(N-1)!}{2} \\qquad \\text{Asymmetric: } \\frac{N!}{N} = (N-1)!',
            meaning: 'Removes $N$ cyclic starting-city symmetries (and factor $2$ for reversal in symmetric TSP).',
          },
        ],
        table: {
          caption: 'Scale of TSP Permutations vs. Distinct Symmetric Tours',
          headers: ['Cities $N$', 'Permutations ($N!$)', 'Distinct Symmetric Tours ($(N-1)!/2$)'],
          rows: [
            ['$5$', '$120$', '$12$'],
            ['$10$', '$3{,}628{,}800$', '$181{,}440$'],
            ['$20$', '$\\approx 2.43 \\times 10^{18}$', '$\\approx 6.08 \\times 10^{16}$'],
            ['$100$', '$\\approx 9.33 \\times 10^{157}$', '$\\approx 4.67 \\times 10^{155}$'],
          ],
        },
        examTips: [
          'Always remember the closing return edge $d(c_{N-1}, c_0)$ when computing a TSP tour cost!',
          'When asked how to reduce symmetry in identical-machine partitioning (like 2-processor load balancing), fix one job to processor 0 ($c_0 = 0$) to halve the search space from $2^n$ to $2^{n-1}$.',
        ],
      },
      {
        id: 'u6-complexity-metaheuristics',
        title: 'Complexity Classes & Metaheuristics',
        content:
          '**Computational Complexity Classes:**\n- **P**: Decision problems solvable in polynomial time.\n- **NP**: Decision problems whose proposed solution can be **verified** in polynomial time ($P \\subseteq NP$; whether $P = NP$ remains open).\n- **NP-complete**: Hardest decision problems in NP (e.g., 3-SAT, and the **TSP decision version**: "does a tour of length $\\le B$ exist?").\n- **NP-hard**: At least as hard as NP-complete problems; need not be decision problems or belong to NP (e.g., **TSP optimization version**: "find the shortest tour").\n\n**Heuristics vs. Metaheuristics:**\n- A **heuristic** is tailored to one specific problem using domain knowledge to find good solutions fast (no optimality guarantee).\n- A **metaheuristic** is a general search framework adapted to any problem by plugging in (1) representation, (2) evaluation function, and (3) operators. It balances **exploration (diversification)** — visiting new/distant regions to avoid premature convergence — and **exploitation (intensification)** — refining promising regions.\n- **Two fundamental resources**: (1) random generation of solutions, and (2) information from problem features (e.g., TSP distances) plus the structure and objective values of previously evaluated solutions.\n\n**When to use / not use metaheuristics:**\n- **Use** when $|C|$ is too large for exhaustive search, exact methods are too slow/memory-heavy, $f$ is black-box/expensive, or a fast good solution beats proved optimality.\n- **Do NOT use** on small instances or when guaranteed global optimality is mandatory.\n- **Advantages**: General-purpose, strong practical performance, easy to implement and parallelize. **Disadvantages**: No optimality guarantee (often not even an approximation guarantee), stochasticity, scarce theoretical foundations.',
        table: {
          caption: 'The Three Families of Metaheuristics (Unit 6)',
          headers: ['Family', 'Core Mechanism', 'Course Examples'],
          rows: [
            ['**Trajectory-based**', 'Evolves a **single solution** step by step through local moves', 'Hill Climbing, RLS, ILS, VNS, Simulated Annealing (Unit 7)'],
            ['**Constructive**', 'Builds a solution incrementally using randomness and heuristic info', 'Greedy randomized construction; hybrid: Ant Colony Optimization (ACO)'],
            ['**Population-based**', 'Evolves a **set of solutions** exchanging information across the set', 'Genetic Algorithms (Unit 8); hybrid: ACO (constructive + population)'],
          ],
        },
        examTips: [
          'Distinguish carefully: **TSP decision** ("is there a tour $\\le B$?") is **NP-complete**; **TSP optimization** ("find the shortest tour") is **NP-hard**.',
          'Know the synonyms used interchangeably in exams: **Exploration = Diversification**, **Exploitation = Intensification**.',
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 7: LOCAL SEARCH
  // =========================================================================
  {
    id: 'unit-7',
    number: 7,
    title: 'Local Search: Hill Climbing and Variants',
    shortTitle: 'Unit 7 · Local Search',
    sourceFile: 'Lesson07-LocalSearch-EN-2627.pdf',
    summary:
      'Trajectory-based local search methods: neighbourhood structures $N(x)$ and closed operators, local vs. global optima, steepest-ascent Hill Climbing and landscape traps (local optima, plateaus, ridges), non-deterministic HC variants (including course-specific $q$-parameter Stochastic HC), four strategies to escape local optima (RLS, ILS, VNS, Simulated Annealing), and continuous-space extensions.',
    keyConventions: [
      '**Basic Hill Climbing = Steepest Ascent (Best-Improvement)**: Evaluates the **entire** neighbourhood $N(x)$ every iteration and moves only to the strictly best improving neighbour (`score > currentScore`).',
      '**Course-specific Stochastic Hill Climbing ($q$-parameter)**: With probability $q \\in [0, 1]$ (`Random(0,1) <= q`) select `Best(neighbours)`; with probability $1 - q$ select `RandomChoice(neighbours)` (which **may worsen** the solution, so `bestSolution` must be tracked!). Picking uniformly among improving neighbours only ($M(x)$) is called **Random improving neighbour**.',
      '**Simulated Annealing (Minimization)**: Always samples a **single random neighbour** $x\' \\in N(x)$ (not the best), defines $\\Delta = f(x\') - f(x)$, and accepts with probability $1$ if $\\Delta \\le 0$ and $\\exp(-\\Delta / T)$ if $\\Delta > 0$. Keeps $T$ constant for $L$ candidate moves before updating $T \\leftarrow \\alpha T$.',
      '**Neighbourhood dependence**: Whether $x$ is a local optimum depends strictly on the chosen operator $N$; a local optimum under $N_1$ may NOT be a local optimum under a larger/different $N_2$.',
      '**Mandatory `bestSolution` tracking**: Any method that accepts worsening moves, perturbs, or restarts (Stochastic HC, RLS, ILS, VNS, SA) must store and return the best configuration visited.',
      '**Course scope**: Local Beam Search, Tabu Search, and GRASP are NOT taught in the 2026/2027 Unit 7 slides.',
    ],
    sections: [
      {
        id: 'u7-neighbourhoods',
        title: 'Neighbourhoods, Operators & Local vs. Global Optima',
        content:
          'Given a representation and a neighbourhood operator, the **neighbourhood** $N(x)$ of configuration $x$ is the set of all configurations obtainable from $x$ by applying the operator **once**.\n\n- **Low memory**: Local search does not store the search path; it keeps only the current configuration $x$ (plus `bestSolution` when worsening moves or restarts occur).\n- **Size trade-off**: $|N(x)|$ governs cost per iteration — it must be small enough to evaluate efficiently, yet connected enough that successive moves can reach the whole space.\n\n**Local optimality depends on $N$**: Every global optimum is a local optimum under any neighbourhood, but a local optimum under $N_1$ need not be one under $N_2$. For example, in 2-processor job balancing with times $(8, 7, 6, 5, 4)$ minimizing makespan $\\max(L_0, L_1)$, configuration $x = (1, 0, 1, 0, 0)$ yields loads $(16, 14) \\implies f(x) = 16$. Under single-job move ($N_1$, bit-flip), every neighbour has makespan $\\ge 18$, so $x$ is a **local optimum** under $N_1$; yet under job-swap ($N_2$), swapping $J_2 (7)$ and $J_3 (6)$ immediately reaches loads $(15, 15) \\implies f = 15$ (global optimum).',
        formulas: [
          {
            name: 'Local Optimum (Maximization)',
            latex: 'f(x) \\ge f(y) \\quad \\forall y \\in N(x)',
            meaning: 'No single neighbour in $N(x)$ has a strictly better objective value than $x$ (reverse to $\\le$ for minimization).',
          },
          {
            name: 'Global Optimum (Maximization)',
            latex: 'f(x^*) \\ge f(y) \\quad \\forall y \\in C',
            meaning: 'No configuration in the entire search space $C$ beats $x^*$ (reverse to $\\le$ for minimization).',
          },
        ],
        table: {
          caption: 'Exact Neighbourhood Operators and Sizes $|N(x)|$ in Unit 7',
          headers: ['Representation', 'Neighbourhood Operator', 'Size $|N(x)|$', 'Notes'],
          rows: [
            ['Binary vector (length $n$)', '**Bit-flip** (flip 1 bit)', '$n$', 'Closed (preserves binary encoding)'],
            ['Integer / numerical vector ($n$)', 'Modify 1 component by $\\pm 1$', '$2n$ (interior)', 'Fewer neighbours at domain boundaries'],
            ['$k$ categorical vars ($r$ values)', 'Change 1 var to any other $r-1$ values', '$k(r - 1)$', 'Used in fixed-$r$ Graph Colouring'],
            ['Permutation ($N$ elements)', '**Swap** (interchange 2 positions)', '$\\binom{N}{2} = \\frac{N(N-1)}{2}$', 'Closed ($N=5 \\implies |N|=10$)'],
            ['TSP permutation ($N$ cities)', '**2-opt** (reverse a tour segment)', '$\\Theta(N^2)$', 'Removes crossing edges; often beats swap'],
          ],
        },
        examTips: [
          'To prove $x$ is a local optimum under $N$ in an exam, list ALL neighbours in $N(x)$, evaluate $f(y)$ for each, and show none improves strictly over $f(x)$.',
          'For TSP, 2-opt reverses a sub-path between two non-adjacent edges, directly untangling crossing tours.',
        ],
      },
      {
        id: 'u7-hill-climbing',
        title: 'Basic Hill Climbing & Landscape Difficulties',
        content:
          'Basic **Hill Climbing** (Steepest Ascent / Best-Improvement) starts at an initial configuration, inspects the entire neighbourhood $N(x)$, moves to the strictly best improving neighbour, and halts when no neighbour improves `currentScore`.\n\n**Strengths & Limitations**: Very fast, tiny memory footprint, often supports **incremental evaluation** (computing $\\Delta f$ in $O(1)$ instead of recomputing $f$ from scratch), **but** strongly depends on the starting configuration and offers no guarantee of reaching the global optimum.\n\n**Three Classic Landscape Difficulties:**\n1. **Local optimum**: Every neighbour is strictly worse (or no better), even though a better configuration exists elsewhere $\\rightarrow$ HC terminates prematurely.\n2. **Plateau**: Flat region where neighbours have the same score as $x$ $\\rightarrow$ no direction of improvement. Allowing equal-score (**sideways**) moves can escape shoulders, **but** risks infinite wandering, so the remedy is to **limit the maximum number of consecutive sideways moves**.\n3. **Ridge**: A sloped crest where improvement requires a **combination of moves** rather than any single move in $N(x)$ $\\rightarrow$ slow zigzag progress or premature stop.\n\n**Common cause**: Plain HC looks only one move ahead and never accepts a worsening move.',
        algorithm: {
          name: 'HillClimbing(initialSolution) — Steepest Ascent (Maximization)',
          steps: [
            '`currentSolution <- initialSolution`; `currentScore <- Evaluate(currentSolution)`; `improves <- True`.',
            'While `improves = True`: set `improves <- False` and generate `neighbours <- GenerateNeighbours(currentSolution)`.',
            'For each `neighbour` in `neighbours`: compute `score <- Evaluate(neighbour)`.',
            'If `score > currentScore` (use `<` for minimization): update `currentSolution <- neighbour`, `currentScore <- score`, `improves <- True`.',
            'When a full pass finds no improving neighbour (`improves = False`), return `currentSolution`.',
          ],
        },
        examTips: [
          'Pay careful attention to strict inequality (`score > currentScore` for max, `<` for min): basic Hill Climbing does **not** make sideways moves unless explicitly modified with a sideways-move cap.',
          'Always verify whether the exam problem is **maximization** or **minimization** before tracing HC!',
        ],
      },
      {
        id: 'u7-nondet-hc',
        title: 'Non-Deterministic Variants of Hill Climbing',
        content:
          'To reduce iteration cost or add exploration without full metaheuristic machinery, Unit 7 introduces three non-deterministic HC variants:\n\n1. **First Improvement**: Generates neighbours one by one (often in random order) and immediately accepts the **first** neighbour with $f(x\') > f(x)$ without evaluating the rest of $N(x)$. Cheaper per iteration, but still stops at a local optimum.\n2. **Random Improving Neighbour**: Builds the set of strictly improving neighbours $M(x) = \\{x\' \\in N(x) : f(x\') > f(x)\\}$ and chooses one element uniformly at random. Still stops at a local optimum.\n3. **Stochastic Hill Climbing (Course-Specific $q$-Parameter Variant)**: Controlled by probability $q \\in [0, 1]$ and budget `MaxIters`. With probability $q$, moves greedily to `Best(neighbours)`; with probability $1 - q$, moves to `RandomChoice(neighbours)`, which **may worsen** the objective! Therefore, it can escape local optima and **must track and return `bestSolution`** rather than the final `currentSolution`.',
        formulas: [
          {
            name: 'Improving Neighbour Set (Random Improving Neighbour)',
            latex: 'M(x) = \\{x\' \\in N(x) : f(x\') > f(x)\\}',
            meaning: 'For maximization (reverse to $<$ for minimization). A neighbour is picked uniformly at random from $M(x)$; stops when $M(x) = \\emptyset$.',
          },
        ],
        algorithm: {
          name: 'StochasticHillClimbing(initialSolution, q, MaxIters)',
          steps: [
            '`currentSolution <- initialSolution`; `bestSolution <- currentSolution`; `bestScore <- Evaluate(bestSolution)`.',
            'For `iter <- 1` to `MaxIters`: generate `neighbours <- GenerateNeighbours(currentSolution)`.',
            'Draw $u = \\text{Random}(0, 1)$. If $u \\le q$, set `currentSolution <- Best(neighbours)`; else set `currentSolution <- RandomChoice(neighbours)`.',
            'Compute `currentScore <- Evaluate(currentSolution)`. If `currentScore > bestScore`, update `bestSolution <- currentSolution` and `bestScore <- currentScore`.',
            'Return `bestSolution`.',
          ],
        },
        table: {
          caption: 'Comparison of Hill Climbing Variants',
          headers: ['Variant', 'Evaluates Full $N(x)$?', 'Can Accept Worsening Move?', 'Escapes Local Optima?', 'Must Track `bestSolution`?'],
          rows: [
            ['**Steepest Ascent (Basic HC)**', 'Yes', 'No', 'No', 'No (monotonic)'],
            ['**First Improvement**', 'No (stops at first better)', 'No', 'No', 'No (monotonic)'],
            ['**Random Improving Neighbour**', 'Yes (builds $M(x)$)', 'No', 'No', 'No (monotonic)'],
            ['**Stochastic HC ($q$-param)**', 'Yes (when $u \\le q$)', '**Yes** (with prob. $1-q$)', '**Yes**', '**Yes**'],
          ],
        },
        examTips: [
          'Do NOT confuse Russell & Norvig\'s "stochastic HC" with the UCLM course definition! In this course, Stochastic HC uses parameter $q$: $u \\le q \\rightarrow$ `Best(neighbours)`, $u > q \\rightarrow$ `RandomChoice(neighbours)` (may worsen!).',
          'Check extreme values of $q$: $q = 1$ always moves to `Best(neighbours)` (can even worsen if at a strict local optimum because `Best(neighbours)` replaces `currentSolution` unconditionally in the loop!); $q = 0$ is a pure random walk over $N(x)$.',
        ],
      },
      {
        id: 'u7-escape-rls-ils-vns',
        title: 'Escaping Local Optima: RLS, ILS, and VNS',
        content:
          'When trapped in a local optimum, three reactive escape strategies modify how Hill Climbing is restarted or how neighbourhoods are explored (all must track `bestSolution`):\n\n1. **Randomized Local Search (RLS / Random-Restart HC)**:\n   - Runs `HillClimbing` from `MaxIters` independent random initial configurations and returns the best local optimum found.\n   - **Main parameter**: number of restarts (`MaxIters`).\n2. **Iterated Local Search (ILS)**:\n   - Starts with `x <- HillClimbing(random)`, then repeatedly applies `xp <- Perturbate(x)` followed by `x\' <- HillClimbing(xp)`, updating `solution` if `f(x\') > f(solution)` and setting `x <- x\'`.\n   - **Hypothesis**: Near a good local optimum, it is more likely to find other (even better) local optima.\n   - **Main parameter**: **perturbation strength** (e.g., 2 or 3 swaps in TSP). **Too small** $\\rightarrow$ HC falls right back into the exact same local optimum; **too large** $\\rightarrow$ loses locality and degenerates into RLS.\n3. **Variable Neighbourhood Search (VNS)**:\n   - Uses an ordered hierarchy of neighbourhoods $N_1, N_2, \\dots, N_{\\text{maxNeighbourhood}}$ from smallest to largest (e.g., modify $1, 2, 3, \\dots$ components, or $1, 2, 3, \\dots$ swaps).\n   - Exploits the fact that a local optimum in $N_k$ may not be a local optimum in $N_{k+1}$.\n   - **Main parameter**: `maxNeighbourhood` (kept small because large neighbourhoods grow combinatorially expensive).',
        algorithm: {
          name: 'VariableNeighbourhoodSearch(initialSolution, maxNeighbourhood)',
          steps: [
            'Set `x <- initialSolution` and `bestSolution <- x`.',
            'While stopping condition is not satisfied: set $k \\leftarrow 1$.',
            'While $k \\le \\text{maxNeighbourhood}$: find `x\' <- BestNeighbour(x, N_k)`.',
            'If $f(x\') > f(x)$: set `x <- x\'`; if $f(x) > f(\\text{bestSolution})$ set `bestSolution <- x`; reset $k \\leftarrow 1$ (return to smallest neighbourhood).',
            'Else (no improvement in $N_k$): increment $k \\leftarrow k + 1$ (enlarge neighbourhood).',
            'Return `bestSolution`.',
          ],
        },
        examTips: [
          'In ILS exam questions, always state both failure modes of perturbation strength: **too small** falls back into the same basin of attraction; **too large** loses structure and behaves like random restarts (RLS).',
          'In VNS, remember the **reset rule**: whenever ANY larger neighbourhood $N_k$ finds an improvement, immediately reset $k \\leftarrow 1$ so cheap local moves are exploited first!',
        ],
      },
      {
        id: 'u7-simulated-annealing',
        title: 'Simulated Annealing (SA)',
        content:
          '**Simulated Annealing** is inspired by metallurgical annealing: slow cooling lets atoms settle into a low-energy crystal lattice (**ground state $\\leftrightarrow$ global optimum**), where physical state $\\leftrightarrow x$, energy $\\leftrightarrow f(x)$ (to **minimize**), and temperature $\\leftrightarrow T$.\n\nUnlike RLS, ILS, and VNS (which only react **after** getting trapped), SA can accept worsening moves **at any point** during search with probability $\\exp(-\\Delta / T)$:\n- **High $T$** (early search): $\\exp(-\\Delta/T) \\approx 1$ $\\rightarrow$ accepts most worsening moves (**exploration**).\n- **Low $T$** (late search): $\\exp(-\\Delta/T) \\approx 0$ $\\rightarrow$ behaves like greedy local search (**exploitation**).\n- **Connection with $\\varepsilon$-greedy**: Cooling lowers exploration over time like decaying $\\varepsilon$, **except** SA\'s acceptance probability also depends on **how much worse** the move is via $\\Delta$.\n\n**Slide Numerical Checks (Minimization):**\n- Fixed $T = 2$: $\\Delta = 1 \\implies e^{-0.5} \\approx 0.61$; $\\Delta = 5 \\implies e^{-2.5} \\approx 0.08$.\n- Fixed $\\Delta = 2$: $T = 10 \\implies e^{-0.2} \\approx 0.82$; $T = 2 \\implies e^{-1} \\approx 0.37$; $T = 0.5 \\implies e^{-4} \\approx 0.018$.\n\n**Parameters**: Choose $T_0$ high enough to accept many worsening moves initially (e.g., $\\approx 80\\%$); keep $T$ constant for $L$ candidate moves before cooling (e.g., $T_0 = 100, \\alpha = 0.9, L = 3 \\implies 100, 100, 100 \\rightarrow 90, 90, 90 \\rightarrow 81, 81, 81 \\dots$); stop when $T < T_{\\min}$ or budget is exhausted.\n\n**Maximization adaptation**: If an exam problem asks for maximization, either negate $f$ (so $\\Delta = f(x) - f(x\') > 0$ for worsening moves and $P = \\exp(-\\Delta/T)$ stays unchanged) or define $\\Delta_{\\max} = f(x\') - f(x)$ and accept with probability $1$ if $\\Delta_{\\max} \\ge 0$ and $\\exp(\\Delta_{\\max}/T)$ if $\\Delta_{\\max} < 0$.',
        formulas: [
          {
            name: 'Metropolis Acceptance Criterion (Minimization — Course Exact)',
            latex: '\\Delta = f(x\') - f(x), \\qquad P(\\text{accept } x\') = \\begin{cases} 1 & \\text{if } \\Delta \\le 0 \\\\ \\exp(-\\Delta / T) & \\text{if } \\Delta > 0 \\end{cases}',
            meaning: 'For a **single random** neighbour $x\' \\in N(x)$. Improving or equal moves ($\\Delta \\le 0$) are always accepted; worsening moves ($\\Delta > 0$) are accepted iff $u < \\exp(-\\Delta / T)$ where $u \\sim U(0,1)$.',
          },
          {
            name: 'Cooling Schedules (Geometric, Hyperbolic, Logarithmic)',
            latex: 'T_{k+1} = \\alpha T_k \\; (\\alpha \\in [0.8, 0.99]) \\qquad T_k = \\frac{T_0}{1 + \\beta k} \\qquad T_k = \\frac{T_0}{\\log(1 + k)}',
            meaning: 'Geometric cooling is most common in practice. Logarithmic cooling has theoretical convergence guarantees under suitable conditions, but is usually too slow in practice.',
          },
        ],
        algorithm: {
          name: 'SimulatedAnnealing(initialSolution, T0, Tmin, alpha, L) — Minimization',
          steps: [
            'Set `x <- initialSolution`, `bestSolution <- x`, `T <- T0`.',
            'While $T \\ge T_{\\min}$ and computational budget is not exhausted:',
            'Repeat $L$ times (constant-temperature epoch): generate **one random** neighbour $x\' \\in N(x)$ and compute $\\Delta \\leftarrow f(x\') - f(x)$.',
            'If $\\Delta \\le 0$ OR $\\text{Random}(0, 1) < \\exp(-\\Delta / T)$: set `x <- x\'`; if $f(x) < f(\\text{bestSolution})$ update `bestSolution <- x`.',
            'After the $L$ moves, cool temperature: $T \\leftarrow \\alpha \\cdot T$.',
            'Return `bestSolution`.',
          ],
        },
        table: {
          caption: 'Comparison of the Four Strategies for Escaping Local Optima (Unit 7)',
          headers: ['Method', 'Escape Mechanism', 'Main Parameter(s)', 'When It Reacts'],
          rows: [
            ['**RLS**', 'Restart HC from a new random configuration', 'Number of restarts (`MaxIters`)', 'After trapped'],
            ['**ILS**', 'Perturb local optimum and run HC again', 'Perturbation strength', 'After trapped'],
            ['**VNS**', 'Enlarge neighbourhood $N_k \\rightarrow N_{k+1}$', '`maxNeighbourhood` level', 'After trapped'],
            ['**Simulated Annealing**', 'Accept worsening moves with decreasing prob. $e^{-\\Delta/T}$', '$T_0, \\alpha, L$ (and $T_{\\min}$)', '**At any point** during search'],
          ],
          highlightLastRow: true,
        },
        examTips: [
          'Double-check the sign in $\\exp(-\\Delta/T)$! For a **worsening** move, the exponent MUST ALWAYS BE **NEGATIVE** (so $0 < P < 1$). If you ever get $P > 1$, your sign on $\\Delta$ is flipped!',
          'Remember: SA generates **one random** neighbour per inner step (not the entire neighbourhood!), and cools **only after $L$ candidate moves**.',
        ],
      },
      {
        id: 'u7-continuous',
        title: 'Local Search in Continuous Spaces',
        content:
          'When optimizing $f(X_1, \\dots, X_n)$ with $X_i \\in \\mathbb{R}$, the neighbourhood is infinite and cannot be enumerated exhaustively. Unit 7 presents two regimes:\n\n1. **Differentiable known $f$ — Gradient Descent (minimization)**:\n   - Moves opposite the gradient $\\nabla f(x)$ with step size (learning rate) $\\eta$.\n   - 1D slide example: $f(x) = x^2$, $f\'(x) = 2x$, $x_0 = 3$, $\\eta = 0.1 \\implies x_1 = 3 - 0.1(6) = 2.4$.\n2. **Non-differentiable / black-box $f$ — Sampling Neighbours**:\n   - **Fixed-precision discretization**: Pick a fixed step $k$ (e.g., $k = 0.1$) and generate $2n$ neighbours by shifting each coordinate $x_i \\pm k$.\n   - **Bounded random-step neighbourhood**: Given variable bounds $[\\min(X_i), \\max(X_i)]$ and a small fraction $k \\in [0, 1]$ (typically $0.01, 0.05, 0.1$), define $\\text{step}(i)$ proportionally to the range of $X_i$, and sample $2n$ clamped neighbours (one positive and one negative random perturbation per variable).',
        formulas: [
          {
            name: 'Gradient Descent Update (Minimization)',
            latex: 'x \\leftarrow x - \\eta \\nabla f(x)',
            meaning: 'Moves downhill along the negative gradient with learning rate $\\eta > 0$ (use $+$ for gradient ascent / maximization).',
          },
          {
            name: 'Bounded Random-Step Neighbourhood ($2n$ Neighbours)',
            latex: '\\text{step}(i) = k \\cdot \\bigl(\\max(X_i) - \\min(X_i)\\bigr), \\qquad x_i^+ = \\min\\bigl(x_i + \\text{rand}(0, \\text{step}(i)),\\; \\max(X_i)\\bigr)',
            meaning: 'Paired with $x_i^- = \\max\\bigl(x_i - \\text{rand}(0, \\text{step}(i)),\\; \\min(X_i)\\bigr)$ for each coordinate $i = 1, \\dots, n$, keeping all neighbours within domain bounds.',
          },
        ],
        examTips: [
          'Always clamp bounded random-step neighbours to $[\\min(X_i), \\max(X_i)]$ so the operator remains closed on the continuous box domain.',
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 8: GENETIC ALGORITHMS
  // =========================================================================
  {
    id: 'unit-8',
    number: 8,
    title: 'Genetic Algorithms',
    shortTitle: 'Unit 8 · Genetic Algorithms',
    sourceFile: 'Lesson08-GeneticAlgorithms-EN-2627.pdf',
    summary:
      'Population-based evolutionary optimization: natural-to-artificial mapping, genotype vs. phenotype, the canonical GA loop and 7 design decisions, selection mechanisms (Fitness-Proportionate, Rank, Tournament) with minimization conversions, binary/real/permutation variation operators (Arithmetical, 2PCX, PMX, Mutation), replacement strategies, stopping criteria, No Free Lunch theorem, and the 5 mandatory experimental rules.',
    keyConventions: [
      '**Rank Selection formula**: Sort best $= 1$ to worst $= N$ ($\\text{pos}(x_i) \\in \\{1, \\dots, N\\}$): $p_{\\text{sel}}(x_i) = \\frac{2(N - \\text{pos}(x_i) + 1)}{N^2 + N}$.',
      '**Simple Arithmetical Crossover**: Applies weighted averaging $c_i^1 = \\alpha p_i^1 + (1-\\alpha) p_i^2$, $c_i^2 = \\alpha p_i^2 + (1-\\alpha) p_i^1$ to positions $1 \\dots k$ (**up to $k$ included**); positions $k+1 \\dots n$ keep parent values. Avoid $\\alpha = 0.5$ (produces identical children).',
      '**Permutation Crossovers**: Only **2PCX** (outside from main parent, center filled in other parent\'s order — preserves relative order) and **PMX** (segment from parent 1, outside resolved via mapping chain — preserves absolute positions) are taught.',
      '**Mutation rate $p_m$**: Applied **per gene** for binary/real encodings (typically $p_m = 1/L \\implies E = 1$ mutated gene and $(1-1/L)^L \\approx e^{-1} \\approx 0.368$ unmutated), vs. **per individual** for permutations (swap/insertion).',
      '**Truncation Replacement**: Selects the best $N$ individuals from $P_t \\cup P\'_t$, breaking **ties in favour of the new generation $P\'_t$**.',
      '**Fair experimental budgets**: Always count and equalize **number of objective function evaluations** (never generations or CPU time).',
      '**Course scope**: SUS, BLX-$\\alpha$, OX, CX, Edge Recombination, Scramble/Inversion mutation, Steady-state GA, and Schema Theorem are NOT taught in the 2026/2027 slides.',
    ],
    sections: [
      {
        id: 'u8-paradigm-loop',
        title: 'Evolutionary Paradigm, Canonical GA & 7 Design Decisions',
        content:
          '**Genetic Algorithms (GAs)** are population-based metaheuristics that evolve a set of candidate solutions (**population**) across generations. Compared to trajectory-based local search, GAs require more evaluations per iteration, are less easily trapped in local optima, yet can still suffer **premature convergence** when population diversity collapses.\n\n- **Genotype vs. Phenotype**: Variation operators (crossover and mutation) act on the encoded chromosome (**genotype**); the objective function evaluates the decoded solution (**phenotype**).\n\n**The Seven Design Decisions of a GA:**\n1. **Representation**: Binary, integer, real, permutation, or mixed (dictates closed operators; non-closed operators require repair or penalisation).\n2. **Evaluation function (fitness)**: Usually the main computational bottleneck; sometimes approximated via a **surrogate function** or human evaluator (**interactive GA**). **Cost is measured in fitness evaluations**, not generations.\n3. **Population**: Size $N$ (typically $50$ to a few hundred; fixed or shrinking from large diversification to small intensification). Small $N \\implies$ premature convergence; large $N \\implies$ more diversity but $N$ evaluations per generation. Initialization is **random** (default) or **informed/heuristic** (saves initial generations, risks local optimum).\n4. **Selection mechanism** (Fitness-proportionate, Rank, or Tournament).\n5. **Variation operators** (Crossover with $p_c$ and Mutation with $p_m$).\n6. **Combination / Replacement mechanism** (Generational, Elitism, or Truncation).\n7. **Stopping criterion**.\n\n**Complete 7-Decision Worked Example (8-Queens GA)**: Permutation of $(0, \\dots, 7)$ ($|C| = 40{,}320$); fitness $=$ diagonal attacking pairs (minimize, optimum $= 0$); $N = 100$ random permutations; tournament selection ($k = 3$); PMX or 2PCX ($p_c = 0.9$); swap mutation (per individual); truncation or generational with elitism; stop at fitness $= 0$ or $20{,}000$ evaluations.',
        algorithm: {
          name: 'Basic Genetic Algorithm Scheme (Course Pseudocode)',
          steps: [
            '`P <- GeneratePopulation()` (initial population $P_0$ of size $N$).',
            '`Evaluate(P)`; set `x_best <- best individual of P`.',
            'While `stopCondition = false`:',
            '  1. `P\' <- SelectPopulation(P)` (selects $N$ parents with replacement based on fitness).',
            '  2. `Crossover(P\')` (recombines pairs in place with probability $p_c$).',
            '  3. `Mutation(P\')` (perturbs genes/individuals in place with probability $p_m$).',
            '  4. `Evaluate(P\')` (computes fitness of all offspring in $P\'_t$).',
            '  5. `P <- Combine(P U P\')` (forms next generation $P_{t+1}$ of size $N$).',
            '  6. If best of `P` is better than `x_best`, update `x_best`.',
            'Return `x_best`.',
          ],
        },
        table: {
          caption: 'Natural Evolution vs. Genetic Algorithm Terminology',
          headers: ['Natural Evolution', 'Genetic Algorithm Equivalent'],
          rows: [
            ['Environment', 'Optimization problem'],
            ['Individual', 'Candidate solution'],
            ['Adaptation', 'Solution quality (**fitness**, maximised by convention)'],
            ['Chromosome / Genotype', 'Representation (encoding from Unit 6)'],
            ['Population', 'Set of $N$ configurations'],
            ['Generation', 'Iteration $t$ of the GA loop'],
          ],
        },
        examTips: [
          'If asked to design a GA for a problem on an exam, walk explicitly through all **7 design decisions** and verify that your crossover and mutation are **closed** on your chosen representation!',
        ],
      },
      {
        id: 'u8-selection',
        title: 'Selection Mechanisms & Minimization Conversions',
        content:
          'Selection chooses $N$ parents **with replacement** (strong individuals can be selected multiple times; weak ones may be omitted). **Selective pressure** controls how strongly fitness drives selection: too high $\\implies$ fast convergence and **premature convergence** (diversity loss); too low $\\implies$ approaches random search (same exploration/exploitation trade-off as $\\varepsilon$ in Unit 5 and $T$ in Unit 7).\n\n**The Three Selection Schemes:**\n1. **Fitness-Proportionate (Roulette-Wheel) Selection**: $p_{\\text{sel}}(x_i) = f(x_i) / \\sum_j f(x_j)$. Requires $f(x) \\ge 0$ and maximization. **Drawbacks**: high selective pressure (a **super-individual** can take over in a few generations) and **scale sensitivity** (adding a large constant to all $f$ flattens probabilities toward uniform random).\n2. **Rank-Based Selection**: Sort population best ($\\text{pos} = 1$) to worst ($\\text{pos} = N$). Flatter distribution prevents super-individual takeover, is scale/shift-invariant, and works directly for minimization (just sort ascending). Example ($N = 10$, $\\sum j = 55$): $\\text{pos} = 1 \\implies \\frac{10}{55} \\approx 0.18$; $\\text{pos} = 3 \\implies \\frac{8}{55} \\approx 0.15$; $\\text{pos} = 10 \\implies \\frac{1}{55} \\approx 0.02$. Drawback: pressure weakens as $N$ grows ($N = 100 \\implies p_{\\text{best}} \\approx 0.02$).\n3. **Tournament Selection (Most used in practice)**: Pick $k$ individuals at random and select the best among them; repeat $N$ times. Parameter $k$ tunes pressure cleanly ($k = 1 \\implies$ random; $k = N \\implies$ always best). Needs only comparisons: cheap, scale-invariant, works directly for minimization, and handles negative/unbounded fitness.\n\n**Minimization-to-Maximization Conversion (needed ONLY for Fitness-Proportionate):**\n- **Inverse**: $f\'(x) = 1 / f(x)$ (or $1 / (1 + f(x))$ if $f = 0$ is possible). Requires $f > 0$; flattens differences among large values while exaggerating small values near $0$.\n- **Max-subtraction**: $f\'(x) = f_{\\max} - f(x)$ where $f_{\\max}$ is the worst fitness in the current population. Gives stronger separation, **but** assigns $f\' = 0$ to the worst individual (zero selection chance) and shifts all probabilities whenever the worst member changes.',
        formulas: [
          {
            name: 'Fitness-Proportionate Selection (Maximization, $f \\ge 0$)',
            latex: 'p_{\\text{sel}}(x_i) = \\frac{f(x_i)}{\\sum_{j=1}^{N} f(x_j)}',
            meaning: 'Selection probability proportional to raw fitness. Cannot be used directly on minimization problems.',
          },
          {
            name: 'Rank-Based Selection (Course Exact Formula)',
            latex: 'p_{\\text{sel}}(x_i) = \\frac{N - \\text{pos}(x_i) + 1}{\\sum_{j=1}^{N} j} = \\frac{2\\bigl(N - \\text{pos}(x_i) + 1\\bigr)}{N^2 + N}',
            meaning: 'Uses 1-based rank $\\text{pos}(x_i) \\in \\{1, \\dots, N\\}$ where $\\text{pos} = 1$ is best and $\\text{pos} = N$ is worst. Works directly for both maximization and minimization.',
          },
          {
            name: 'Minimization-to-Maximization Auxiliary Fitness',
            latex: 'f\'(x) = \\frac{1}{f(x)} \\;\\;\\Bigl(\\text{or } \\frac{1}{1+f(x)}\\Bigr) \\qquad\\text{vs.}\\qquad f\'(x) = f_{\\max} - f(x)',
            meaning: 'Required only when applying fitness-proportionate selection to a minimization problem. Tournament and Rank need NO conversion.',
          },
        ],
        algorithm: {
          name: 'Roulette Wheel Sampling Procedure',
          steps: [
            'Compute selection probabilities $p_1, \\dots, p_N$ with $\\sum_{i=1}^N p_i = 1$ (from fitness-proportionate or rank).',
            'Compute cumulative sums $S_j = \\sum_{i=1}^{j} p_i$ for $j = 1, \\dots, N$ (with $S_N = 1$).',
            'For each of the $N$ parents to select: draw $u \\sim U(0, 1)$.',
            'Return individual $s_j$ where $j$ is the **smallest index** satisfying $u \\le S_j$ ($O(N)$ linear scan, or $O(\\log N)$ with binary search).',
          ],
        },
        table: {
          caption: 'Worked TSP Minimization Selection Example (Tours $A, B, C, D$)',
          headers: ['Tour', 'Length $f(x)$', 'Raw $f$ (WRONG!)', 'Inverse $f\'=1/f$', 'Max-Sub $f\'=f_{\\max}-f$', 'Rank ($N=4$)'],
          rows: [
            ['**A (Best)**', '$175$', '$0.19$', '$0.31$', '$0.48$', '$0.40$ ($4/10$)'],
            ['**B**', '$211$', '$0.23$', '$0.26$', '$0.32$', '$0.30$ ($3/10$)'],
            ['**C**', '$238$', '$0.26$', '$0.23$', '$0.20$', '$0.20$ ($2/10$)'],
            ['**D (Worst)**', '$284$', '$0.31$ (highest!)', '$0.19$', '$0.00$ (excluded)', '$0.10$ ($1/10$)'],
          ],
        },
        examTips: [
          'For Rank selection, always verify $\\sum_{j=1}^N j = \\frac{N(N+1)}{2}$ and check that your computed probabilities sum to $1$!',
          'When tracing Roulette Wheel with given random numbers $u$, clearly write the cumulative intervals $[0, S_1], (S_1, S_2], \\dots$ and pick the **first** $j$ with $u \\le S_j$.',
        ],
      },
      {
        id: 'u8-crossover',
        title: 'Crossover Operators (Binary, Real & Permutations)',
        content:
          '**Fundamental distinction**: **Crossover** ($p_c \\in [0.6, 1.0]$) **recombines** genetic material already present in the population (meaningless without selection); **Mutation** ($p_m$, typically $< 0.1$) **creates** new genetic material. If every individual has `0` at gene $i$, no crossover can ever produce a `1` there — **only mutation** guarantees reachability of the entire search space.\n\n**1. Binary Crossover**: **One-point** (exchange tails after 1 cut), **Two-point** (exchange middle segment between 2 cuts), **Uniform** (decide independently at each position whether to swap).\n\n**2. Real Encoding — Arithmetical Crossover** ($\\alpha \\in [0, 1]$):\n- **Simple arithmetical crossover**: Choose cut $k$; apply weighted averaging to positions **$1 \\dots k$ included**, and copy parent values unchanged for $k+1 \\dots n$. Slide example ($\\alpha = 0.3, k = 3$): $P^1 = (0.1, 0.2, 0.3, 0.4, 0.5)$, $P^2 = (0.3, 0.8, 0.5, 0.2, 1.0) \\implies C^1 = (0.24, 0.62, 0.44, 0.4, 0.5)$, $C^2 = (0.16, 0.38, 0.36, 0.2, 1.0)$.\n- **Whole arithmetical crossover**: Apply the weighted average to **all** positions $1 \\dots n$.\n- **Critical properties**: Children always lie inside the segment joining parents (**reduces diversity**); $\\alpha = 0.5$ is a **bad idea** because it produces two **identical** children on the crossed genes; $\\alpha = 1.0$ simply copies the parents.\n\n**3. Permutation Crossovers** (standard cuts create illegal duplicates/omissions):\n- **2PCX (Two-Point Center Crossover)**: Choose two cuts $l < r$ (or inclusive center $[a, b]$ with $l = a-1, r = b$). Copy the **outside** ($[1..l]$ and $[r+1..n]$) from `parent1` to `child1` (and `parent2` to `child2`), then fill the **center** $[l+1..r]$ with the remaining uncopied values in the **order they appear in the other parent**. Slide example: `P1 = (5,3|1,2,6|4)`, `P2 = (2,1|6,5,3|4)` $\\implies$ `C1 = (5,3,2,1,6,4)`, `C2 = (2,1,5,3,6,4)`. Preserves **relative order** (ideal for **TSP**).\n- **PMX (Partially Mapped Crossover)**: Copy inclusive segment $[a, b]$ from `parent1` into `child1`; resolve conflicts via column-wise mapping chains (`parent1[i] <-> parent2[i]`), then copy still-free positions from `parent2` (equivalently, **Goldberg\'s swaps**: start from a copy of `parent2` and for each $i \\in [a,b]$ swap position $i$ with the value `parent1[i]`). Slide example (`[4,7]`): `P1 = (1,2,3|4,5,6,7|8,9)`, `P2 = (9,3,7|8,2,6,5|1,4)` $\\implies$ `C1 = (9,3,2,4,5,6,7,1,8)`, `C2 = (1,7,3,8,2,6,5,4,9)`. Preserves **absolute positions** (ideal for **N-Queens** and assignment).',
        formulas: [
          {
            name: 'Arithmetical Crossover (Simple: $i = 1\\dots k$; Whole: $i = 1\\dots n$)',
            latex: 'c_i^1 = \\alpha \\cdot p_i^1 + (1 - \\alpha) \\cdot p_i^2, \\qquad c_i^2 = \\alpha \\cdot p_i^2 + (1 - \\alpha) \\cdot p_i^1',
            meaning: 'For Simple Arithmetical Crossover, keep $c_i^1 = p_i^1$ and $c_i^2 = p_i^2$ for $i = k+1, \\dots, n$. Avoid $\\alpha = 0.5$ (gives $c_i^1 = c_i^2$).',
          },
        ],
        algorithm: {
          name: 'PMX (Partially Mapped Crossover) — Exact Course Procedure for Child 1',
          steps: [
            'Choose inclusive segment $[a, b]$ ($a < b$) and copy `parent1[a..b]` directly into `child1[a..b]`.',
            'For each position $i \\in [a, b]$ whose value $x = \\text{parent2}[i]$ has **not** yet been placed in `child1`:',
            '  2.1. Let $v = \\text{parent1}[i]$ and find position $j$ such that $\\text{parent2}[j] = v$.',
            '  2.2. If `child1[j]` is free, write `child1[j] <- x`.',
            '  2.3. Otherwise (occupied inside $[a,b]$), set $v \\leftarrow \\text{parent1}[j]$ and repeat from 2.1 (chain follow!).',
            'Fill every still-free position $k$ outside $[a, b]$ with `child1[k] <- parent2[k]`.',
            'Swap the roles of `parent1` and `parent2` to construct `child2`.',
          ],
        },
        table: {
          caption: '2PCX vs. PMX on `P1=(1,2,3,4,5,6,7,8,9)`, `P2=(9,3,7,8,2,6,5,1,4)`, Segment `[4,7]`',
          headers: ['Operator', 'Child 1', 'Child 2', 'What It Preserves', 'Best Suited For'],
          rows: [
            ['**2PCX**', `(1,2,3, 7,6,5,4, 8,9)`, `(9,3,7, 2,5,6,8, 1,4)`, 'Relative order', 'TSP / sequencing'],
            ['**PMX**', `(9,3,2, 4,5,6,7, 1,8)`, `(1,7,3, 8,2,6,5, 4,9)`, 'Absolute positions', 'N-Queens / assignment'],
          ],
        },
        examTips: [
          'In PMX, NEVER stop after one mapping hop — if the target slot $j$ is already inside $[a, b]$, you MUST follow the chain $v \\leftarrow \\text{parent1}[j]$ until you land on a free slot outside $[a, b]$! Verify at the end that every child is a valid permutation with no duplicates.',
          'In 2PCX, remember the **outside** stays from the main parent and the **center** gets reordered using the other parent (exact opposite of where the segment is copied in PMX).',
        ],
      },
      {
        id: 'u8-mutation-replacement',
        title: 'Mutation, Replacement Strategies & Stopping Criteria',
        content:
          '**Mutation Operators by Encoding:**\n- **Binary**: **Bit-flip** (invert $0 \\leftrightarrow 1$ independently per gene with probability $p_m$).\n- **Real**: Uniform random reset within gene bounds, or (more commonly) add a small **Gaussian perturbation**.\n- **Permutation**: Neighbourhood operators of Unit 7 applied randomly — **Swap** (interchange 2 positions) or **Insertion** (remove 1 element and re-insert at another position).\n\n**Critical Distinction ($p_m$ per gene vs. per individual):**\n- For binary/real vectors of length $L$, $p_m$ is normally **per gene** (common rule: $p_m = 1/L \\implies$ expected $1$ mutation per individual, and $(1 - 1/L)^L \\approx e^{-1} \\approx 0.368$ probability of zero mutations; e.g., $L = 20 \\implies (19/20)^{20} \\approx 0.3585$).\n- For permutations, $p_m$ is normally **per individual** (a swap modifies two positions at once). Never equate $p_m = 0.05$ per gene with $p_m = 0.05$ per individual!\n\n**Three Replacement (Combination) Strategies** (combining $P_t$ and $P\'_t$, each of size $N$):\n1. **Generational**: $P_{t+1} = P\'_t$. Best fitness can drop (best individual may be lost; track `x_best` externally).\n2. **Elitism**: Replace the **worst** individual of $P\'_t$ with the **best** individual of $P_t$. Guarantees best fitness never worsens.\n3. **Truncation**: Pick the best $N$ individuals from $P_t \\cup P\'_t$, **breaking ties in favour of $P\'_t$**. Guarantees monotonicity, **but** imposes very high selective pressure $\\implies$ faster convergence, higher risk of **premature convergence**.\n\n**Stopping Criteria** (always combined and fixed before running experiments):\n- **Convergence-based**: Individual convergence (high fraction of population identical/similar) or **standstill** (no improvement in `x_best` for $G$ generations).\n- **Budget / Efficiency-based**: Max generations, **max fitness evaluations** (fair comparison metric), or max CPU time.\n- **Quality-based**: Good-enough solution when optimum/bound is known (e.g., $f = 0$ in N-Queens).',
        formulas: [
          {
            name: 'Per-Gene Mutation Statistics (Chromosome Length $L$)',
            latex: 'E[\\text{mutated genes}] = L \\cdot p_m, \\qquad P(\\text{0 mutations}) = (1 - p_m)^L \\xrightarrow{p_m = 1/L} e^{-1} \\approx 0.368',
            meaning: 'With $p_m = 1/L$, on average 1 gene mutates per individual, while roughly $36.8\\%$ of individuals pass through unmutated.',
          },
        ],
        table: {
          caption: 'Replacement Slide Example (Maximization): $P_t = \\{x_1(7), x_2(5), x_3(9), x_4(2)\\}$, $P\'_t = \\{x_5(8), x_6(7), x_7(5), x_8(3)\\}$',
          headers: ['Strategy', 'Resulting $P_{t+1}$', 'Best Fitness', 'Key Property'],
          rows: [
            ['**Generational**', '$\\{x_5(8), x_6(7), x_7(5), x_8(3)\\}$', '$8$ (dropped from $9$)', 'Can lose best solution'],
            ['**Elitism**', '$\\{x_5(8), x_6(7), x_7(5), x_3(9)\\}$', '$9$ ($x_8$ replaced by $x_3$)', 'Preserves best; moderate pressure'],
            ['**Truncation**', '$\\{x_3(9), x_5(8), x_6(7), x_1(7)\\}$', '$9$ (ties favour $P\'_t$)', 'Monotonic; very high pressure'],
          ],
        },
        examTips: [
          'In Truncation replacement, if two individuals tie on the cutoff boundary (one from $P_t$ and one from $P\'_t$), ALWAYS pick the individual from the **new generation $P\'_t$**!',
        ],
      },
      {
        id: 'u8-nfl-extensions',
        title: 'GA Dynamics, No Free Lunch Theorem & Extensions',
        content:
          '**Typical GA Dynamics:**\n- Fast initial improvement followed by a long tail of small refinements.\n- With small populations, diversity can vanish early (**premature convergence**): once all parents are identical, crossover only produces copies and only mutation can escape.\n- Under a fixed evaluation budget, **several shorter runs** often outperform a single very long run stuck on a plateau.\n\n**No Free Lunch (NFL) Theorem (Wolpert & Macready, 1997):**\n- **Statement**: "For any algorithm, any elevated performance over one class of problems is offset by performance over another class."\n- **What NFL says**: Averaged over **all possible objective functions**, every search algorithm performs identically (even random search) — there is **no universally best algorithm**.\n- **What NFL does NOT say**: It does **not** claim all algorithms perform equally on **real-world problems**! Real problems are structured, and exploiting problem structure wins.\n- **Goldberg (1989) perspective**: GAs are robust when little domain knowledge is available, whereas specialized heuristics almost always outperform generic GAs on structured problems like TSP.\n- **Methodological takeaway**: Performance cannot be guessed from reputation; it must be **measured empirically** on the problem at hand.\n\n**Three GA Extensions Mentioned in Slides:**\n- **Niching**: Selection schemes that discourage choosing similar individuals to preserve diversity across multiple peaks.\n- **Memetic Algorithms**: Hybridize GAs with local search — apply local search as an operator to improve some or all offspring.\n- **Genetic Programming**: Distinct paradigm where individuals are complex variable-structure expressions such as syntax trees.',
        examTips: [
          'Classic theory question: "Does the No Free Lunch Theorem imply that Random Search is just as good as a GA on TSP?" Answer: **NO!** NFL averages over all possible mathematical functions (mostly unstructured noise). Real-world problems like TSP have strong neighbourhood/building-block structure that GAs and local search exploit.',
        ],
      },
      {
        id: 'u8-methodology',
        title: 'Experimental Methodology for Stochastic Metaheuristics',
        content:
          'Because metaheuristics are stochastic, **a single run proves nothing** — it is just one random sample from a distribution. Comparing algorithms with unequal budgets measures the budgets rather than the algorithms. Unit 8 mandates **five strict experimental rules** and honest visual/tabular reporting:\n\n- **Summary table**: Must show `best`, `mean ± std`, `worst`, `evals`, and `successes / n` (if optimum is known). Never claim superiority when differences in means are small compared to standard deviations!\n- **Convergence curves**: Plot best fitness versus **number of evaluations** (NOT generations), averaged across runs.\n- **Box plots**: Show one box per algorithm to expose dispersion and overlapping distributions honestly.',
        algorithm: {
          name: 'Five Mandatory Experimental Rules (Unit 8)',
          steps: [
            '**Repeat**: Run every algorithm/configuration multiple times (**at least 10** runs; **30** if affordable) and report the distribution, never a single run.',
            '**Fix and record seeds**: Use a different seed per repetition, the **exact same set of seeds** across all compared algorithms, and record them for reproducibility.',
            '**Equal budget (in fitness evaluations)**: Measure computational budget strictly in **number of objective function evaluations** — NOT generations, iterations, or wall-clock CPU time (e.g., GA with $N = 100$ for $200$ generations $= 20{,}000$ evals $\\implies$ RLS must also receive $20{,}000$ evals, documenting how restarts are split).',
            '**Report dispersion, not only the mean**: Report at least `mean ± std` (better: median, min/best, max/worst). A slightly worse mean with low variance may beat an erratic algorithm.',
            '**Change one factor at a time**: Never vary two parameters simultaneously (e.g., $p_m$ and $N$), or their individual effects cannot be isolated.',
          ],
        },
        examTips: [
          'Budget calculation trap: A GA with population $N$ running for $G$ generations uses $N + G \\cdot N$ (or $\\approx G \\cdot N$) fitness evaluations. If asked to compare fairly with RLS or SA, equate **total evaluations**, never iterations or seconds!',
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 9: MACHINE LEARNING (INTRODUCTION)
  // =========================================================================
  {
    id: 'unit-9',
    number: 9,
    title: 'Machine Learning: Learning from Data and Experience',
    shortTitle: 'Unit 9 · Machine Learning',
    sourceFile: 'Lesson09-MachineLearning-EN-2627.pdf',
    summary:
      'Foundations of Machine Learning: conventional rule programming vs. learning from labelled data, Samuel and Mitchell\'s definitions, main paradigms (Supervised, Unsupervised, Reinforcement, Self-Supervised), feature representation, inductive bias, underfitting vs. overfitting and Ockham\'s Razor, stationarity and distribution shift, PAC learning sample complexity, CRISP-DM workflow, and practical limitations of ML.',
    keyConventions: [
      '**PAC Learning bound (Natural Logarithm $\\ln$)**: For a finite hypothesis space $|H|$ and a consistent learner, $N \\ge \\frac{1}{\\epsilon}\\left(\\ln|H| + \\ln\\frac{1}{\\delta}\\right)$ using **base-$e$ natural log** ($\\ln$). Always round **up** to the next integer!',
      '**Model selection rule**: Training error decreases monotonically with model complexity and can **never** be used alone to choose complexity; always evaluate on **unseen / held-out data**.',
      '**Inductive bias is essential**: Infinitely many functions fit any finite training set identically; without restricting $H$ or preferring simpler hypotheses (**Ockham\'s Razor**), generalisation is impossible.',
      '**Stationarity (i.i.d.) assumption**: Generalisation guarantees assume training and future data are drawn independently from the same stable distribution (violated by **distribution shift**, e.g., Google Flu Trends).',
      '**Course scope**: Bias-variance decomposition, No Free Lunch (covered in Unit 8, not Unit 9), k-fold cross-validation, and formal preprocessing algorithms (imputation, standardization) are NOT taught in Units 9–10.',
    ],
    sections: [
      {
        id: 'u9-definitions-paradigms',
        title: 'Conventional Programming vs. ML, Definitions & Paradigms',
        content:
          '**Conventional Programming vs. Machine Learning** (Dermatology example: mole vs. melanoma):\n- **Conventional programming**: Domain experts hard-code explicit rules — e.g., dermatologists\' **ABCDE rule** (**A**symmetry, irregular **B**order, uneven **C**olour, **D**iameter $> 6\\text{ mm}$, **E**volution over time). Works when rules are explicit and static.\n- **Machine Learning**: Supply **labelled examples** $\\rightarrow$ a **learning algorithm** induces a **model** $\\rightarrow$ apply the model to **new, unseen cases**. When conditions change, re-learn from updated data.\n\n**Two Classical Definitions:**\n- **Arthur Samuel (1959)**: "Machine learning gives computers the ability to learn without being explicitly programmed for every case."\n- **Tom Mitchell (1997)**: "A program learns from experience $E$ with respect to a task $T$ and a performance measure $P$ if its performance on $T$, measured by $P$, improves with $E$." (Example: $T =$ classifying email, $P =$ classification accuracy, $E =$ user-labelled emails. The learning algorithm stays the same; the examples determine the learned model.)\n\n**Representing Cases as Features**: Traditional ML operates on extracted **feature vectors**, organized in a **structured tabular dataset** (one row per instance, one column per feature, plus one column for the target class — e.g., spam features from metadata, subject, body, links, attachments). **Key rule of thumb**: The choice of features can influence performance as much as, or more than, the choice of learning algorithm.',
        table: {
          caption: 'The Four Machine Learning Paradigms (Unit 9)',
          headers: ['Paradigm', 'Training Supervision', 'Goal & Examples'],
          rows: [
            ['**Supervised — Classification**', 'Labelled examples $(x_i, y_i)$ with discrete class', 'Predict a discrete category (spam, medical diagnosis, phishing, object recognition)'],
            ['**Supervised — Regression**', 'Labelled examples $(x_i, y_i)$ with numerical value', 'Predict a continuous number (house price, demand, delivery time)'],
            ['**Unsupervised Learning**', 'Unlabelled examples $x_i$ (no target)', 'Discover hidden structure (clustering customers/documents, finding variable dependencies)'],
            ['**Reinforcement Learning**', 'Environment interaction & scalar **rewards**', 'Learn a **policy** maximizing cumulative reward (Unit 5 & Lab 2: games, robotics, logistics)'],
            ['**Self-Supervised Learning**', 'Targets derived automatically from the data itself', 'Overlapping boundary; e.g. next-token prediction powering modern language/foundation models'],
          ],
        },
        examTips: [
          'When asked to formulate a problem using **Tom Mitchell\'s $(T, P, E)$ definition**, explicitly name all three letters: $T$ (Task), $P$ (Performance measure), and $E$ (Experience / dataset).',
        ],
      },
      {
        id: 'u9-inductive-overfitting',
        title: 'Inductive Learning, Bias, Underfitting & Overfitting',
        content:
          '**Inductive Learning**: Given training pairs $(x_1, y_1), \\dots, (x_N, y_N)$ with $y_i \\approx f(x_i)$ (possibly noisy), choose a hypothesis $h \\in H$ (the **hypothesis space**, e.g., lines, polynomials, decision trees, neural nets) that approximates the unknown $f$ and **generalises** accurately to unseen examples.\n\n**Why Inductive Bias Is Mandatory**: Infinitely many distinct functions agree identically on any finite training set while disagreeing on unseen points. Therefore, a learner **must** have a prior preference for some hypotheses over others — either by **restricting $H$** or by **preferring simpler hypotheses**. Without an inductive bias, learning from finite data is impossible.\n\n**Underfitting, Overfitting & Ockham\'s Razor:**\n- **Underfitting**: Hypothesis is too simple to capture the true pattern $\\implies$ high error on **both** training and unseen data.\n- **Overfitting**: Hypothesis memorizes details and noise in the training data $\\implies$ very low (or zero) **training error**, but high error on **unseen data** (poor generalisation).\n- **Model Selection Rule**: Training error decreases monotonically as complexity increases, so training error alone **cannot** select model complexity — complexity must be judged on **held-out / unseen data**.\n- **Ockham\'s Razor**: "Among hypotheses that are compatible with the evidence, prefer the simpler one."',
        table: {
          caption: 'Polynomial Regression Slide Illustration (6 Training Points + 4 Held-Out Test Points)',
          headers: ['Polynomial Degree', 'Training $R^2$', 'Training RMSE', 'Held-Out RMSE', 'Diagnosis'],
          rows: [
            ['$1$', '$0.09$', '$10.80$', '$10.03$', '**Underfitting** (high error on both sets)'],
            ['$2$', '$0.77$', '$5.40$', '**$2.69$**', '**Best generalisation**'],
            ['$3$', '$0.91$', '$3.32$', '$5.53$', 'Starting to overfit'],
            ['$5$', '**$1.00$**', '**$0.00$**', '**$18.95$**', '**Overfitting** (exact training fit, worst unseen error)'],
          ],
        },
        examTips: [
          'Remember the diagnostic signature: **Underfitting** = high train error + high test error; **Overfitting** = low/zero train error + high test error.',
        ],
      },
      {
        id: 'u9-distribution-shift',
        title: 'Stationarity Assumption & Distribution Shift',
        content:
          '**Foundational (i.i.d. / Stationarity) Assumption**: Theoretical and empirical learning guarantees assume that training examples and future test examples are drawn **independently from the same, stable probability distribution**. A learned model remains reliable only while this assumption holds.\n\n**Case Study — Google Flu Trends:**\n- Launched in 2008 to estimate influenza activity from aggregate web search queries.\n- In 2012–2013, it overestimated peak flu activity by **more than a factor of 2**; discontinued in 2015.\n- **Root cause (Distribution Shift)**: User search behaviour evolved over time **and** the search engine itself changed (e.g., adding suggested searches), so incoming queries no longer matched the training distribution.',
        examTips: [
          'If an exam asks why a model with great test-set accuracy later degrades in production, cite **distribution shift** (violation of the stationary i.i.d. assumption) and give **Google Flu Trends** as the canonical course example.',
        ],
      },
      {
        id: 'u9-pac-learning',
        title: 'Computational Learning Theory: PAC Learning',
        content:
          'Under the i.i.d. stationary assumption, **PAC (Probably Approximately Correct)** learning formalizes how many training examples $N$ are sufficient to guarantee low unseen error with high probability:\n\n- A hypothesis $h$ is **approximately correct** if its true error on unseen examples satisfies $\\text{error}(h) \\le \\epsilon$.\n- A learner is **PAC** if, with probability at least $1 - \\delta$ (**confidence**), it returns an approximately correct hypothesis.\n\n**Scaling implications of the bound:**\n- Tighter error tolerance (smaller $\\epsilon$) $\\implies$ larger $N$, scaling linearly as $1/\\epsilon$.\n- Higher confidence $1 - \\delta$ (smaller $\\delta$) $\\implies$ larger $N$, scaling logarithmically as $\\ln(1/\\delta)$.\n- Richer hypothesis space $|H|$ $\\implies$ larger $N$, growing only logarithmically as $\\ln|H|$ — providing a **formal justification of inductive bias** (restricting $|H|$ lowers sample complexity).\n\n**Worked Course Exercise (Slide 20, Ex. 4)**: Given $\\epsilon = 0.10$, $\\delta = 0.05$ ($95\\%$ confidence), and $|H| = 100$:\n$$N \\ge \\frac{1}{0.10}\\left(\\ln 100 + \\ln \\frac{1}{0.05}\\right) = 10(\\ln 100 + \\ln 20) = 10 \\ln(2000) \\approx 10 \\times 7.6009 = 76.01 \\implies N \\ge 77 \\text{ examples.}$$',
        formulas: [
          {
            name: 'PAC Sample Complexity Bound (Finite $|H|$, Consistent Learner)',
            latex: 'N \\ge \\frac{1}{\\epsilon}\\left(\\ln |H| + \\ln \\frac{1}{\\delta}\\right)',
            meaning: '$\\ln$ is the **natural logarithm** (base $e$); $\\epsilon \\in (0,1)$ is the maximum allowed true error; $1-\\delta$ is the confidence level ($\\delta$ is failure probability); $|H|$ is the number of hypotheses in $H$.',
          },
        ],
        algorithm: {
          name: 'Solving a PAC Sample-Complexity Exam Problem',
          steps: [
            'Identify $\\epsilon$ (max allowed error, e.g., $10\\% \\rightarrow 0.10$), $\\delta$ (failure probability $= 1 - \\text{confidence}$, e.g., $95\\%$ confidence $\\rightarrow \\delta = 0.05$), and $|H|$ (size of hypothesis space).',
            'Compute $\\ln|H|$ and $\\ln(1/\\delta)$ using **natural logarithm** $\\ln$ (NOT $\\log_{10}$ or $\\log_2$!).',
            'Multiply their sum by $1/\\epsilon$ (note $\\ln|H| + \\ln(1/\\delta) = \\ln(|H|/\\delta)$).',
            'Always apply the **ceiling** $\\lceil \\cdot \\rceil$ to obtain the minimum integer number of training examples $N$.',
          ],
        },
        examTips: [
          'Two classic calculator mistakes on PAC problems: (1) confusing confidence $1-\\delta = 0.95$ with $\\delta = 0.05$; (2) using $\\log_{10}$ instead of natural log $\\ln$. Always double-check both!',
          'Remember the two assumptions required for this bound: **$H$ is finite** and the learner returns a hypothesis **consistent** with all $N$ training examples.',
        ],
      },
      {
        id: 'u9-practice-limits',
        title: 'ML in Practice: CRISP-DM, AI Evolution & Limitations',
        content:
          '**Data Mining & CRISP-DM (2000)**: **Data Mining** is the full end-to-end process of extracting valid, novel, useful, and understandable patterns from large volumes of data (ML supplies the learning algorithms). CRISP-DM structures this into **6 iterative phases**, where **Data Preparation** is typically the most time-consuming phase and Evaluation often loops back to earlier phases.\n\n**Evolution of AI & ML**: **Artificial Intelligence** (1950s–) $\\supset$ **Machine Learning** (1980s–1990s) $\\supset$ **Deep Learning** (major advances since 2012) $\\supset$ **Foundation Models** (late 2010s–).\n- **Traditional ML**: Hand-designed features (e.g., ABCDE rule, spam features) $\\rightarrow$ Classifier (e.g., decision tree).\n- **Deep Learning**: Deep neural network learns **both** features and classifier directly from raw inputs (e.g., pixels), requiring far more data and compute.\n- **Foundation Models**: Pretrained on huge datasets (often via self-supervised learning) and adapted to many downstream tasks.\n\n**Four Things Machine Learning Does NOT Guarantee:**\n1. **Reliable data**: Biased, incomplete, or incorrect training data yields unreliable models.\n2. **Stable conditions**: Accuracy degrades under population/environment changes (distribution shift).\n3. **Causation**: Predictive **association is not causation**.\n4. **Correct generated content**: Fluent generated text/media can still be false, unsupported, or inappropriate.\n\nEvaluation must reflect real operating conditions and **asymmetric costs of different errors**; **human oversight** remains essential in high-stakes decisions.',
        table: {
          caption: 'The Six Iterative Phases of CRISP-DM (2000)',
          headers: ['Phase', 'Name', 'Primary Activity'],
          rows: [
            ['1', '**Business understanding**', 'Define domain objectives, constraints, and success criteria'],
            ['2', '**Data understanding**', 'Collect, explore, and check quality of available data'],
            ['3', '**Data preparation**', 'Cleaning, feature extraction & selection (**most time-consuming** phase)'],
            ['4', '**Modelling**', 'Select and train ML algorithms (focus of Units 9 & 10)'],
            ['5', '**Evaluation**', 'Assess model against objectives; often iterates back to data/business phases'],
            ['6', '**Deployment**', 'Integrate into production, monitor performance and drift'],
          ],
        },
        examTips: [
          'Know which CRISP-DM phase takes the most time in practice (**Data preparation**) and why CRISP-DM is iterative (Evaluation frequently loops back to Data/Business understanding).',
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 10: SUPERVISED LEARNING — CLASSIFICATION
  // =========================================================================
  {
    id: 'unit-10',
    number: 10,
    title: 'Supervised Learning: Classification & Decision Trees',
    shortTitle: 'Unit 10 · Classification',
    sourceFile: 'Lesson10-SupervisedClassification-EN-2627.pdf',
    summary:
      'Supervised classification models and evaluation: structured dataset notation, baseline rule classifiers (ZeroR and OneR), Confusion Matrix and accuracy/error metrics, Decision Tree structure and rule extraction, greedy top-down `ConstructTree` splitting by Classification Error (the official 2026/2027 course method), bottom-up Sub-Tree Replacement pruning with Laplace Error Estimation, and a compact legacy reference sidebar for pre-2025 exam topics (Entropy/ID3 & Naive Bayes).',
    keyConventions: [
      '**Confusion Matrix orientation**: **Rows = Actual class**, **Columns = Predicted ("Classified as") class**. Primary numerical metrics taught are **Accuracy** $\\text{acc} = \\frac{TP+TN}{N}$ and **Error** $\\epsilon = 1 - \\text{acc} = \\frac{FP+FN}{N}$.',
      '**PRIMARY 2026/2027 Decision Tree Splitting = Classification Error**: At each node, pick $A_{\\text{sel}} = \\arg\\min_{A_k \\in A} \\text{Error}(T, A_k)$ evaluated strictly on the **current node\'s subset $T$**. Discrete attributes are **not reused** along a root-to-leaf path ($A \\setminus \\{A_{\\text{sel}}\\}$).',
      '**PRIMARY 2026/2027 Pruning = Bottom-Up Laplace Sub-Tree Replacement**: $E_{\\text{leaf}}(\\text{Node}) = \\frac{N - n + k - 1}{N + k}$, $E_{\\text{sub-tree}}(u) = \\sum_j \\frac{N_j}{N_u} E(j)$, and **prune iff $E_{\\text{leaf}}(u) \\le E_{\\text{sub-tree}}(u)$** (ties prune for simplicity). Always work bottom-up (deepest sub-trees first) and propagate updated errors upward.',
      '**Leaf pair-notation caveat**: During tree construction (Slides 20, 34), `(a, b)` means `(#correct, #misclassified)`; during pruning (Slides 39–41, 44), `(#y, #n)` means `(#YES, #NO)`. Check the problem context!',
      '**ZeroR & OneR**: Baseline rule classifiers (overall majority class vs. best single-attribute majority rules).',
      '**Legacy pre-2025 exam reference**: Entropy/Information Gain (ID3) and Gini are mentioned only as footnotes in 2026/2027 Lesson 10, and Naive Bayes is not taught in Units 9–10. See Section 10.6 strictly as a reference sidebar if an older pre-2025 exam asks for them.',
    ],
    sections: [
      {
        id: 'u10-baselines',
        title: 'Classification Task & Baseline Classifiers (ZeroR & OneR)',
        content:
          'In supervised classification, each example (instance/register) is a pair $(x, f(x))$ where $x = (x_1, \\dots, x_n)$ is the vector of input attributes and $f(x)$ is the discrete class label. Classification has two goals: **descriptive** (characterizing what distinguishes classes) and **predictive** (predicting the class of unseen examples). Common families named in Unit 10 include decision trees, rules, neural networks, probabilistic graphical models, and SVMs.\n\n**1. ZeroR (Zero-Rule Baseline):**\n- Ignores all input attributes and classifies **every** example as the **majority class** of the training set.\n- Used strictly as a lower-bound **baseline** any real classifier should beat.\n- **Contact Lenses example ($N = 24$)**: `none` $= 15/24$, `soft` $= 5/24$, `hard` $= 4/24$ $\\implies$ model `lens = none`, accuracy $= 15/24 = 62.5\\%$.\n\n**2. OneR (One-Rule Baseline):**\n- Selects **one single input attribute** and generates one rule per value: `IF variable = value => class = majority class for that value`.\n- Picks the attribute maximizing total correctly classified training examples (equivalently minimizing classification error).\n- **Contact Lenses example ($N = 24$)**: `Tears` gives `reduced -> none (12/12)` and `normal -> soft (5/12)` $= 17/24 = 70.83\\%$, beating `Age`, `Myopia`, and `Astigmatism` (each $15/24 = 62.5\\%$).',
        algorithm: {
          name: 'OneR Learning Procedure',
          steps: [
            'For each candidate input attribute $A_k$:',
            '  1. For each possible value $v$ of $A_k$, tally the class counts among training instances with $A_k = v$ and assign the **majority class** for that value.',
            '  2. Sum the counts of correctly classified instances across all values $v$ of $A_k$.',
            'Select the attribute $A_k$ with the highest total number (percentage) of correctly classified examples (lowest error).',
            'Output the set of `IF A_k = v => majority_class(v)` rules.',
          ],
        },
        table: {
          caption: 'OneR Evaluation on the Course Contact Lenses Dataset ($N = 24$)',
          headers: ['Attribute', 'Learned Rules (`value -> majority class (correct/total)`)', 'Total Correct', 'Accuracy'],
          rows: [
            ['`Age`', 'young $\\rightarrow$ none (4/8), pre-presb. $\\rightarrow$ none (5/8), presb. $\\rightarrow$ none (6/8)', '$15 / 24$', '$62.50\\%$'],
            ['`Myopia`', 'myope $\\rightarrow$ none (7/12), hypermetrope $\\rightarrow$ none (8/12)', '$15 / 24$', '$62.50\\%$'],
            ['`Astigmatism`', 'no $\\rightarrow$ none (7/12), yes $\\rightarrow$ none (8/12)', '$15 / 24$', '$62.50\\%$'],
            ['**`Tears` (Selected)**', 'reduced $\\rightarrow$ none (12/12), normal $\\rightarrow$ soft (5/12)', '**$17 / 24$**', '**$70.83\\%$**'],
          ],
          highlightLastRow: true,
        },
        examTips: [
          'Notice a deep link: the attribute chosen by **OneR** is identical to the **root attribute** chosen by the course\'s Classification-Error Decision Tree!',
          'When a value bucket has a tie between two classes, either majority label yields the exact same error count — note the tie explicitly in your working.',
        ],
      },
      {
        id: 'u10-evaluation',
        title: 'Classifier Performance & Confusion Matrix',
        content:
          'Quantitative classification performance in Unit 10 is summarized by the **Confusion Matrix** (for binary or multi-class problems) together with **Accuracy** and **Error Rate**.\n\n**Course Layout Convention**: **Rows = Actual class**, **Columns = Predicted ("Classified as") class**.\n\n**Five Additional Qualitative Evaluation Criteria (Slide 13):**\n1. **Speed**: Time to **build (train)** the model and time to **use (query/classify with)** the model.\n2. **Robustness**: Capacity to handle **missing values**.\n3. **Scalability**: How time and space requirements grow with dataset size.\n4. **Interpretability**: How comprehensible the learned model is to human users.\n5. **Model Complexity**: Size of the model (number of nodes, rules, parameters, etc.).',
        formulas: [
          {
            name: 'Total Instances, Accuracy & Error Rate',
            latex: 'N = TP + FN + FP + TN, \\qquad \\text{acc} = \\frac{TP + TN}{N}, \\qquad \\epsilon = 1 - \\text{acc} = \\frac{FP + FN}{N}',
            meaning: 'Accuracy is the proportion of correctly classified cases (main diagonal); Error Rate $\\epsilon$ is the proportion of misclassified cases (off-diagonal).',
          },
        ],
        table: {
          caption: 'Binary Confusion Matrix — Exact Course Orientation (Rows = Actual, Cols = Predicted)',
          headers: ['', 'Classified as: **Yes**', 'Classified as: **No**', 'Row Total'],
          rows: [
            ['**Actual: Yes**', 'True Positive (**TP**)', 'False Negative (**FN**)', 'Actual Positive ($TP + FN$)'],
            ['**Actual: No**', 'False Positive (**FP**)', 'True Negative (**TN**)', 'Actual Negative ($FP + TN$)'],
          ],
        },
        examTips: [
          'Double-check row vs. column labels before filling a confusion matrix! In this course, **FP** is at `(Actual = No, Classified = Yes)` and **FN** is at `(Actual = Yes, Classified = No)`.',
          'For multi-class confusion matrices, $\\text{acc}$ is still the sum of the main diagonal divided by $N$.',
        ],
      },
      {
        id: 'u10-dt-structure',
        title: 'Decision Trees: Structure, Rules & ConstructTree',
        content:
          '**Formal Definition**: A **decision tree** represents a hypothesis as a **directed acyclic graph (DAG)** (rooted tree) where:\n- Each **internal (decision) node** tests an input attribute.\n- Each descending **branch** corresponds to a value of that attribute (or a threshold test such as `expenses < 1000` for a numeric attribute).\n- Each **leaf node** outputs a class label.\n\n**Conversion to Rule Set**: Each root-to-leaf path forms one conjunctive `IF-THEN` rule — e.g., `(expenses = high) AND (income = high) AND (owner = yes) => (credit = YES)`. Together, the leaves form a **mutually exclusive and exhaustive partition** of the instance space.\n\n**Compactness & Complexity**: Different attribute orderings produce different consistent trees ($0\\%$ training error) with different sizes and unseen accuracy. We seek the **smallest possible tree** because smaller trees (1) **generalise better** (**Ockham\'s Razor**), (2) are **more efficient**, and (3) are **more interpretable**. Finding the optimal smallest decision tree is **NP-complete**, so we use the **greedy top-down recursive** algorithm `ConstructTree` (returns a good, not necessarily optimal, tree).',
        algorithm: {
          name: 'ConstructTree(T, C, A) — Exact Course Pseudocode (Slide 23)',
          steps: [
            'Create a `ROOT` node for the current subset $T$ (with class variable $C$ and remaining attributes $A$).',
            '**Base Case 1 (Pure node)**: If all examples in $T$ belong to the same class $C_i$, return `ROOT` as a leaf labelled $C_i$.',
            '**Base Case 2 (No attributes left)**: If $A = \\emptyset$, return `ROOT` as a leaf labelled with the **majority class** in $T$.',
            'Select $A_{\\text{sel}} \\in A$, the attribute that **BEST classifies $T$** (minimizes Classification Error in this course), and label `ROOT` with $A_{\\text{sel}}$.',
            'For each possible value $v_i$ of $A_{\\text{sel}}$: add a branch `A_sel = v_i` and form subset $T_i = \\{x \\in T : A_{\\text{sel}}(x) = v_i\\}$.',
            '**Base Case 3 (Empty branch)**: If $T_i = \\emptyset$, attach a leaf labelled with the **majority class of the parent $T$**; otherwise recursively attach `ConstructTree(T_i, C, A \\ {A_sel})`.',
            'Return `ROOT`.',
          ],
        },
        examTips: [
          'Do NOT forget **Base Case 3**: if a possible attribute value $v_i$ has **zero examples** in $T_i$, create a leaf labelled with the **majority class of the parent node $T$**!',
          'Notice $A \\setminus \\{A_{\\text{sel}}\\}$: once a discrete attribute is tested on a branch, it is **never tested again** further down that same path.',
        ],
      },
      {
        id: 'u10-dt-splitting',
        title: 'Greedy Splitting Criterion: Classification Error (Primary 2026/2027 Method)',
        content:
          '**Official 2026/2027 Course Method**: At every recursive call on subset $T$, `ConstructTree` selects the attribute $A_{\\text{sel}} \\in A$ that **minimizes Classification Error** on $T$ (Slide 24 mentions entropy and Gini only in a footnote; their formulas are NOT taught in Lesson 10).\n\n**Step-by-Step Worked Course Example — Bank Credit Dataset ($N = 12$):**\nAttributes: `income` $\\in \\{\\text{low, average, high}\\}$, `owner` $\\in \\{\\text{no, yes}\\}$, `expenses` $\\in \\{\\text{high, low}\\}$; Class: `credit` $\\in \\{\\text{YES, NO}\\}$.\n1. **Root ($|T| = 12$)**: `owner` has Error $= 2/12 = 16.7\\%$ (beats `income` $4/12 = 33.3\\%$ and `expenses` $4/12 = 33.3\\%$). Select **`owner`**. Branch `owner = no` (6 NO, 0 YES) is pure $\\rightarrow$ leaf **`NO`**.\n2. **Sub-node `owner = yes` ($|T| = 6$, $A = \\{\\text{income, expenses}\\}$)**:\n   - `income`: `low` (1 NO, 1 YES $\\rightarrow$ 1 err), `average` (1 NO, 1 YES $\\rightarrow$ 1 err), `high` (0 NO, 2 YES $\\rightarrow$ 0 err) $\\implies \\text{Error} = 2/6 = 33.3\\%$.\n   - `expenses`: `high` (2 NO, 1 YES $\\rightarrow$ 1 err), `low` (0 NO, 3 YES $\\rightarrow$ 0 err) $\\implies \\text{Error} = 1/6 = 16.7\\%$.\n   - Select **`expenses`**. Branch `expenses = low` is pure $\\rightarrow$ leaf **`YES`**.\n3. **Sub-node `owner = yes, expenses = high` ($|T| = 3$, $A = \\{\\text{income}\\}$)**:\n   - `income`: `low` $\\rightarrow$ `NO` (1/1), `average` $\\rightarrow$ `NO` (1/1), `high` $\\rightarrow$ `YES` (1/1) $\\implies \\text{Error} = 0/3 = 0\\%$.\n- **Result**: $5$ leaves ($5$ rules), $0\\%$ training error (smaller than the $6$-rule tree rooted at `expenses`).\n\n**Students End-of-Slide Exercise ($N = 12$)**: ZeroR $= 8/12 = 66.7\\%$ (`YES`), OneR $= 10/12 = 83.3\\%$ (`attendance`), Greedy Tree splits `attendance` ($2/12$) $\\rightarrow$ `labs` ($1/6$) $\\rightarrow$ `study` ($0/3$) for $100\\%$ training accuracy (yet $100\\%$ training accuracy does not guarantee best generalisation!).',
        formulas: [
          {
            name: 'Branch Misclassification Count',
            latex: '\\text{err}(T_v) = |T_v| - \\max_{c \\in C} \\bigl|\\{x \\in T_v : \\text{class}(x) = c\\}\\bigr|',
            meaning: 'Number of examples in branch $T_v$ that do not belong to that branch\'s majority class. If $\\text{err}(T_v) = 0$, the branch is pure and becomes a leaf immediately.',
          },
          {
            name: 'Node Split Classification Error (Minimize)',
            latex: '\\text{Error}(T, A_k) = \\frac{\\sum_{v \\in \\text{Val}(A_k)} \\text{err}(T_v)}{|T|}, \\qquad A_{\\text{sel}} = \\arg\\min_{A_k \\in A} \\text{Error}(T, A_k)',
            meaning: 'Evaluated **only on the subset $T$ reaching the current node** (never re-evaluate on the whole dataset below the root!).',
          },
        ],
        table: {
          caption: 'Bank Credit Root Split Evaluation ($|T| = 12$)',
          headers: ['Candidate Attribute', 'Branch Class Counts $\\rightarrow$ Majority (Errors)', 'Total Errors', 'Split Error'],
          rows: [
            ['**`owner` (Selected)**', '`no`: 6 NO, 0 YES $\\rightarrow$ NO (0); `yes`: 2 NO, 4 YES $\\rightarrow$ YES (2)', '**$2$**', '**$2/12 = 16.7\\%$**'],
            ['`income`', '`low`: 3 NO, 1 YES (1); `avg`: 3 NO, 1 YES (1); `high`: 2 NO, 2 YES (2)', '$4$', '$4/12 = 33.3\\%$'],
            ['`expenses`', '`high`: 5 NO, 1 YES (1); `low`: 3 NO, 3 YES (3)', '$4$', '$4/12 = 33.3\\%$'],
          ],
          highlightLastRow: false,
        },
        examTips: [
          'Always filter the training table down to the **exact subset $T$** reaching each internal node before computing candidate errors!',
          'Always use **Classification Error** on UCLM 2026/2027 exams unless an exam prompt explicitly specifies another criterion (like Entropy/Information Gain).',
        ],
      },
      {
        id: 'u10-pruning',
        title: 'Overfitting & Bottom-Up Pruning with Laplace Error',
        content:
          '**Consistent Hypotheses**: A **consistent hypothesis** achieves $0\\%$ training error. It can always be obtained **if and only if** the training set contains **no contradictory examples** (identical feature vectors with different class labels). However, a consistent tree is **not** always desirable because fitting noise leads to **overfitting**.\n\n**Two Pruning Strategies:**\n- **Pre-pruning**: Stop splitting early during tree construction when a node has too few examples or the best split does not reduce estimated error enough.\n- **Post-pruning (Course Primary Method)**: First grow the tree completely, then prune **bottom-up** (deepest sub-trees first, moving toward the root) via **Sub-Tree Replacement with Laplace Error Estimation**.\n\n**Why Laplace Estimation?** Raw training error $0/1$ on a tiny leaf of $1$ example looks "perfect" ($0\\%$), whereas Laplace smoothing adds $1$ pseudo-example per class ($k$ classes total), giving $\\text{Acc}_{\\text{Laplace}} = \\frac{n+1}{N+k}$ and penalizing small leaves heavily (e.g., $1/1$ pure leaf with $k=2$ has $E = \\frac{1}{3} \\approx 33.3\\%$, while $80/80$ has $E = \\frac{1}{82} \\approx 1.2\\%$). This naturally replaces noisy small sub-trees with a single simpler leaf.\n\n**Worked End-of-Slide Pruning Exercise (Students, $k = 2$)**: Under `(attendance = low, labs = done)` ($N = 25$), leaves are `a lot: YES (18, 1)` ($E = 2/21$), `some: YES (5, 0)` ($E = 1/7$), `little: NO (0, 1)` ($E = 1/3$). $E_{\\text{sub-tree}} = \\frac{19}{25}\\cdot\\frac{2}{21} + \\frac{5}{25}\\cdot\\frac{1}{7} + \\frac{1}{25}\\cdot\\frac{1}{3} = \\frac{4}{35} \\approx 0.1143$. Collapsed leaf `YES (23, 2)` has $E_{\\text{leaf}} = \\frac{25-23+2-1}{25+2} = \\frac{3}{27} = \\frac{1}{9} \\approx 0.1111$. Since $0.1111 \\le 0.1143$, **PRUNE** to leaf `YES (23, 2)`.',
        formulas: [
          {
            name: 'Laplace Error Estimate for a Single Node / Leaf',
            latex: 'E_{\\text{leaf}}(\\text{Node}) = 1 - \\frac{n + 1}{N + k} = \\frac{N - n + k - 1}{N + k}',
            meaning: '$N =$ total examples in the node; $n =$ examples belonging to the **majority class**; $k =$ total number of classes in the problem (e.g., $k = 2$ for `{YES, NO}`).',
          },
          {
            name: 'Backed-Up Sub-Tree Error & Pruning Decision Rule',
            latex: 'E_{\\text{sub-tree}}(u) = \\sum_{j \\in \\text{children}(u)} \\frac{N_j}{N_u} \\cdot E(j), \\qquad \\text{Prune } u \\iff E_{\\text{leaf}}(u) \\le E_{\\text{sub-tree}}(u)',
            meaning: 'Use $E(j) = E_{\\text{leaf}}(j)$ if child $j$ is a leaf (or was pruned into a leaf earlier), and $E(j) = E_{\\text{sub-tree}}(j)$ if child $j$ remained unpruned. Ties ($=$) **prune**.',
          },
        ],
        algorithm: {
          name: 'Bottom-Up Sub-Tree Replacement with Laplace Error',
          steps: [
            'Select the **deepest** internal node $u$ whose children have already been processed (initially, nodes whose children are all leaves).',
            'For each child $j$ of $u$, obtain its current Laplace error $E(j)$ and compute the weighted sub-tree error $E_{\\text{sub-tree}}(u) = \\sum_j \\frac{N_j}{N_u} E(j)$.',
            'Pool all class counts from $u$\'s children to get total $N_u$ and majority count $n_u$, then compute the collapsed leaf error $E_{\\text{leaf}}(u) = \\frac{N_u - n_u + k - 1}{N_u + k}$.',
            'Compare: if $E_{\\text{leaf}}(u) \\le E_{\\text{sub-tree}}(u)$, **PRUNE** $u$ into a single majority-class leaf (and pass $E_{\\text{leaf}}(u)$ upward to $u$\'s parent); otherwise **KEEP** $u$ (and pass $E_{\\text{sub-tree}}(u)$ upward).',
            'Repeat moving upward toward the root until all internal nodes have been checked.',
          ],
        },
        table: {
          caption: 'Course Worked Pruning Example ($k = 2$, counts written `(#YES, #NO)`)',
          headers: ['Step & Node', 'Children / Pooled Counts', 'Sub-Tree Error $E_{\\text{sub-tree}}$', 'Collapsed Leaf Error $E_{\\text{leaf}}$', 'Decision'],
          rows: [
            [
              '**Step 1: Node `(3)`** (`B = false`, $N=16$)',
              '`(4)` `(6,0)` $E=\\frac{1}{8}$; `(5)` `(9,0)` $E=\\frac{1}{11}$; `(6)` `(0,1)` $E=\\frac{1}{3}$',
              '$\\frac{6}{16}(0.125)+\\frac{9}{16}(0.0909)+\\frac{1}{16}(0.3333) \\approx 0.1188$',
              'Pooled `YES (15, 1)`: $\\frac{16-15+2-1}{16+2} = \\frac{2}{18} \\approx 0.1111$',
              '**PRUNE** ($0.1111 \\le 0.1188$)',
            ],
            [
              '**Step 2: Node `(0)`** (`A = false`, $N=156$)',
              '`(1)` `(80,0)` $E=\\frac{1}{82}$; `(2)` `(0,60)` $E=\\frac{1}{62}$; pruned `(3)` `(15,1)` $E=\\frac{2}{18}$',
              '$\\frac{80}{156}(0.012)+\\frac{60}{156}(0.016)+\\frac{16}{156}(0.111) \\approx 0.024$',
              'Pooled `YES (95, 61)`: $\\frac{156-95+2-1}{156+2} = \\frac{62}{158} \\approx 0.392$',
              '**KEEP** ($0.392 > 0.024$)',
            ],
          ],
        },
        examTips: [
          'CRITICAL propagation rule: When a deeper node `(3)` is **pruned**, its parent `(0)` MUST use `(3)`\'s **new collapsed leaf error** ($E_{\\text{leaf}}(3) = 2/18$), NOT its old unpruned sub-tree error ($0.1188$)!',
          'Check $k$ carefully! For binary `{YES, NO}`, $k = 2$ so $E = \\frac{N - n + 1}{N + 2}$. For a 3-class problem (like Contact Lenses), $k = 3$ so $E = \\frac{N - n + 2}{N + 3}$.',
          'Watch the leaf count notation in pruning diagrams: `NO (0, 60)` means `0 YES, 60 NO` (so $N = 60, n = 60$), NOT `0 correct, 60 errors`!',
        ],
      },
      {
        id: 'u10-legacy-sidebar',
        title: 'Legacy Reference Sidebar (Pre-2025 Exams Only): Entropy/ID3 & Naive Bayes',
        content:
          '**IMPORTANT COURSE SCOPE NOTICE**: In the official **2026/2027 UCLM slides**, Decision Trees are built strictly with **Classification Error** and pruned with **Laplace Sub-Tree Replacement** (Sections 10.4–10.5). Entropy/ID3 and Gini are only mentioned in a footnote on Slide 24 without formulas, and Naive Bayes is not taught in Units 9–10.\n\nThis compact sidebar is provided **only as a quick reference** in case you practice on older pre-2025 UCLM exams that explicitly ask for **Information Gain (ID3)** or **Naive Bayes**:\n- **ID3 (Information Gain)**: Measures impurity of node $T$ using Shannon **Entropy** $H(T)$ (base-2 log, with $0 \\log_2 0 = 0$) and chooses the attribute $A_k$ maximizing **Information Gain** $\\text{IG}(T, A_k) = H(T) - \\sum_v \\frac{|T_v|}{|T|} H(T_v)$.\n- **Naive Bayes**: Assumes conditional independence of features $X_1, \\dots, X_n$ given class $C$, selecting the MAP class maximizing $P(C = c) \\prod_{i=1}^n P(X_i = x_i \\mid C = c)$ (with Laplace smoothing $+1$ in the numerator and $+|\\text{Val}(X_i)|$ in the denominator to prevent zero probabilities).',
        formulas: [
          {
            name: 'Legacy Ref: Entropy & Information Gain (ID3)',
            latex: 'H(T) = -\\sum_{c \\in C} p_c \\log_2 p_c, \\qquad \\text{IG}(T, A_k) = H(T) - \\sum_{v \\in \\text{Val}(A_k)} \\frac{|T_v|}{|T|} H(T_v)',
            meaning: 'Use **only** if a pre-2025 exam explicitly requests Entropy / Information Gain / ID3. Otherwise use **Classification Error** (Section 10.4).',
          },
          {
            name: 'Legacy Ref: Naive Bayes MAP Rule (with Laplace Smoothing)',
            latex: '\\hat{c} = \\arg\\max_{c \\in C} \\, P(c) \\prod_{i=1}^{n} P(x_i \\mid c), \\qquad P_{\\text{Lap}}(x_i \\mid c) = \\frac{\\text{count}(x_i, c) + 1}{\\text{count}(c) + |\\text{Val}(X_i)|}',
            meaning: 'Use **only** if a pre-2025 exam explicitly asks for Naive Bayes. Not part of the 2026/2027 Lesson 10 syllabus.',
          },
        ],
        examTips: [
          'For 2026/2027 exams, default to **Classification Error + Bottom-Up Laplace Pruning** unless the exam statement explicitly defines and requests Entropy/Information Gain or Naive Bayes.',
        ],
      },
    ],
  },
];

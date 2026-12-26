import { TheoryUnit } from '../../types';

export const THEORY_UNITS_1_TO_5: TheoryUnit[] = [
  // =========================================================================
  // UNIT 1: INTRODUCTION TO ARTIFICIAL INTELLIGENCE
  // =========================================================================
  {
    id: 'unit-1',
    number: 1,
    title: 'Introduction to Artificial Intelligence',
    shortTitle: 'Intro to AI',
    sourceFile: 'Lesson01-SSII-EN-2627.pdf',
    summary:
      'Foundations of Artificial Intelligence: classical definitions, symbolic vs. connectionist paradigms, rationality and rational agents, historical milestones up to generative and agentic AI, AI taxonomy and applications, and Responsible AI governance (NIST AI RMF and UNESCO).',
    keyConventions: [
      '**Technical Rationality (course perspective):** Rationality refers strictly to the **decisions taken** (maximizing expected utility), NOT to the internal process used to make them.',
      '**AI Taxonomy Hierarchy:** $\\text{Deep Learning} \\subset \\text{Machine Learning} \\subset \\text{Artificial Intelligence}$. Learning is central today, but AI equally encompasses search, planning, reasoning, knowledge representation, and optimization.',
      '**Strong vs. Weak AI Hypothesis:** Strong AI holds that machines can become as intelligent as (or more intelligent than) humans; Weak AI (Narrow AI) holds that AI only solves specific tasks by imitating intelligent behavior.',
      '**Generative AI Caveat:** Outputs of foundation and generative models remain probabilistic — fluency $\\ne$ factual correctness, so verification and human judgment remain essential.',
      '**Responsible AI Frameworks:** Memorize the 4 lifecycle functions of the **NIST AI Risk Management Framework** (Govern, Map, Measure, Manage) and the 10 core principles of **UNESCO (2021)**.',
    ],
    sections: [
      {
        id: 'u1-definitions',
        title: 'Definitions, Intelligence & Evaluation',
        content: [
          'There is no single universally accepted definition of intelligence or Artificial Intelligence, because intelligence encompasses multiple facets: solving complex problems, adapting to the environment, learning, and reasoning (obtaining conclusions from facts).',
          '',
          '- **John McCarthy:** "It is the science and engineering of making intelligent machines, especially intelligent computer programs."',
          '- **Marvin Minsky (pragmatic definition):** "AI is the science which allows machines doing things that would require intelligence if done by human beings."',
          '',
          '**Can machines be intelligent? (Historical debate):**',
          '- **Marvin Minsky:** Yes — the human brain is just another (very complex) machine.',
          '- **Roger Penrose:** No — human consciousness is non-algorithmic and cannot be simulated by a computer (appealing to quantum mechanics).',
          '',
          '**Strong vs. Weak AI Hypotheses:**',
          '- **Strong AI hypothesis:** In the future, it will be possible to build machines as intelligent as, or more intelligent than, human beings.',
          '- **Weak AI hypothesis (Narrow AI):** Truly intelligent machines cannot be built; AI can only solve specific problems by imitating intelligent behaviors.',
          '',
          '**Evaluating Intelligence:**',
          '- No universally accepted metric exists.',
          '- **Turing Test (1950):** Proposed by Alan Turing — an interrogator attempts to distinguish a human from a machine strictly through text conversation.',
          '- Evaluating AI capabilities remains an active research problem (e.g., José Hernández-Orallo, "AI evaluation: past, present and future", 2014).',
        ].join('\n'),
        examTips: [
          'Distinguish McCarthy (engineering of intelligent machines/programs) from Minsky (pragmatic: doing tasks that require intelligence when done by humans).',
          'Broad generative capabilities in modern LLMs do NOT constitute human-level Artificial General Intelligence (AGI).',
        ],
      },
      {
        id: 'u1-rationality',
        title: 'Approaches to AI & Rational Agents',
        content: [
          'Two foundational paradigms have shaped Artificial Intelligence:',
          '',
          '1. **Connectionist approach:** Inspired by brain functioning and physiology, grounded in psychology and neuroscience (artificial neural networks, deep learning).',
          '2. **Symbolic approach:** Grounded in rational behavior and the hypothesis that intelligence arises from symbolic processing of information (logic, search, knowledge-based systems).',
          '',
          '**Rationality (course perspective):**',
          '- Reaching pre-defined goals in the best possible way.',
          '- Refers to the **decisions taken**, NOT the internal mechanism by which they are computed.',
          '- Goals are expressed quantitatively via **utility**; acting rationally means **maximizing utility** (or **expected utility** under uncertainty).',
          '',
          '**Agents and Rational Agents:**',
          '- An **agent** (from Latin "agere", to act) is an entity that perceives its environment and acts upon it.',
          '- A **rational agent** selects actions to achieve the best outcome, or under uncertainty, the **best expected outcome**.',
          '- **Five properties expected of a computing agent:**',
          '1. Autonomous control.',
          '2. Perceives its environment.',
          '3. Persists in time.',
          '4. Adapts to changes.',
          '5. Able to reach distinct goals.',
        ].join('\n'),
        table: {
          caption: 'Comparison of the Two Main Paradigms in AI',
          headers: ['Dimension', 'Symbolic Approach', 'Connectionist Approach'],
          rows: [
            ['**Inspiration**', 'Formal logic, rational behavior', 'Brain physiology, psychology, neuroscience'],
            ['**Core Hypothesis**', 'Intelligence via symbolic manipulation of explicit representations', 'Intelligence emerging from distributed weighted neural connections'],
            ['**Representative Methods**', 'State-space search, constraint satisfaction, planning, expert systems, logic', 'Perceptrons, backpropagation, deep neural networks, Transformers'],
            ['**Key Strengths**', 'Interpretability, exact constraints, formal guarantees', 'Pattern recognition, perception, learning from raw data at scale'],
          ],
        },
        examTips: [
          'Remember all 5 computing-agent properties (autonomous control, perceives environment, persists in time, adapts to changes, reaches distinct goals).',
          'Modern high-impact systems combine learned (connectionist) models with classical symbolic tools: search, planning, probabilistic reasoning, retrieval, and explicit constraints.',
        ],
      },
      {
        id: 'u1-history',
        title: 'Brief History & Evolution of AI',
        content: [
          'Artificial Intelligence is an interdisciplinary field shaped by Philosophy, Psychology, Mathematics, Statistics, Neuroscience, Computer Science, Control Theory & Cybernetics, Linguistics, and Economics.',
          '',
          '**Why the recent Generative AI wave (2020–2025) differs from previous cycles:**',
          '- Driven by **foundation models**, **multimodality** (language, vision, audio), **tool use**, and **natural-language interfaces**.',
          '- **2025 shift:** **Reasoning models and agentic AI** combine generation with inference-time compute, external tools, and multi-step autonomous actions.',
          '- **Core caveat:** Model outputs remain probabilistic — fluency does not guarantee correctness, so verification and human judgment remain indispensable.',
        ].join('\n'),
        table: {
          caption: 'Course Timeline of AI Milestones (Antecedents to 2025)',
          headers: ['Era', 'Year', 'Milestone & Key Figures'],
          rows: [
            ['**Antecedents**', '300 BC – 1943', 'Aristotle (syllogisms, 300 BC); George Boole (propositional logic, 1837); first electronic computers (1940s); McCulloch & Pitts (first artificial neuron model, 1943).'],
            ['**First Stages**', '1950 – 1959', 'Alan Turing ("Computing Machinery and Intelligence", 1950); John McCarthy coins "Artificial Intelligence" at the **Dartmouth Conference** (1956); Widrow & Hoff (first artificial neural network, 1959).'],
            ['**First Stages**', '1964 – 1979', 'Weizenbaum: **ELIZA** (NLP psychotherapist, 1964); Feigenbaum et al.: **Dendral** (first Knowledge-Based System, 1967); Shortliffe: **Mycin** (first KBS competitive with human experts, 1979).'],
            ['**Maturity & Winter**', '1980 – 1999', 'Industrial boom of KBS (1980–1988); **Backpropagation** revives neural networks (1980s); **AI Winter** (1988–1993); Agent-based AI (1995); **DeepBlue** defeats Garry Kasparov (1997); ML & data mining boom.'],
            ['**Big Data & DL**', '2000 – 2012', 'Roomba (2002); Big Data (2005); Deep Learning (2007); Google autonomous car (2009); virtual assistants & IBM **Watson** on Jeopardy (2011); **AlexNet** wins ImageNet (2012).'],
            ['**Foundation Era**', '2014 – 2021', '**GANs** (2014); **AlphaGo** beats Lee Sedol (2016); **AlphaZero** self-play & **Transformer** architecture (2017); **GPT-3** few-shot scale (2020); **AlphaFold2** & **DALL-E** (2021).'],
            ['**Generative & Agentic**', '2022 – 2025', '**ChatGPT** mass adoption (2022); **Multimodal models** across text/vision/audio (2023–2024); **Reasoning models & agentic AI** with inference-time compute and tool use (2025).'],
          ],
        },
        examTips: [
          'Know the exact milestone pairs: 1956 Dartmouth Conference (McCarthy), 1967 Dendral (first KBS), 1979 Mycin (first human-competitive KBS), 1988–1993 AI Winter, 1997 DeepBlue, 2012 AlexNet, 2017 Transformer & AlphaZero.',
        ],
      },
      {
        id: 'u1-taxonomy-apps',
        title: 'AI Taxonomy, Capabilities, Limitations & Applications',
        content: [
          'AI is organized around a nested taxonomy: $\\text{Deep Learning} \\subset \\text{Machine Learning} \\subset \\text{Artificial Intelligence}$.',
          '',
          '**Core Methods (3 pillars):**',
          '1. Machine learning & foundation models.',
          '2. Knowledge representation & reasoning.',
          '3. Search, optimization & planning.',
          '',
          '**Capabilities & Systems (3 pillars):**',
          '1. Perception, language & multimodal interaction.',
          '2. Agents & decision making.',
          '3. Robotics & embodied AI.',
          '',
          '**Major Application Areas:**',
          '- **Knowledge-based systems:** Decision support, diagnosis and configuration, recommender systems, intelligent tutoring.',
          '- **Combinatorial optimization:** Industrial cutting/strip packing, engineering design, bioinformatics, resource allocation.',
          '- **Games:** Adversarial board games (chess, Go), video games, serious games and simulation.',
          '- **Planning:** Robotics, routing, and scheduling.',
          '- **Perception & NLP:** Computer vision, speech recognition, machine translation.',
          '- **Machine learning:** Data mining, recommenders, classification, anomaly detection, clustering.',
          '- **Frontier applications:** Foundation & multimodal models; reasoning models & agentic AI; embodied AI & intelligent robotics (Vision-Language-Action models, e.g., Gemini Robotics 2025); AI for scientific discovery (AlphaFold 3, weather/climate modeling, scientific agents).',
          '',
          '**General-Purpose AI Limitations (International AI Safety Report 2026):**',
          '- Hallucinations and factual errors.',
          '- Uneven performance across domains.',
          '- Fragile reasoning in unfamiliar situations.',
          '- Error accumulation across long-horizon tasks.',
          '- Ongoing need for external verification and human supervision.',
        ].join('\n'),
        formulas: [
          {
            name: 'AI Field Inclusion Hierarchy',
            latex: '\\text{Deep Learning} \\subset \\text{Machine Learning} \\subset \\text{Artificial Intelligence}',
            meaning:
              'Deep learning is a subset of machine learning, which in turn is one pillar within the broader field of Artificial Intelligence.',
          },
        ],
        examTips: [
          'Why does classical AI still matter in the LLM era? Real systems combine learned models with search, optimization, planning, probabilistic reasoning, reinforcement learning, retrieval, memory, tools, and explicit constraints.',
        ],
      },
      {
        id: 'u1-ethics-governance',
        title: 'Current Controversies & Responsible AI Frameworks',
        content: [
          '**AI Risk Debate:**',
          '- **Present (documented) harms:** Discrimination/bias, misinformation, fraud, privacy loss, malicious use.',
          '- **Frontier risks:** Greater autonomy, strategic capabilities, and broad tool access (uncertain probability and timescale).',
          '- **Scientific debate (International AI Safety Report 2026, chaired by Yoshua Bengio, 100+ experts):** Geoffrey Hinton (2024 Nobel banquet speech) and Yoshua Bengio (2023/2025, LawZero) advocate stronger precautions, whereas Yann LeCun considers takeover scenarios greatly exaggerated. Crucially, experts disagree on likelihood and urgency, NOT on the need for rigorous evaluation and safeguards.',
          '',
          '**Creativity Debate:**',
          '- Iterative generation of images, video (Veo 3), and music (Suno) raises the question of where creativity resides: in the model, training data, prompt, curation/selection, or human iterative process.',
          '',
          '**UNESCO (2021) — 10 Core Ethical Principles:**',
          '1. Proportionality and do no harm.',
          '2. Safety and security.',
          '3. Privacy and data protection.',
          '4. Multi-stakeholder and adaptive governance.',
          '5. Responsibility and accountability.',
          '6. Transparency and explainability.',
          '7. Human oversight and determination.',
          '8. Sustainability.',
          '9. Awareness and AI literacy.',
          '10. Fairness and non-discrimination.',
          '',
          '**Corporate Governance Example (Microsoft 2026):** Treats accountability and transparency as foundational, using impact assessments, pre-release reviews, and continuous monitoring — and for **agentic AI**, explicitly governing access, permissions, memory, and actions over time.',
        ].join('\n'),
        table: {
          caption: 'NIST AI Risk Management Framework (4 Lifecycle Functions) & Practical Controls',
          headers: ['NIST Function / Risk Area', 'Focus & Operational Controls'],
          rows: [
            ['**1. Govern**', 'Organizational ownership, accountability structures, and acceptable-use policies.'],
            ['**2. Map**', 'Identify intended users, deployment context, and foreseeable harms.'],
            ['**3. Measure**', 'Evaluate system quality, bias, security vulnerabilities, and misuse potential.'],
            ['**4. Manage**', 'Deploy safeguards, monitor incidents, and drive continuous improvement.'],
            ['**Control: Hallucinations**', 'Grounding (retrieval/citations) and abstention mechanisms.'],
            ['**Control: Bias**', 'Subgroup testing and human-in-the-loop review.'],
            ['**Control: Agentic Access**', 'Least-privilege permissions, user confirmations, and audit logs.'],
            ['**Control: Synthetic Media**', 'Disclosure, provenance tracking, and incident response.'],
          ],
        },
        examTips: [
          'Remember the exact sequence of NIST AI RMF functions: Govern → Map → Measure → Manage.',
          'Know which control pairs with which failure mode (e.g., grounding/abstention for hallucinations; least privilege/confirmations/logs for agentic access).',
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 2: STATE SPACE SEARCH — UNINFORMED SEARCH
  // =========================================================================
  {
    id: 'unit-2',
    number: 2,
    title: 'State Space Search: Uninformed Search',
    shortTitle: 'Uninformed Search',
    sourceFile: 'Lesson02-UninformedSearch-EN-2627.pdf',
    summary:
      'Intelligent agents, PEAS and environment dimensions; formal 6-component search problem specification; Tree-Search vs. Graph-Search and exact UCLM trace conventions; and the five uninformed search strategies: BFS, UCS, DFS, DLS, and IDS.',
    keyConventions: [
      '**Extraction-Time Goal & Explored Checks (CRITICAL):** Both `TestGoal(node.STATE)` and the Graph-Search `node.STATE ∉ explored` check happen **when a node is extracted from `open`** — NEVER at generation time. (Because search halts immediately upon extracting a goal, checking `explored` before or after `TestGoal` yields identical traces and counts.)',
      '**Exact Node Counters:** **Generated** = root + every child created by `Expand(node)` (in Graph-Search, ALL successors are generated and inserted into `open`, even if already in `explored`). **Explored** = every node extracted from `open` (including the goal node, Graph-Search duplicates discarded on extraction, and depth-$l$ nodes in DLS). **Expanded** = every node on which `Expand(node)` is invoked. Always satisfies $\\text{Expanded} \\le \\text{Explored} \\le \\text{Generated}$.',
      '**Depth, Numbering & Generation Order:** Root has `DEPTH = 0` and ID `1` (e.g., `A1`). Every generated node gets the next consecutive integer suffix. Unless overridden, successors are generated in **ascending alphabetical/alphanumeric order** (uppercase before lowercase).',
      '**Tie-Breaking & DFS Prepending Convention:** Default tie-breaker on equal priority is the **oldest node** (smallest generation number). In **DFS**, successors generated in alphabetical order are **prepended to the front of `open` preserving their alphabetical order** (so the alphabetically smallest child is extracted next, matching left-to-right recursive DFS).',
      '**Visual Tree Notation:** Circle = closed (explored/expanded) node; unmarked = open node; two parallel lines underneath = closed path (Graph-Search duplicate); square = goal node when extracted.',
      '**Syllabus Scope:** Bidirectional search is NOT covered in Lesson 2.',
    ],
    sections: [
      {
        id: 'u2-agents-peas',
        title: 'Agents, PEAS & Environment Properties',
        content: [
          'An **agent** perceives its environment through **sensors** and acts upon it through **actuators**. Its abstract behavior is specified by the **agent function** mapping percept histories to actions, implemented on hardware by a concrete **agent program**.',
          '',
          'A **rational agent** selects the action that maximizes the **expected value of the performance measure** given the percept sequence observed so far.',
          '',
          '**Task Environment Specification — PEAS:**',
          '- **P**erformance measure: Objective criterion for success.',
          '- **E**nvironment: External world in which the agent operates.',
          '- **A**ctuators: Mechanisms to execute actions.',
          '- **S**ensors: Mechanisms to acquire percepts.',
          '',
          '**Automated Taxi PEAS Example:**',
          '- **P:** Safety, reaching destination, profits, legality, passenger comfort.',
          '- **E:** Streets and freeways, traffic, pedestrians, weather.',
          '- **A:** Steering, accelerator, brake, horn, display/speaker.',
          '- **S:** Camera, microphone, sonar, accelerometers, gauges, engine sensors, keyboard, GPS.',
          '',
          '**Vacuum-Cleaner World:**',
          '- Percepts: `[location, status]` (e.g., `[A, Dirty]`). Actions: `Left`, `Right`, `Suck`, `NoOp`.',
          '- Simple reflex program: if dirty $\\to$ `Suck`; else if in `A` $\\to$ `Right`; else $\\to$ `Left`.',
          '- Formulated as a search problem: $8$ states ($2$ robot positions $\\times 2$ clean/dirty states for A $\\times 2$ clean/dirty states for B $= 8$ states), goal = `No-Dirt`, path cost = $1$ per move or `Suck` ($0$ for `NoOp`).',
        ].join('\n'),
        formulas: [
          {
            name: 'Agent Function',
            latex: 'f : P^* \\to A',
            meaning:
              'Maps any finite percept sequence (history) $P^*$ to an action $a \\in A$.',
          },
        ],
        table: {
          caption: 'Six Task-Environment Dimensions: Real World vs. Classical Search',
          headers: ['Dimension', 'Real World', 'Classical Search Assumption'],
          rows: [
            ['**Observability**', 'Partially observable', 'Fully observable'],
            ['**Determinism**', 'Stochastic', 'Deterministic'],
            ['**Decision Coupling**', 'Sequential', 'Sequential (or Episodic in single-step tasks)'],
            ['**Temporal Change**', 'Dynamic', 'Static'],
            ['**State/Action Space**', 'Continuous', 'Discrete'],
            ['**Agents**', 'Multi-agent', 'Single-agent'],
          ],
        },
        examTips: [
          'Classical state-space search (Units 2–3) assumes a **fully observable, deterministic, static, discrete, single-agent** environment.',
        ],
      },
      {
        id: 'u2-formulation',
        title: 'Problem-Solving Agents & Formal Problem Formulation',
        content: [
          '**Problem-solving agents** are goal-based rational agents that **plan** before acting: formulate goal $\\to$ formulate problem $\\to$ search for action sequence $\\to$ execute.',
          '- **Offline problem solving:** Computes the complete solution before acting and executes it "eyes closed" (requires a known, deterministic, observable environment).',
          '- **Online problem solving:** Acts and interleaves computation without complete prior knowledge of the environment.',
          '- **Abstraction** is essential when defining states and actions so the resulting state space stays compact and explorable.',
          '',
          '**Formal 6-Component Search Problem Formulation (Lesson 2, Slide 24):**',
          '1. **State space:** Representation of every possible world configuration.',
          '2. **Initial state:** Starting state (`Initial-State`).',
          '3. **Actions:** Applicable actions from each state (`PossibleActions(s)`).',
          '4. **Successor function:** Given state $s$ and action $a$, returns the resulting state (`ApplyAction(s, a)` / `Successor(s, a)`). Iterating over all applicable actions yields the full successor set.',
          '5. **Goal test:** Predicate `TestGoal(s)` checking whether $s$ is a goal state.',
          '6. **Path cost:** Numeric cost $g(n)$ of a path, expressed as the additive sum of step costs $\\text{Cost}(s, a)$.',
          '',
          '**Classic Formulation Examples from Slides:**',
          '- **8-Puzzle:** States = $3 \\times 3$ board configurations; Actions = blank movements (`Left`, `Right`, `Up`, `Down`); Goal = tiles in ascending order with blank in bottom-right; Step cost = $1$.',
          '- **Romania Route Finding (Arad $\\to$ Bucharest):** States = cities; Actions = drive along connecting road; Path cost = sum of road distances.',
          '- **8-Queens:** Incremental formulation (place one queen per column without conflicts) avoids the massive redundant/loopy paths of a complete-state formulation (moving 8 already-placed queens).',
          '- **Also proposed in slides:** Missionaries & Cannibals; Water Jugs (4L & 3L jugs, goal: 2L in the 4L jug).',
        ].join('\n'),
        examTips: [
          'When formulating a problem on an exam, always explicitly list all **6 components**: State space, Initial state, Actions, Successor function, Goal test, and Path cost.',
        ],
      },
      {
        id: 'u2-trees-algorithms',
        title: 'Search Trees, Nodes vs. States, Tree-Search & Graph-Search',
        content: [
          'A **search tree** represents action sequences originating at the initial state (root), where branches are actions and nodes correspond to states reached via specific paths.',
          '',
          '**State vs. Node (Slide 30):**',
          '- A **state** is a configuration of the world. Multiple nodes can share the same state via different paths (**redundant paths**) or cycles (**loopy paths**, which cause infinite trees in `Tree-Search`).',
          '- A **node** is a search-tree data structure containing **6 fields**:',
          '1. `STATE`: world state represented by the node.',
          '2. `PARENT`: pointer to parent node.',
          '3. `CHILDREN`: links to generated child nodes.',
          '4. `COST` (`PATH-COST`): cumulative path cost $g(n)$ from root.',
          '5. `ACTION`: action applied to `PARENT` to reach this node.',
          '6. `DEPTH`: depth from root (root has `DEPTH = 0`).',
          '',
          '**Core Structures:**',
          '- **Open set (`open` / frontier):** Generated leaf nodes not yet extracted/expanded; initially contains only the root node.',
          '- **Explored set (`explored` / closed states):** Used in `Graph-Search` to prevent re-expanding already-visited states.',
          '',
          '**Official Worked Example Comparison (`CollectionOfProposedProblems`, pp. 2–3):**',
          'Undirected graph with edges `A-B, A-D, B-C, B-E, D-E`, start `A`, goal `E`, unit costs:',
          '- **BFS (Tree-Search):** `A1` $\\to$ `B2, D3`; `B2` $\\to$ `A4, C5, E6`; `D3` $\\to$ `A7, E8`; `A4` $\\to$ `B9, D10`; `C5` $\\to$ `B11`; extract `E6` (Goal!). **Result:** Path `ABE`, Cost $2$, Depth $2$, Generated $11$, Explored $6$ (`A1, B2, D3, A4, C5, E6`), Expanded $5$ (`A1, B2, D3, A4, C5`).',
          '- **DFS (Graph-Search):** `A1` $\\to$ `B2, D3`; extract `B2` $\\to$ `A4, C5, E6`; extract `A4` (already in `explored` $\\to$ closed path); extract `C5` $\\to$ `B7`; extract `B7` (already in `explored` $\\to$ closed path); extract `E6` (Goal!). **Result:** Path `ABE`, Cost $2$, Depth $2$, Generated $7$ (`A1..B7`), Explored $6$ (`A1, B2, A4, C5, B7, E6`), Expanded $3$ (`A1, B2, C5`).',
        ].join('\n'),
        algorithm: {
          name: 'Graph-Search (Lesson 2, Slide 47) & Tree-Search Variant',
          steps: [
            'Initialize `open ← CreateNode(Initial-State)` (depth $0$, cost $0$) and `explored ← ∅` (omit `explored` for `Tree-Search`).',
            'While `open ≠ ∅`: execute `node ← Extract(open)` according to the search strategy. (This increments **Explored** by $1$.)',
            'In `Graph-Search`, check `if node.STATE ∉ explored`: if already in `explored`, discard `node` (closed path — explored, NOT expanded) and continue loop.',
            'Evaluate `if TestGoal(node.STATE)`: if true, return `RecoverPath(node)` by following `PARENT` pointers back to `Initial-State`. (Goal node is explored, NOT expanded.)',
            'Call `successors ← Expand(node)`: for each action in `PossibleActions(node.STATE)` (in alphabetical order), create child node with `PARENT = node`, `ACTION = action`, `DEPTH = node.DEPTH + 1`, `COST = node.COST + Cost(node, action)`. (Increments **Expanded** by $1$ and **Generated** by $|\\text{successors}|$.)',
            'Insert every successor into `open` via `Insert(successor, open)` (even if its state is already in `explored` or `open`), and add `node.STATE` to `explored`.',
            'If `open` becomes empty without reaching a goal, return `failure`.',
          ],
        },
        examTips: [
          'In Graph-Search, NEVER filter out duplicate states during `Expand(node)`! Every successor is generated, numbered, and inserted into `open`; duplicates are detected and discarded ONLY when extracted from `open`.',
          'Always verify the sanity invariant after every trace: $\\text{Expanded} \\le \\text{Explored} \\le \\text{Generated}$.',
        ],
      },
      {
        id: 'u2-bfs-ucs',
        title: 'Breadth-First Search (BFS) & Uniform-Cost Search (UCS)',
        content: [
          '**1. Breadth-First Search (BFS — Slides 55–58):**',
          '- Expands the **shallowest** open node first.',
          '- **`open` data structure:** **FIFO queue** (`Extract` from front, `Insert` at end).',
          '- **Completeness:** Complete if the branching factor $b$ is finite.',
          '- **Optimality:** Optimal **only if all step costs are equal** (more generally, when path cost is a non-decreasing function of depth, e.g., 8-puzzle).',
          '- **Time & Space complexity:** Because the goal test occurs upon **extraction**, BFS generates the level below $d$ before extracting the goal at depth $d$, yielding $O(b^{d+1})$ time and $O(b^{d+1})$ space ($O(b^d)$ in `explored` plus $O(b^{d+1})$ in `open`). Slide 57 notes that generation-time goal testing would reduce BFS to $O(b^d)$, but this course tests at extraction.',
          '- **Practical bottleneck (Slide 58):** Memory is an even harsher bottleneck than time (for $b=10, d=14$, BFS requires $\\approx 99$ petabytes).',
          '',
          '**2. Uniform-Cost Search (UCS — Slides 59–62):**',
          '- Generalizes BFS to arbitrary non-negative step costs by expanding the open node $n$ with the **lowest cumulative path cost $g(n)$** (analogous to Dijkstra\'s algorithm).',
          '- **`open` data structure:** **Priority queue** ordered by ascending $g(n)$ (ties broken by oldest node).',
          '- **Completeness:** Complete if $b$ is finite and every step cost satisfies $\\text{Cost}(s, a) \\ge \\epsilon > 0$ (prevents infinite zero-cost loops).',
          '- **Optimality:** Optimal when step costs $\\ge \\epsilon > 0$. Extraction-time goal testing is **essential** here: generating a goal first does not guarantee it has the lowest path cost.',
          '- **Time & Space complexity:** Guided by path costs rather than depth, $O\\!\\left(b^{1 + \\lfloor C^*/\\epsilon \\rfloor}\\right)$, which can be much worse than $b^d$ if many tiny-cost actions exist, and simplifies to $O(b^{d+1})$ when all step costs are equal.',
        ].join('\n'),
        formulas: [
          {
            name: 'BFS Time & Space Complexity (Extraction-Time Goal Test)',
            latex: '1 + b + b^2 + \\dots + b^{d+1} = O(b^{d+1})',
            meaning:
              'With branching factor $b$ and shallowest goal at depth $d$, testing the goal upon extraction expands nodes up to depth $d$ and generates successors at depth $d+1$.',
          },
          {
            name: 'UCS Time & Space Complexity',
            latex: 'O\\!\\left(b^{1 + \\lfloor C^* / \\epsilon \\rfloor}\\right)',
            meaning:
              'Where $C^*$ is the optimal solution cost and $\\epsilon > 0$ is the minimum step cost. Reduces to $O(b^{d+1})$ when all step costs are equal.',
          },
        ],
        examTips: [
          'In UCS, never stop when a goal node is first generated — a cheaper path to the goal may still be discovered via another branch with smaller $g(n)$!',
          'In BFS, remember that if asked for complexity in this course, $O(b^{d+1})$ matches the course pseudocode (extraction-time goal test).',
        ],
      },
      {
        id: 'u2-dfs-dls-ids',
        title: 'Depth-First Search (DFS), Depth-Limited Search (DLS) & IDS',
        content: [
          '**3. Depth-First Search (DFS — Slides 63–66):**',
          '- Expands the **deepest** open node first.',
          '- **`open` data structure:** **LIFO stack** (or recursion). Under the course convention, successors generated in alphabetical order are **prepended to the front of `open` keeping their alphabetical order** so the alphabetically first child is popped next.',
          '- **Completeness:** **Tree-Search:** No (can follow infinite branches or loops). **Graph-Search:** Yes, on **finite** state spaces.',
          '- **Optimality:** No (returns the first goal encountered regardless of depth or cost).',
          '- **Time complexity:** $O(b^m)$, where $m$ is maximum path length.',
          '- **Space complexity:** **Tree-Search:** $O(bm)$ (linear — stores only the current root-to-leaf path plus unexpanded siblings). **Graph-Search:** Exponential (similar to BFS), because `explored` retains all visited states.',
          '',
          '**4. Depth-Limited Search (DLS — Slides 67–70):**',
          '- Imposes a fixed depth cutoff $l$ on DFS: nodes at depth $l$ are **explored and goal-tested, but NOT expanded** (`if node.DEPTH < l` then expand).',
          '- Eliminates infinite paths, but is **incomplete if $l < d$** and **non-optimal even if $l > d$**.',
          '- **Complexity (Tree-Search):** Time $O(b^l)$, Space $O(bl)$.',
          '- Choosing $l$ requires domain knowledge (e.g., Romania has $20$ cities, so $l = 19$ suffices for simple paths).',
          '- **Two return failures in Recursive DLS:** distinguishes **`cutoff`** (depth limit hit without finding a goal) from **`failure`** (entire search tree exhausted with no solution).',
          '',
          '**5. Iterative Deepening Depth-First Search (IDS — Slides 71–73):**',
          '- Calls `Depth-Limited-Search(limit)` for `limit = 0, 1, 2, ...` until `result ≠ cutoff`, halting at $l = d$.',
          '- Combines **BFS completeness and optimality** (for equal step costs / non-decreasing path cost with depth) with **DFS linear space $O(bd)$**.',
          '- Although upper levels are regenerated, the bottom level $d$ dominates exponentially, so overhead is small: for $b = 10, d = 5$, $N(\\text{IDS}) = 123{,}450$ vs. $N(\\text{BFS}) = 111{,}110$ (only $\\approx 11\\%$ extra nodes).',
        ].join('\n'),
        formulas: [
          {
            name: 'Worst-Case Nodes Generated by IDS vs. BFS',
            latex: 'N(\\text{IDS}) = d\\cdot b + (d-1)b^2 + \\dots + (1)b^d = O(b^d)',
            meaning:
              'Depth-$1$ nodes are generated $d$ times, depth-$2$ nodes $(d-1)$ times, and depth-$d$ nodes only once; compare with $N(\\text{BFS}) = b + b^2 + \\dots + b^d$.',
          },
        ],
        algorithm: {
          name: 'Recursive Depth-Limited Search & IDS (Lesson 2, Slides 70–71)',
          steps: [
            '**IDS outer loop:** For `depth = 0, 1, 2, ...` call `result ← Depth-Limited-Search(depth)`; if `result ≠ cutoff` return `result`.',
            '**DLS entry:** Return `Recursive-DLS(CreateNode(Initial-State), limit)`.',
            '**Goal & limit check:** In `Recursive-DLS(node, limit)`, if `GoalTest(node.STATE)` return `RecoverPath(node)`; else if `limit = 0` return `cutoff`.',
            '**Recursion:** Set `cutoff_occurred ← false` and `successors ← Expand(node)`.',
            'For each `successor` in `successors`: call `result ← Recursive-DLS(successor, limit - 1)`. If `result = cutoff` set `cutoff_occurred ← true`; else if `result ≠ failure` return `result`.',
            'After all children finish: if `cutoff_occurred` return `cutoff`, else return `failure`.',
          ],
        },
        examTips: [
          'In DLS, a node at depth $l$ IS explored and goal-tested (so if it is a goal, DLS succeeds!), but it is NOT expanded.',
          'Do not confuse DFS Tree-Search space ($O(bm)$, linear) with DFS Graph-Search space (exponential, because `explored` grows with visited states).',
        ],
      },
      {
        id: 'u2-comparison',
        title: 'Complexity Parameters & Uninformed Search Summary',
        content: [
          'Unlike explicit graph algorithms measured in $|V| + |E|$, AI state spaces are implicit and evaluated by **4 criteria**: **Completeness**, **Optimality**, **Time complexity**, and **Space complexity**.',
          '',
          '**Standard Complexity Parameters (Slide 52):**',
          '- $b$: **Branching factor** (maximum number of successors of any node).',
          '- $d$: **Depth** of the shallowest goal node.',
          '- $m$: **Maximum length** of any path in the state space (may be $\\infty$).',
          '- $C^*$: **Optimal solution cost** (for UCS).',
          '- $\\epsilon > 0$: **Minimum step cost** (for UCS).',
        ].join('\n'),
        table: {
          caption: 'Complete Summary of Uninformed Search Strategies (Lesson 2)',
          headers: ['Strategy', '`open` Structure', 'Complete?', 'Optimal?', 'Time', 'Space'],
          rows: [
            ['**BFS**', 'FIFO queue', 'Yes (finite $b$)', 'Only if equal step costs (non-decreasing with depth)', '$O(b^{d+1})$ (gen-test: $O(b^d)$)', '$O(b^{d+1})$'],
            ['**UCS**', 'Priority queue by $g(n)$', 'Yes (step cost $\\ge \\epsilon > 0$)', 'Yes', '$O(b^{1+\\lfloor C^*/\\epsilon \\rfloor})$', '$O(b^{1+\\lfloor C^*/\\epsilon \\rfloor})$'],
            ['**DFS**', 'LIFO stack', 'Tree: No; Graph: Yes (finite space)', 'No', '$O(b^m)$', 'Tree: $O(bm)$; Graph: exponential'],
            ['**DLS**', 'LIFO / Recursive', 'Only if $l \\ge d$', 'No (even if $l > d$)', '$O(b^l)$', 'Tree: $O(bl)$'],
            ['**IDS**', 'Repeated DLS ($l=0,1,\\dots$)', 'Yes (finite $b$)', 'Only if equal step costs (non-decreasing with depth)', '$O(b^d)$', '$O(bd)$'],
          ],
        },
        examTips: [
          'When an exam asks which uninformed algorithm to choose for a large state space with unknown depth and unit step costs, **IDS** is the preferred choice (complete, optimal, linear memory $O(bd)$).',
          'When step costs vary and are strictly positive ($\\ge \\epsilon > 0$), **UCS** is required for optimality.',
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 3: HEURISTIC SEARCH (INFORMED SEARCH)
  // =========================================================================
  {
    id: 'unit-3',
    number: 3,
    title: 'Heuristic Search (Informed Search)',
    shortTitle: 'Heuristic Search',
    sourceFile: 'Lesson03-HeuristicSearch-EN-2627.pdf',
    summary:
      'Problem-specific heuristic functions $h(n)$, Greedy Best-First Search, $A^*$ search, admissibility vs. consistency (monotonicity), $A^*$ Graph-Search without and with node reopening, heuristic design via relaxed problems, dominance, effective branching factor $b^*$, pattern databases, and the unifying view of search.',
    keyConventions: [
      '**Mandatory Goal Heuristic:** For any goal node $n$, $h(n) = 0$.',
      '**Extraction-Time Goal Test Still Applies:** Generating a goal node only inserts it into `open`; GBFS and $A^*$ terminate ONLY when a goal node is **extracted** as the minimum-$h$ or minimum-$f$ node (e.g., in Romania, $A^*$ generates `Bucharest (450)` from `Fagaras`, keeps searching, expands `Pitesti (417)`, and later extracts `Bucharest (418)`).',
      '**Three Optimality Regimes for** $A^*$ **(CRITICAL 2026/2027 Course Distinction):** (1) **Tree-Search** $A^*$: admissibility ($h(n) \\le h^*(n)$) is sufficient. (2) **Graph-Search** $A^*$ **WITHOUT reopening:** admissibility is NOT sufficient; **consistency** ($h(n) \\le c(n,a,n\') + h(n\')$) is required. (3) **Graph-Search** $A^*$ **WITH node reopening** (Slides 43–44, storing `BestCost(s, explored)`): **admissibility alone IS sufficient** on finite graphs with non-negative costs; consistency prevents redundant re-expansions.',
      '**Tie-Breaking:** Default tie-breaker for equal $h(n)$ or $f(n)$ is the **oldest node** (smallest generation number), unless a problem explicitly overrides it (e.g., Lesson 3 Pancake example breaks ties in favor of the **more recently created** node).',
      '**Syllabus Scope:** Memory-bounded heuristic algorithms (`IDA*`, `RBFS`, `SMA*`) and Chebyshev distance are NOT covered in Lesson 3.',
    ],
    sections: [
      {
        id: 'u3-heuristics-gbfs',
        title: 'Heuristics, Evaluation Functions & Greedy Best-First Search',
        content: [
          '**Informed (heuristic) search** uses problem-specific knowledge beyond the problem definition to estimate which open node is most promising.',
          '',
          '**Heuristic Function $h(n)$:**',
          '- Estimates the cost of the cheapest path from `node.STATE` to a goal state.',
          '- **Mandatory constraint:** If $n$ is a goal node, $h(n) = 0$.',
          '- **Examples:** Straight-line (Euclidean) distance on a map; distance divided by maximum speed (when minimizing travel time); exact optimal cost of a relaxed (less constrained) version of the problem.',
          '- **General properties (Slide 10):** A heuristic usually improves efficiency in the **average case**, does **not** guarantee worst-case improvement, and by itself does **not** guarantee completeness or optimality.',
          '',
          '**Greedy Best-First Search (GBFS — Slides 13–21):**',
          '- Uses evaluation function $f(n) = h(n)$: always extracts the open node that appears closest to the goal (locally optimal / "greedy" choice).',
          '- Implemented identically to UCS, ordering the priority queue `open` by ascending $h(n)$.',
          '- **Romania example (Arad $\\to$ Bucharest):** Expands `Arad (366)` $\\to$ `Sibiu (253)` $\\to$ `Fagaras (176)` $\\to$ `Bucharest (0)`. Returns `Arad–Sibiu–Fagaras–Bucharest` with cost $140 + 99 + 211 = 450$ — **suboptimal** (true optimal via `Rimnicu Vilcea–Pitesti` is $418$).',
          '- **Properties (Slide 21):**',
          '  - **Completeness:** **Tree-Search:** No (can oscillate infinitely, e.g., `Iasi → Neamt → Iasi → ...`, or enter dead ends). **Graph-Search:** Yes, on a finite state space.',
          '  - **Optimality:** No.',
          '  - **Time & Space complexity:** $O(b^m)$ worst case (retains all nodes in memory; dramatically faster in practice with a good heuristic).',
        ].join('\n'),
        formulas: [
          {
            name: 'Greedy Best-First Evaluation Function',
            latex: 'f(n) = h(n), \\qquad h(G) = 0 \\text{ for any goal } G',
            meaning:
              'Orders the frontier solely by estimated remaining cost $h(n)$, ignoring the path cost $g(n)$ already incurred.',
          },
        ],
        examTips: [
          'Always check whether a problem asks for Tree-Search or Graph-Search GBFS: without `explored`, GBFS is incomplete even on finite graphs with cycles.',
        ],
      },
      {
        id: 'u3-astar-admissibility',
        title: 'A* Search & Admissibility (Tree-Search Optimality)',
        content: [
          '$A^*$ search avoids expanding already-expensive paths by combining the actual path cost $g(n)$ from the root with the heuristic estimate $h(n)$ to the goal: $f(n) = g(n) + h(n)$, which estimates the total cost of the cheapest solution passing through $n$.',
          '',
          '**Romania Trace (Arad $\\to$ Bucharest, Slides 27–33):**',
          '1. Expand `Arad` ($0 + 366 = 366$) $\\to$ `Zerind (449)`, `Timisoara (447)`, `Sibiu (393)`.',
          '2. Expand `Sibiu` ($393$) $\\to$ `Arad (646)`, `Oradea (671)`, `Fagaras (415)`, `Rimnicu Vilcea (413)`.',
          '3. Expand `Rimnicu Vilcea` ($413$) $\\to$ `Craiova (526)`, `Pitesti (417)`, `Sibiu (553)`.',
          '4. Expand `Fagaras` ($415$) $\\to$ `Sibiu (591)`, `Bucharest (450)`. (Does NOT stop! `Bucharest (450)` is only generated, while `Pitesti (417)` has smaller $f$.)',
          '5. Expand `Pitesti` ($417$) $\\to$ `Bucharest (418)`, `Craiova (615)`, `Rimnicu (607)`.',
          '6. Extract `Bucharest` ($418 < 450$) $\\to$ **Goal! Optimal path found (`Arad–Sibiu–Rimnicu–Pitesti–Bucharest`, cost $418$).**',
          '',
          '**Theorem — Optimality of Tree-Search** $A^*$ **(Slide 37):**',
          'If $h(n)$ is **admissible**, then Tree-Search $A^*$ is optimal.',
          '- **Proof sketch:** Let $G$ be an optimal goal ($g(G) = C^*$) and $G_{\\text{SO}}$ be a suboptimal goal in `open` ($g(G_{\\text{SO}}) > C^*$). Since $h(G_{\\text{SO}}) = 0$, we have $f(G_{\\text{SO}}) = g(G_{\\text{SO}}) > C^*$. For every node $n$ on the optimal path to $G$, admissibility gives $f(n) = g(n) + h(n) \\le g(n) + h^*(n) = C^* < f(G_{\\text{SO}})$. Hence every node on the optimal path (including $G$) is extracted before $G_{\\text{SO}}$.',
          '',
          '**Properties of Tree-Search** $A^*$ **with Admissible $h$ (Slide 38):**',
          '- **Complete:** Yes, unless infinitely many nodes satisfy $f(n) \\le C^*$ (e.g., non-positive step costs or infinite branching factor).',
          '- **Optimal:** Yes. Expands **all** nodes with $f(n) < C^*$, **some** nodes with $f(n) = C^*$, and **no** nodes with $f(n) > C^*$ (**pruning**).',
          '- **Time:** Exponential in $[\\text{relative error in } h \\times \\text{solution length}]$.',
          '- **Space:** Keeps all generated nodes in memory (exponential — primary practical limitation).',
        ].join('\n'),
        formulas: [
          {
            name: 'A* Evaluation Function',
            latex: 'f(n) = g(n) + h(n)',
            meaning:
              'Sum of true cost $g(n)$ from root to $n$ and estimated remaining cost $h(n)$ from $n$ to a goal.',
          },
          {
            name: 'Admissibility Condition',
            latex: '\\forall n, \\quad h(n) \\le h^*(n)',
            meaning:
              '$h(n)$ is optimistic: it never overestimates the true optimal remaining cost $h^*(n)$ from $n$ to a goal.',
          },
        ],
        examTips: [
          'Warning (Slide 37): Admissibility guarantees optimality for **Tree-Search** $A^*$, NOT for **Graph-Search** $A^*$ **without reopening**!',
          'When checking admissibility on an exam graph, verify $h(n) \\le h^*(n)$ for EVERY single node $n$ (not just the start node) and verify $h(G) = 0$.',
        ],
      },
      {
        id: 'u3-consistency-reopening',
        title: 'Consistency (Monotonicity) & A* Graph-Search (With vs. Without Reopening)',
        content: [
          '**Consistency (Monotonicity — Slides 39–42):**',
          'A heuristic $h$ is **consistent** if, for every node $n$ and every successor $n\'$ reached by action $a$ with step cost $c(n, a, n\')$, the triangle inequality holds: $h(n) \\le c(n, a, n\') + h(n\')$.',
          '',
          '**Key Consequences of Consistency:**',
          '1. **$f(n)$ is non-decreasing along every path:** $f(n\') = g(n) + c(n, a, n\') + h(n\') \\ge g(n) + h(n) = f(n)$.',
          '2. **Consistency $\\implies$ Admissibility** (given $h(G) = 0$). The converse is **false** — an admissible heuristic need not be consistent.',
          '3. **Monotonic expansions & $f$-contours:** Expanded nodes appear in non-decreasing order of $f(n)$, sweeping out nested **$f$-contours** stretched toward the goal (unlike UCS\'s concentric circles of equal $g$).',
          '4. **First-expansion optimality:** When a state is expanded for the first time under a consistent heuristic, it is guaranteed to have been reached via its lowest possible $g(n)$. Therefore, **Graph-Search** $A^*$ **without reopening is optimal** when $h$ is consistent.',
          '',
          '$A^*$ **Graph-Search WITHOUT vs. WITH Node Reopening (Slides 43–44):**',
          '- **Without reopening (Lesson 2 `Graph-Search`):** Once `node.STATE` is added to `explored`, later paths to that state are discarded. Optimal iff $h$ is **consistent**; an admissible-but-inconsistent heuristic can reach an intermediate state via a worse $g$, close it, and miss the optimal solution.',
          '- **With node reopening (Lesson 3, Slides 43–44):** `explored` stores a map `State → BestCost` recording the best path cost $g_{\\text{best}}(s)$ at which $s$ was previously expanded. If the same state is later extracted with a strictly lower path cost `node.PATH-COST < BestCost(node.STATE, explored)`, the state is **reopened** (expanded again) and `BestCost` is updated.',
          '- **Result (Slides 43 & 53):** With node reopening on a finite graph with non-negative action costs, **admissibility alone IS sufficient for optimality**. Consistency is no longer required for optimality, though it remains valuable because it prevents costly re-expansions.',
        ].join('\n'),
        formulas: [
          {
            name: 'Consistency (Triangle Inequality)',
            latex: 'h(n) \\le c(n, a, n\') + h(n\')',
            meaning:
              'For every transition $n \\xrightarrow{a} n\'$, the heuristic drop cannot exceed the actual step cost $c(n, a, n\')$.',
          },
          {
            name: 'Non-Decreasing f Along Paths',
            latex: 'f(n\') = g(n\') + h(n\') = g(n) + c(n, a, n\') + h(n\') \\ge g(n) + h(n) = f(n)',
            meaning:
              'Direct algebraic consequence of consistency ensuring monotonic $f$-contours.',
          },
        ],
        algorithm: {
          name: 'A*-Graph-Search with Node Reopening (Lesson 3, Slide 44)',
          steps: [
            'Initialize `open ← CreateNode(Initial-State)` (priority queue ordered by $f(n) = g(n) + h(n)$) and `explored ← ∅` (dictionary mapping `State → BestCost`).',
            'While `open ≠ ∅`: execute `node ← Extract(open)` (minimum $f$, ties broken by oldest node).',
            'Check `if node.STATE ∉ explored or node.PATH-COST < BestCost(node.STATE, explored)`: if neither holds, discard `node` and continue.',
            'Evaluate `if TestGoal(node.STATE)`: if true, return `RecoverPath(node)`.',
            'Call `successors ← Expand(node)` and insert every `successor` into `open`.',
            'Record `Update(explored, node.STATE, node.PATH-COST)` so future arrivals compare against the new best cost.',
            'If `open` becomes empty, return `failure`.',
          ],
        },
        table: {
          caption: 'A* Optimality Requirements Across the Three Implementations',
          headers: ['Variant', 'Sufficient Condition for Optimality', 'Behavior with Admissible, Inconsistent $h$'],
          rows: [
            ['**Tree-Search** $A^*$', 'Admissible $h$', 'Optimal (may expand repeated states)'],
            ['**Graph-Search** $A^*$ **(no reopening)**', 'Consistent $h$', 'NOT guaranteed optimal (first arrival may be suboptimal and block better path)'],
            ['**Graph-Search** $A^*$ **(with reopening)**', 'Admissible $h$ (finite graph, $c \\ge 0$)', 'Optimal, but may reopen and re-expand states'],
          ],
        },
        examTips: [
          'To check consistency on a directed or undirected graph, test $h(u) \\le c(u, v) + h(v)$ for **every directed edge $(u, v)$** (for undirected edges, check BOTH directions: $|h(u) - h(v)| \\le c(u, v)$!).',
          'A single violated edge makes $h$ inconsistent, even if $h$ is still admissible.',
        ],
      },
      {
        id: 'u3-heuristic-design',
        title: 'Designing & Evaluating Heuristics: Relaxed Problems, Dominance & Pattern Databases',
        content: [
          '**8-Puzzle Benchmark (Slide 46):**',
          '- Average solution depth $\\approx 22$, branching factor $b \\approx 3$ (exhaustive tree $\\approx 3^{22} \\approx 3.1 \\times 10^{10}$).',
          '- Total reachable states: $9!/2 = 181{,}440$ (only half of $9!$ permutations are reachable; 15-puzzle has $\\approx 10^{13}$ states).',
          '- **Two classic admissible heuristics:**',
          '  - $h_1(n)$: **Number of misplaced numbered tiles** (standard definition excludes the blank — always check problem statements for overrides, e.g., Lesson 3 Ex. 2 includes the gap).',
          '  - $h_2(n)$: **Sum of Manhattan distances** of numbered tiles to their goal coordinates (excluding the blank).',
          '',
          '**Relaxed Problems (Slide 49):**',
          '- A **relaxed problem** removes restrictions on the legal actions.',
          '- **Key principle:** The exact optimal solution cost of a relaxed problem is guaranteed to be an **admissible (and consistent) heuristic** for the original problem.',
          '- For the 8-puzzle: $h_1$ is the exact cost when any tile can jump to **any** square; $h_2$ is the exact cost when any tile can slide to **any adjacent** square (even if occupied).',
          '',
          '**Dominance (Slide 49):**',
          '- Between two admissible heuristics $h_1, h_2$, **$h_2$ dominates $h_1$** iff $\\forall n,\\ h_2(n) \\ge h_1(n)$ (e.g., Manhattan distance dominates misplaced tiles).',
          '- Every node expanded by $A^*(h_2)$ (with $f < C^*$) is also expanded by $A^*(h_1)$, so $h_2$ is at least as efficient in node expansions.',
          '- **Computation trade-off (Slides 49 & 53):** A dominating heuristic expands fewer nodes, but may cost more CPU time per node; in practice, if an admissible heuristic is too expensive, sacrificing admissibility may run faster.',
          '',
          '**Effective Branching Factor** $b^*$ **(Slide 48):**',
          '- Experimental metric: if $A^*$ generates $N$ nodes to solve an instance at depth $d$, $b^*$ is the uniform branching factor of a depth-$d$ tree with $N + 1$ nodes. Example: $d = 5, N = 52 \\implies b^* = 1.92$. A strong heuristic achieves $b^*$ **close to $1$**.',
          '',
          '**Pattern Databases (Slide 50):**',
          '- Solve a **sub-problem** (e.g., only tiles `{1, 2, 3, 4}` in the 8-puzzle, treating other tiles as wildcards) and precompute exact optimal costs in a lookup table.',
          '- Lookup values form an admissible heuristic; multiple sub-problems can be combined (via $\\max$, or summed if disjoint), reducing 15-puzzle nodes by $\\approx 1000\\times$.',
        ].join('\n'),
        formulas: [
          {
            name: 'Manhattan Distance Heuristic (8-Puzzle)',
            latex: 'h_2(n) = \\sum_{i=1}^{8} \\left( |x_i - x_i^{\\text{goal}}| + |y_i - y_i^{\\text{goal}}| \\right)',
            meaning:
              'Sum of horizontal and vertical grid displacements of each numbered tile $i$ from its goal position.',
          },
          {
            name: 'Effective Branching Factor b*',
            latex: 'N + 1 = 1 + b^* + (b^*)^2 + \\dots + (b^*)^d',
            meaning:
              'Relates total generated nodes $N$ and solution depth $d$ to the effective branching factor $b^*$ (closer to $1$ means a stronger heuristic).',
          },
          {
            name: 'Heuristic Dominance',
            latex: 'h_2 \\text{ dominates } h_1 \\iff \\forall n,\\quad h_2(n) \\ge h_1(n)',
            meaning:
              'Assuming both $h_1$ and $h_2$ are admissible, $h_2$ is more informed and never expands strictly more nodes with $f(n) < C^*$ than $h_1$.',
          },
        ],
        table: {
          caption: '8-Puzzle Benchmark: Generated Nodes N and Effective Branching Factor b* (Slide 48)',
          headers: ['Depth $d$', 'IDS ($N$ / $b^*$)', '$A^*$ with $h_1$ ($N$ / $b^*$)', '$A^*$ with $h_2$ ($N$ / $b^*$)'],
          rows: [
            ['$d = 2$', '$10$ / $2.45$', '$6$ / $1.69$', '$6$ / $1.79$'],
            ['$d = 12$', '$3{,}644{,}035$ / $2.78$', '$227$ / $1.42$', '$73$ / $1.24$'],
            ['$d = 24$', '—', '$39{,}135$ / $1.48$', '$1{,}641$ / $1.26$'],
          ],
        },
        examTips: [
          'If two admissible heuristics $h_1, h_2$ do not dominate each other everywhere, $h(n) = \\max(h_1(n), h_2(n))$ is still admissible and dominates both.',
          'Always check whether an 8-puzzle exam question counts the blank tile in $h_1$ or excludes it (standard excludes blank, but Lesson 3 Ex. 2 explicitly includes it).',
        ],
      },
      {
        id: 'u3-unifying-view',
        title: 'Unifying View of Search Strategies & Romania Reference Data',
        content: [
          'All five core search algorithms from Units 2 and 3 share the same generic best-first search loop and differ only in the evaluation function $f(n)$ used to prioritize `open` (Lesson 3, Slide 52).',
          '',
          '**Romania Straight-Line Distances to Bucharest ($h_{\\text{SLD}}$, Slides 15–16):**',
          '- Arad `366`, Bucharest `0`, Craiova `160`, Drobeta `242`, Eforie `161`, Fagaras `176`, Giurgiu `77`, Hirsova `151`, Iasi `226`, Lugoj `244`, Mehadia `241`, Neamt `234`, Oradea `380`, Pitesti `100`, Rimnicu Vilcea `193`, Sibiu `253`, Timisoara `329`, Urziceni `80`, Vaslui `199`, Zerind `374`.',
          '',
          '**Key Romania Road Costs:**',
          '- Arad–Zerind `75`, Arad–Timisoara `118`, Arad–Sibiu `140`, Zerind–Oradea `71`, Oradea–Sibiu `151`, Sibiu–Fagaras `99`, Sibiu–Rimnicu Vilcea `80`, Fagaras–Bucharest `211`, Rimnicu Vilcea–Pitesti `97`, Rimnicu Vilcea–Craiova `146`, Pitesti–Bucharest `101`, Pitesti–Craiova `138`, Timisoara–Lugoj `111`, Lugoj–Mehadia `70`, Mehadia–Drobeta `75`, Drobeta–Craiova `120`, Bucharest–Giurgiu `90`, Bucharest–Urziceni `85`, Urziceni–Hirsova `98`, Hirsova–Eforie `86`, Urziceni–Vaslui `142`, Vaslui–Iasi `92`, Iasi–Neamt `87`.',
        ].join('\n'),
        table: {
          caption: 'Unifying Evaluation Function View of Search Algorithms (Lesson 3, Slide 52)',
          headers: ['Algorithm', 'Evaluation Function $f(n)$', 'Informed?'],
          rows: [
            ['**Breadth-First Search (BFS)**', '$f(n) = \\text{depth}(n)$', 'Uninformed'],
            ['**Depth-First Search (DFS)**', '$f(n) = \\text{inverse}(\\text{depth}(n))$ (i.e., $-\\text{depth}(n)$)', 'Uninformed'],
            ['**Uniform-Cost Search (UCS)**', '$f(n) = g(n)$', 'Uninformed'],
            ['**Greedy Best-First Search (GBFS)**', '$f(n) = h(n)$', 'Informed'],
            ['$A^*$ **Search**', '$f(n) = g(n) + h(n)$', 'Informed'],
          ],
        },
        examTips: [
          'Note that UCS is simply $A^*$ with the trivial admissible heuristic $h(n) = 0$ everywhere.',
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 4: ADVERSARIAL SEARCH
  // =========================================================================
  {
    id: 'unit-4',
    number: 4,
    title: 'Adversarial Search',
    shortTitle: 'Adversarial Search',
    sourceFile: 'Lesson04-AdversarialSearch-EN-2627.pdf',
    summary:
      'Formal 2-player zero-sum game trees, Minimax and multiplayer vector extensions, Alpha-Beta pruning with exact UCLM non-strict cutoff rules, real-time heuristic cutoff search (H-Minimax, Eval, horizon effect, forward pruning), stochastic games with ExpectiMinimax, and Monte Carlo Tree Search (MCTS / UCT).',
    keyConventions: [
      '**Non-Strict Alpha-Beta Pruning (`α ≥ β` / `β ≤ α`) (CRITICAL):** Both `Alpha-Beta-Search` (Slide 33) and `Alpha-Beta-CutOff-Search` (Slide 49) update $\\alpha \\leftarrow \\max(\\alpha, v)$ (at MAX) or $\\beta \\leftarrow \\min(\\beta, v)$ (at MIN) **first**, and then prune whenever **`α ≥ β`** (equivalently `β ≤ α`). **Equal bounds (`α = β`) DO trigger pruning!**',
      '**Initial Call & Depth Indexing:** Standard `Alpha-Beta-Search` starts with `Max-Value(state, -∞, +∞)`. In `Alpha-Beta-CutOff-Search` (Slide 49), the root call starts at **`depth = 1`** (`Max-Value(state, -∞, +∞, 1)`).',
      '**Ply Definition:** One **ply** is one half-move (a single move by either MAX or MIN).',
      '**ExpectiMinimax Scale Sensitivity ("Values matter"):** Unlike deterministic Minimax (where any strictly monotonic transformation of terminal utilities preserves the optimal move), non-linear monotonic transformations **CAN change the optimal move** in ExpectiMinimax — only positive affine transformations $aU + b$ ($a > 0$) preserve decisions.',
      '**MCTS (2026/2027 Appendix):** Uses 4 phases (Selection via UCT, Expansion, Simulation/Evaluation, Backpropagation); unvisited children ($N(v)=0$) always take priority; the final action after the budget expires is normally the **most visited child** of the root.',
      '**Syllabus Scope:** Quiescence search, transposition tables, and killer heuristics are NOT covered in the 2026/2027 Unit 4 slides.',
    ],
    sections: [
      {
        id: 'u4-games',
        title: 'Game Taxonomy & Formal Definition',
        content: [
          'Adversarial search models competitive multi-agent environments where an opponent actively tries to worsen our outcome. Classical AI games focus on **deterministic, turn-taking, 2-player, zero-sum (constant-sum), perfect-information** games.',
          '',
          '**Formal 6-Component Definition of a Deterministic 2-Player Game (Slide 10):**',
          '1. $S_0$: **Initial state** (starting board/configuration).',
          '2. $\\text{Player}(s)$: Specifies which player moves in state $s$ ($\\text{MAX}$ or $\\text{MIN}$; $\\text{MAX}$ moves first).',
          '3. $\\text{Actions}(s)$: Set of legal moves in state $s$.',
          '4. $\\text{Result}(s, a)$: Transition model returning the state resulting from move $a$ in state $s$.',
          '5. $\\text{Terminal-Test}(s)$: True iff the game has ended (terminal state).',
          '6. $\\text{Utility}(s, p)$: Final numeric payoff for player $p$ in terminal state $s$ (written simply $\\text{Utility}(s)$ from MAX\'s viewpoint in 2-player zero-sum games, where terminal payoffs sum to a constant, e.g., $+1 / 0 / -1$).',
          '',
          '**Key Terminology:**',
          '- **Ply (Slide 17):** One half-move (a single move by either MAX or MIN).',
          '- **Game tree vs. Search tree (Slide 12):** The full game tree is theoretical (Tic-Tac-Toe has $9! = 362{,}880$ terminal paths; Chess has $>10^{40}$ nodes). A **search tree** is superimposed on the game tree to explore only the nodes needed to pick a move.',
          '- **Contingent / Optimal strategy (Slide 15):** Specifies a response for every possible opponent move; an **optimal strategy** yields an outcome at least as good as any other strategy against an infallible (optimal) opponent.',
        ].join('\n'),
        table: {
          caption: 'Game Classification Matrix (Lesson 4, Slide 8)',
          headers: ['Information', 'Deterministic', 'Chance (Non-Deterministic)'],
          rows: [
            ['**Perfect Information** (fully observable)', 'Chess, Checkers, Go, Othello', 'Backgammon, Monopoly'],
            ['**Imperfect Information** (partially observable)', 'Battleship', 'Poker, Scrabble, Bridge'],
          ],
        },
        examTips: [
          'Slide 9 notes that **"constant-sum"** is a more accurate term than "zero-sum" (e.g., payoffs $\\{0, 1\\}$ summing to $1$ behave identically to $\\{-1, +1\\}$ summing to $0$).',
        ],
      },
      {
        id: 'u4-minimax',
        title: 'Minimax Algorithm & Multiplayer Extension',
        content: [
          '**Minimax** computes the optimal move for MAX under the assumption that MIN plays optimally to minimize MAX\'s utility. It traverses the game tree in **depth-first** order, backing up values from terminal leaves to the root.',
          '',
          '**Properties & Complexity (Slide 26):**',
          '- **Complete:** Yes, if the game tree is finite.',
          '- **Optimal:** Yes, **against an optimal opponent** (against a suboptimal opponent, another strategy might achieve an even higher payoff, though Minimax still guarantees at least the Minimax value).',
          '- **Time complexity:** $O(b^m)$, where $b$ is legal moves per state and $m$ is maximum game depth (e.g., Chess $b \\approx 35, m \\approx 100$).',
          '- **Space complexity:** $O(bm)$ if all child actions at a node are generated simultaneously, or $O(m)$ if generated one at a time.',
          '',
          '**Multiplayer Extension (Slides 24–25):**',
          '- Replace scalar utility with a **vector of utilities**, e.g., $\\langle v_A, v_B, v_C \\rangle$ for three players $A, B, C$.',
          '- At a node where player $p$ moves, $p$ selects the child whose backed-up vector maximizes $p$\'s own entry $v_p$, and propagates that **entire vector** upward.',
          '- In non-zero-sum multiplayer games, **alliances** can naturally emerge.',
        ].join('\n'),
        formulas: [
          {
            name: 'Recursive Minimax Value (Slide 19)',
            latex: '\\text{Minimax}(s) = \\begin{cases} \\text{Utility}(s) & \\text{if } \\text{Terminal-Test}(s) \\\\ \\max_{a \\in \\text{Actions}(s)} \\text{Minimax}(\\text{Result}(s, a)) & \\text{if } \\text{Player}(s) = \\text{MAX} \\\\ \\min_{a \\in \\text{Actions}(s)} \\text{Minimax}(\\text{Result}(s, a)) & \\text{if } \\text{Player}(s) = \\text{MIN} \\end{cases}',
            meaning:
              'MAX maximizes backed-up utility, MIN minimizes it, and terminal nodes evaluate directly to $\\text{Utility}(s)$.',
          },
        ],
        algorithm: {
          name: 'Minimax-Decision (Lesson 4, Slide 21)',
          steps: [
            '`Minimax-Decision(state)`: Compute $v \\leftarrow \\text{Max-Value}(state)$ and return the action $a \\in \\text{Actions}(state)$ achieving $\\text{Min-Value}(\\text{Result}(state, a)) = v$.',
            '`Max-Value(state)`: If `Terminal-Test(state)` return `Utility(state)`. Set $v \\leftarrow -\\infty$. For each $a \\in \\text{Actions}(state)$ set $v \\leftarrow \\max(v, \\text{Min-Value}(\\text{Result}(state, a)))$. Return $v$.',
            '`Min-Value(state)`: If `Terminal-Test(state)` return `Utility(state)`. Set $v \\leftarrow +\\infty$. For each $a \\in \\text{Actions}(state)$ set $v \\leftarrow \\min(v, \\text{Max-Value}(\\text{Result}(state, a)))$. Return $v$.',
          ],
        },
        examTips: [
          'In multiplayer game trees, ALWAYS propagate the **entire utility vector** $\\langle v_A, v_B, v_C \\rangle$ upward — never mix components from different children!',
        ],
      },
      {
        id: 'u4-alphabeta',
        title: 'Alpha-Beta Pruning',
        content: [
          '**Alpha-Beta pruning** computes the **exact same root value and optimal decision** as standard Minimax while pruning subtrees that cannot possibly influence the final decision.',
          '',
          '**Bound Parameters (Slide 32):**',
          '- $\\alpha$: Value of the best (**highest**) choice found so far for **MAX** along the path from the root. Initialized to $-\\infty$.',
          '- $\\beta$: Value of the best (**lowest**) choice found so far for **MIN** along the path from the root. Initialized to $+\\infty$.',
          '',
          '**CRITICAL Course Pruning Rule (Slide 33 & Slide 49):**',
          '- In `Max-Value`: after updating $v$ from a child, update $\\alpha \\leftarrow \\max(\\alpha, v)$, then prune **`if α ≥ β then return v`**.',
          '- In `Min-Value`: after updating $v$ from a child, update $\\beta \\leftarrow \\min(\\beta, v)$, then prune **`if α ≥ β then return v`** (equivalently `β ≤ α`).',
          '- Because $\\alpha$ (resp. $\\beta$) is updated immediately before the test, `α ≥ β` is mathematically identical to checking `v ≥ β` in MAX and `v ≤ α` in MIN (when entering with $\\alpha < \\beta$).',
          '- **Equal bounds DO prune:** if $\\alpha = \\beta$, remaining siblings cannot strictly improve the already-guaranteed bound, so they are pruned.',
          '',
          '**Move Ordering & Complexity (Slide 44):**',
          '- Pruning does not alter the optimal decision, but **move ordering** strongly affects how much gets pruned.',
          '- **Worst-case ordering:** No pruning at all — $O(b^m)$.',
          '- **Best-case (perfect) ordering:** Best moves for MAX and MIN examined first — time drops to $O(b^{m/2})$, reducing the effective branching factor from $b$ to $\\sqrt{b}$ and **doubling the searchable depth** for the same computational budget.',
        ].join('\n'),
        formulas: [
          {
            name: 'Alpha-Beta Pruning Condition (Non-Strict)',
            latex: '\\alpha \\ge \\beta \\quad (\\text{equivalently } v \\ge \\beta \\text{ at MAX, } v \\le \\alpha \\text{ at MIN})',
            meaning:
              'Triggers an immediate cutoff whenever the interval $(\\alpha, \\beta)$ closes or inverts, including equality $\\alpha = \\beta$.',
          },
          {
            name: 'Best-Case Alpha-Beta Complexity',
            latex: 'O(b^{m/2}) = O\\!\\left((\\sqrt{b})^m\\right)',
            meaning:
              'With perfect move ordering, the effective branching factor drops from $b$ to $\\sqrt{b}$, doubling lookahead depth.',
          },
        ],
        algorithm: {
          name: 'Alpha-Beta-Search (Lesson 4, Slide 33)',
          steps: [
            '`Alpha-Beta-Search(state)`: Call $v \\leftarrow \\text{Max-Value}(state, -\\infty, +\\infty)$ and return the action in `Actions(state)` with value $v$.',
            '`Max-Value(state, α, β)`: If `Terminal-Test(state)` return `Utility(state)`. Set $v \\leftarrow -\\infty$.',
            'For each $a \\in \\text{Actions}(state)$: set $v \\leftarrow \\max(v, \\text{Min-Value}(\\text{Result}(state, a), \\alpha, \\beta))$; set $\\alpha \\leftarrow \\max(\\alpha, v)$; **`if α ≥ β then return v`** (prune remaining siblings). After loop, return $v$.',
            '`Min-Value(state, α, β)`: If `Terminal-Test(state)` return `Utility(state)`. Set $v \\leftarrow +\\infty$.',
            'For each $a \\in \\text{Actions}(state)$: set $v \\leftarrow \\min(v, \\text{Max-Value}(\\text{Result}(state, a), \\alpha, \\beta))$; set $\\beta \\leftarrow \\min(\\beta, v)$; **`if α ≥ β then return v`** (prune remaining siblings). After loop, return $v$.',
          ],
        },
        examTips: [
          'At a MAX node, ONLY $\\alpha$ is updated; at a MIN node, ONLY $\\beta$ is updated. Both $\\alpha$ and $\\beta$ are passed downward by value to children (changes in a child do NOT directly overwrite parent $\\alpha, \\beta$ — only the returned value $v$ updates the parent!).',
          'Never forget **equal-bound pruning**: if a MIN node receives $v = 3$ while inherited $\\alpha = 3$, then $\\beta$ becomes $3$, $\\alpha \\ge \\beta$ ($3 \\ge 3$) holds, and remaining children ARE pruned!',
        ],
      },
      {
        id: 'u4-cutoff',
        title: 'Imperfect Real-Time Decisions: H-Minimax, Eval & Horizon Effect',
        content: [
          'Even with Alpha-Beta pruning, searching to terminal states is infeasible in real games like Chess. **Heuristic Minimax (H-Minimax)** stops search early using a depth-dependent `Cutoff-Test(s, d)` and estimates leaf positions with a heuristic evaluation function `Eval(s)`.',
          '',
          '**Design Requirements for `Eval(s)` (Slide 48):**',
          '1. Must order **terminal states** identically to the true `Utility(s)` function.',
          '2. Must be **fast** to compute.',
          '3. For non-terminal states, must be **strongly correlated** with the actual probability of winning.',
          '4. Commonly formulated as a **weighted linear function** of domain features $f_1(s), \\dots, f_n(s)$ (e.g., piece material counts and positional features in chess).',
          '',
          '**Real-Time Search Issues & Techniques (Slides 5, 50–51, 67):**',
          '- **Horizon effect (Slide 50):** An inevitable damaging event (e.g., losing a bishop in 6 ply) is pushed past the depth cutoff ("over the horizon") by stalling moves (e.g., sacrificial pawn checks), tricking `Eval(s)` into preferring a worse line.',
          '- **Forward pruning (Slide 51):** Immediately discards unpromising actions at a node without exploring them. Classic example: **Beam search** (at each ply, expand only the best $n$ moves). Saves time but can miss strong tactical sacrifices.',
          '- **Iterative deepening:** Paired with Alpha-Beta (e.g., Deep Blue) to provide an anytime best move under strict time budgets and improve move ordering across depths.',
        ].join('\n'),
        formulas: [
          {
            name: 'Heuristic Minimax with Cutoff (Slide 47)',
            latex: '\\text{H-Minimax}(s, d) = \\begin{cases} \\text{Eval}(s) & \\text{if } \\text{Cutoff-Test}(s, d) \\\\ \\max_{a \\in \\text{Actions}(s)} \\text{H-Minimax}(\\text{Result}(s, a), d + 1) & \\text{if } \\text{Player}(s) = \\text{MAX} \\\\ \\min_{a \\in \\text{Actions}(s)} \\text{H-Minimax}(\\text{Result}(s, a), d + 1) & \\text{if } \\text{Player}(s) = \\text{MIN} \\end{cases}',
            meaning:
              'Replaces `Terminal-Test` with `Cutoff-Test(s, d)` and `Utility(s)` with `Eval(s)`.',
          },
          {
            name: 'Weighted Linear Evaluation Function (Slide 48)',
            latex: '\\text{Eval}(s) = w_1 f_1(s) + w_2 f_2(s) + \\dots + w_n f_n(s) = \\sum_{i=1}^{n} w_i f_i(s)',
            meaning:
              'Linear combination of numeric board/state features $f_i(s)$ weighted by importance coefficients $w_i$.',
          },
        ],
        algorithm: {
          name: 'Alpha-Beta-CutOff-Search (Lesson 4, Slide 49)',
          steps: [
            '`Alpha-Beta-CutOff-Search(state)`: Call $v \\leftarrow \\text{Max-Value}(state, -\\infty, +\\infty, 1)$ (note: root starts at `depth = 1`) and return the action with value $v$.',
            '`Max-Value(state, α, β, depth)`: If `Cutoff-Test(state, depth)` return `Eval(state)`. Set $v \\leftarrow -\\infty$. For each $a \\in \\text{Actions}(state)$: $v \\leftarrow \\max(v, \\text{Min-Value}(\\text{Result}(state, a), \\alpha, \\beta, depth + 1))$; $\\alpha \\leftarrow \\max(\\alpha, v)$; `if α ≥ β then return v`. Return $v$.',
            '`Min-Value(state, α, β, depth)`: If `Cutoff-Test(state, depth)` return `Eval(state)`. Set $v \\leftarrow +\\infty$. For each $a \\in \\text{Actions}(state)$: $v \\leftarrow \\min(v, \\text{Max-Value}(\\text{Result}(state, a), \\alpha, \\beta, depth + 1))$; $\\beta \\leftarrow \\min(\\beta, v)$; `if β ≤ α then return v`. Return $v$.',
          ],
        },
        examTips: [
          'Distinguish **Alpha-Beta pruning** (exact, lossless: never changes the Minimax decision) from **Forward pruning / Beam search** (heuristic, lossy: can prune away the true optimal move).',
        ],
      },
      {
        id: 'u4-stochastic',
        title: 'Stochastic Games & ExpectiMinimax',
        content: [
          'Games involving dice, card draws, or random events add **CHANCE** nodes alongside MAX and MIN nodes. At a CHANCE node, the value is the **expected value** (probability-weighted average) over all random outcomes $r$ with probability $P(r)$.',
          '',
          '**Key Properties & Pitfalls (Slides 57–59):**',
          '- **Scale sensitivity — "Values matter" (Slide 57):** In deterministic Minimax, any strictly monotonic (order-preserving) transformation of utilities preserves the optimal move. In **ExpectiMinimax**, a non-linear order-preserving transformation **CAN flip the optimal move**! Only positive affine transformations $aU + b$ ($a > 0$) preserve optimal choices.',
          '  - **Slide 57 counterexample:** Action $a_1$ leads to $(2, 3)$ and action $a_2$ leads to $(1, 4)$ with probabilities $(0.9, 0.1)$. Expected values: $a_1 = 0.9(2) + 0.1(3) = 2.1 > a_2 = 0.9(1) + 0.1(4) = 1.3$ (choose $a_1$). Apply order-preserving rescaling to $(20, 30)$ vs. $(1, 400)$: now $a_1 = 21 < a_2 = 40.9$ (decision flips to $a_2$!).',
          '- **Branching explosion & pruning (Slide 58):** Chance nodes multiply the branching factor (e.g., Backgammon has $21$ distinct dice rolls $\\times \\approx 20$ moves, so depth $4$ has $20 \\times (21 \\times 20)^3 \\approx 1.2 \\times 10^9$ nodes). Alpha-Beta pruning becomes far less effective (possible only if leaf utilities are strictly bounded).',
          '- **Imperfect information (Slide 59):** Partially observable games (Poker, Bridge, Battleship) require reasoning over **belief states** (probability distributions over hidden states).',
        ].join('\n'),
        formulas: [
          {
            name: 'ExpectiMinimax Recursive Value (Slide 55)',
            latex: '\\text{ExpectiMinimax}(s) = \\begin{cases} \\text{Utility}(s) & \\text{if } \\text{Terminal-Test}(s) \\\\ \\max_{a} \\text{ExpectiMinimax}(\\text{Result}(s, a)) & \\text{if } \\text{Player}(s) = \\text{MAX} \\\\ \\min_{a} \\text{ExpectiMinimax}(\\text{Result}(s, a)) & \\text{if } \\text{Player}(s) = \\text{MIN} \\\\ \\sum_{r} P(r)\\,\\text{ExpectiMinimax}(\\text{Result}(s, r)) & \\text{if } \\text{Player}(s) = \\text{CHANCE} \\end{cases}',
            meaning:
              'Extends Minimax with CHANCE nodes that compute the probability-weighted expectation over random outcomes $r$.',
          },
        ],
        examTips: [
          'Always double-check that the probabilities $P(r)$ leaving each CHANCE node sum to $1$.',
          'Remember: in ExpectiMinimax, evaluation functions must be proportional to expected utility (linearly calibrated), not merely rank-ordered!',
        ],
      },
      {
        id: 'u4-mcts',
        title: 'Monte Carlo Tree Search (MCTS) & UCT',
        content: [
          '**Motivation (Slide 63):** In games with massive branching factors and weak hand-crafted heuristics (e.g., Go has $200$–$250$ legal moves per position vs. $\\approx 35$ in Chess), fixed-depth Alpha-Beta search breaks down. **MCTS** estimates move quality via repeated simulated games (**playouts / rollouts**) or learned value networks, growing an **asymmetric search tree** focused on promising variations.',
          '',
          '**Node Statistics:** Each tree node $v$ stores its visit count $N(v)$ and total accumulated value (or wins) $Q(v)$.',
          '',
          '**UCT Selection Rule (Slide 65):**',
          '- Balances **exploitation** (high average return $Q(v)/N(v)$) against **exploration** (low visit count relative to parent visits).',
          '- **Unvisited children ($N(v) = 0$)** must ALWAYS receive priority before applying the UCT formula.',
          '- For rewards in $[0, 1]$, $C = \\sqrt{2}$ is the classical UCB1 exploration constant (tuned empirically in practice).',
          '',
          '**Decision & Convergence (Slides 64, 67):**',
          '- Once the time/iteration budget finishes, MCTS normally plays the **most visited child** of the root (more robust than highest raw average).',
          '- **Asymptotic convergence:** Under standard assumptions, UCT converges asymptotically to the optimal action.',
          '- **AlphaGo / AlphaZero (Slide 67):** Keep the exact same 4 MCTS phases, adding neural networks — a **policy network** guides selection/exploration and a **value network** replaces or augments random rollouts (AlphaZero uses a single dual-head neural network trained via self-play).',
        ].join('\n'),
        formulas: [
          {
            name: 'UCT Selection Formula (Slide 65)',
            latex: '\\text{UCT}(v) = \\underbrace{\\frac{Q(v)}{N(v)}}_{\\text{exploitation}} + C\\underbrace{\\sqrt{\\frac{\\ln N(\\text{parent}(v))}{N(v)}}}_{\\text{exploration}}',
            meaning:
              'Selects the child maximizing mean value plus an exploration bonus; $C = \\sqrt{2}$ is the standard UCB1 constant for $[0, 1]$ rewards. Unvisited nodes ($N(v) = 0$) are prioritized first.',
          },
        ],
        algorithm: {
          name: 'The Four Phases of MCTS (Lesson 4, Slides 64 & 66)',
          steps: [
            '**1. Selection:** Starting from the root, repeatedly move to the child maximizing $\\text{UCT}(v)$ (prioritizing any unvisited child with $N(v)=0$) until reaching a node that can be expanded (or is terminal).',
            '**2. Expansion:** Create and attach a new child node (initialized with $Q = 0, N = 0$) for an untried legal action.',
            '**3. Simulation (or Evaluation):** Estimate the new node by running a rollout (playout) to a terminal state, or by querying a learned value network.',
            '**4. Backpropagation:** Propagate the simulation result back along the selected path to the root, incrementing $N(v)$ and updating $Q(v)$ at every visited node.',
            '**Final Move:** Repeat phases 1–4 until computational budget expires; select the root action with the **largest visit count $N$**.',
          ],
        },
        table: {
          caption: 'Alpha-Beta Cutoff Search vs. MCTS (Lesson 4, Slide 67)',
          headers: ['Aspect', 'Alpha-Beta + Cutoff', 'MCTS (UCT)'],
          rows: [
            ['**Tree Shape**', 'Uniform depth (symmetric up to pruning)', 'Asymmetric (deep along promising lines)'],
            ['**Leaf Evaluation**', 'Hand-crafted heuristic `Eval(s)`', 'Random/policy rollouts or learned value network'],
            ['**Best Suited For**', 'Moderate $b$ with strong tactical `Eval(s)` (e.g., Chess)', 'Huge $b$ or hard-to-engineer `Eval(s)` (e.g., Go)'],
            ['**Anytime Property**', 'Via iterative deepening', 'Naturally anytime (stop after any iteration)'],
          ],
        },
        examTips: [
          'Remember all 4 MCTS phase names in exact order: **Selection $\\to$ Expansion $\\to$ Simulation (or Evaluation) $\\to$ Backpropagation**.',
          'Remember that UCT uses natural logarithm $\\ln$, prioritizes $N(v)=0$ children first, and picks the **most visited** root child at the end.',
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 5: MARKOV DECISION PROCESSES & REINFORCEMENT LEARNING
  // =========================================================================
  {
    id: 'unit-5',
    number: 5,
    title: 'Markov Decision Processes & Reinforcement Learning',
    shortTitle: 'MDPs & RL',
    sourceFile: 'Lesson05-ReinforcementLearning-EN-2627.pdf',
    summary:
      'Formal Markov Decision Processes, course-specific reward and terminal-state conventions, Bellman equations for $U^*$, $U^\\pi$, and $Q^*$, exact planning via Value Iteration and Policy Iteration, model-free TD control with Q-learning and SARSA, exploration vs. exploitation ($\\varepsilon$-greedy and exploration functions), and on-policy vs. off-policy trade-offs.',
    keyConventions: [
      '**AIMA Utility & Reward Notation:** State utility is denoted **$U(s)$** (equivalent to $V(s)$ in RL texts). Primary reward signature is **$R(s, a)$** (shorthand $R(s) = v \\iff R(s, a) = v\\ \\forall a$; the course does NOT use $R(s, a, s\')$).',
      '**Fixed Terminal Utilities (CRITICAL):** Terminal states $f \\in F$ are explicitly separated from non-terminal states $S$. They are initialized to **$U_0(f) = R(f)$** and **NEVER updated** during Value Iteration or Policy Evaluation. Non-terminal states initialize to $U_0(s) = 0$.',
      '**Terminal Transition Target in Q-Learning & SARSA (CRITICAL):** Executing action $a$ in $s$ and landing in a terminal state $s\' \\in F$ receives **both** the step reward $r = R(s, a)$ **and** the discounted terminal reward $\\gamma R(s\')$: target **$y = r + \\gamma R(s\')$** (NOT $y = r$ as in Sutton & Barto!). Example from slides: $r = -0.05, \\gamma = 1, R(s_5) = +1.0 \\implies y = 0.95$.',
      '**Synchronous Value Iteration & Stopping Rule:** Value Iteration uses **two-buffer synchronous updates** (every $U\'(s)$ is computed strictly from previous sweep $U$, then $U \\leftarrow U\'$), stopping when plain **`δ < ε`** (not $\\varepsilon(1-\\gamma)/\\gamma$).',
      '**Exploration Function Rule:** In $f(u, n)$ with optimistic value $R^+$ and visit threshold $N_e$, $R^+$ is used **ONLY to choose the action** — it is NEVER a reward and NEVER appears in the Q-learning update target $y$.',
      '**Syllabus Scope:** Passive vs. Active RL, DUE, ADP, state-value TD(0), softmax/Boltzmann exploration, and optimistic Q-table initialization are NOT covered in the 2026/2027 slides.',
    ],
    sections: [
      {
        id: 'u5-mdp-formulation',
        title: 'MDP Formulation, Rewards, Discounting & Proper Policies',
        content: [
          'A **Markov Decision Process (MDP)** models sequential decision-making in a **fully observable, stochastic** environment with a **Markov transition model** and **additive rewards** (Slide 13).',
          '',
          '**Formal MDP Tuple $\\langle S \\cup F,\\; A,\\; T,\\; R,\\; \\gamma \\rangle$:**',
          '- $S$: Set of non-terminal states.',
          '- $F$: Set of terminal (final) states (explicitly separated from $S$ in all course algorithms).',
          '- $A$: Set of actions.',
          '- $T: S \\times A \\to P(S)$: Transition model $T(s, a, s\') = P(s\' \\mid s, a)$. **Markov property:** next-state probabilities depend ONLY on current state $s$ and action $a$, not on past history.',
          '- $R: S \\times A \\to \\mathbb{R}$: Reward function (action-independent shorthand: $R(s) = v \\iff R(s, a) = v\\ \\forall a$).',
          '- $\\gamma \\in [0, 1]$: Discount factor.',
          '- **Policy $\\pi: S \\to A$:** Prescribes one action for every reachable non-terminal state.',
          '',
          '**Terminal-State Utility Convention (Slides 8, 11, 28, 80):**',
          '- Every terminal state $f \\in F$ has fixed utility $U(f) = R(f)$, initialized once and never updated.',
          '- Transitioning from $s$ via $a$ into terminal state $f$ therefore yields $R(s, a) + \\gamma R(f)$ (both the step reward and the discounted terminal reward).',
          '',
          '**Discounting & Proper Policies (Slides 15–17):**',
          '- $\\gamma \\to 0$: **short-sighted** (prioritizes immediate rewards). $\\gamma \\to 1$: **far-sighted** (weights future rewards nearly equally; $\\gamma = 1$ gives pure additive return).',
          '- **Proper policy:** Guaranteed to reach a terminal state with probability $1$ from every relevant start state.',
          '- **Improper policy:** May run forever without terminating (if $\\gamma = 1$, return can diverge to $\\pm\\infty$).',
          '- If $|R(s, a)| \\le R_{\\max}$ and $0 \\le \\gamma < 1$, every infinite-horizon discounted return is strictly finite and bounded by $\\frac{R_{\\max}}{1 - \\gamma}$.',
        ].join('\n'),
        formulas: [
          {
            name: 'Discounted Return & Upper Bound',
            latex: 'U_h = \\sum_{t=0}^{\\infty} \\gamma^t R(s_t, a_t), \\qquad |U_h| \\le \\frac{R_{\\max}}{1 - \\gamma} \\quad (0 \\le \\gamma < 1)',
            meaning:
              'Total discounted reward along a trajectory; guaranteed finite whenever rewards are bounded and $\\gamma < 1$.',
          },
          {
            name: 'State Utility Under Policy π and Optimal Policy',
            latex: 'U^\\pi(s) = \\mathbb{E}\\left[ \\sum_{t=0}^{\\infty} \\gamma^t R(s_t, a_t) \\;\\middle|\\; \\pi, s_0 = s \\right], \\qquad U^*(s) = \\max_\\pi U^\\pi(s), \\qquad \\pi^* = \\arg\\max_\\pi U^\\pi',
            meaning:
              'Expected discounted return starting from $s$ and following policy $\\pi$; $\\pi^*$ simultaneously maximizes $U^\\pi(s)$ for all states.',
          },
        ],
        examTips: [
          'Always verify whether $\\gamma < 1$ or $\\gamma = 1$ in the problem statement, and separate non-terminal states $S$ ($U_0(s)=0$) from terminal states $F$ ($U_0(f)=R(f)$ fixed).',
        ],
      },
      {
        id: 'u5-bellman',
        title: 'Bellman Equations for State Utilities & Action Values',
        content: [
          'Bellman equations express the utility of a state (or state-action pair) recursively in terms of immediate reward plus the discounted expected utility of successor states.',
          '',
          '**1. Bellman Optimality Equation for** $U^*(s)$ **(Slides 18, 21, 23):**',
          '- For $n = |S|$ non-terminal states, this gives a system of $n$ **non-linear** equations in $n$ unknowns (non-linear because of the $\\max$ operator, so standard linear algebra cannot solve it directly).',
          '- Once $U^*$ is known, the optimal policy $\\pi^*(s)$ is extracted by choosing the action maximizing immediate reward plus discounted expected successor utility. (Special case: when $R(s, a) = R(s)$ does not depend on $a$, $\\pi^*(s) = \\arg\\max_a \\sum_{s\'} T(s, a, s\') U^*(s\')$.)',
          '',
          '**2. Bellman Equation for a Fixed Policy $U^\\pi(s)$ (Slide 33):**',
          '- With $\\pi$ fixed, the $\\max$ vanishes, leaving a system of $n$ **linear** equations in $n$ unknowns that can be solved either iteratively or directly via linear algebra for small MDPs.',
          '',
          '**3. Action-Value Function** $Q^*(s, a)$ **(Slides 41–42):**',
          '- $Q^*(s, a)$ is the expected discounted return of taking action $a$ in state $s$ and behaving optimally thereafter.',
          '- Connects directly to state utilities and the optimal policy via $U^*(s) = \\max_a Q^*(s, a)$ and $\\pi^*(s) = \\arg\\max_a Q^*(s, a)$ — crucial for model-free RL because greedy action selection requires NO knowledge of $T$ or $R$.',
        ].join('\n'),
        formulas: [
          {
            name: 'Bellman Optimality Equation for U*(s) & Policy Extraction',
            latex: 'U^*(s) = \\max_{a} \\left( R(s, a) + \\gamma \\sum_{s\'} T(s, a, s\') U^*(s\') \\right), \\qquad \\pi^*(s) = \\arg\\max_{a} \\left[ R(s, a) + \\gamma \\sum_{s\'} T(s, a, s\') U^*(s\') \\right]',
            meaning:
              'Holds for every non-terminal state $s \\in S$, with terminal boundary condition $U^*(f) = R(f)$ for all $f \\in F$.',
          },
          {
            name: 'Bellman Equation for Fixed Policy U^π(s)',
            latex: 'U^\\pi(s) = R(s, \\pi(s)) + \\gamma \\sum_{s\'} T(s, \\pi(s), s\') U^\\pi(s\')',
            meaning:
              'Linear system for policy evaluation ($s \\in S$), with $U^\\pi(f) = R(f)$ for terminal states $f \\in F$.',
          },
          {
            name: 'Bellman Optimality Equation for Q*(s, a) (Slide 42)',
            latex: 'Q^*(s, a) = \\mathbb{E}\\left[ r + \\gamma \\begin{cases} R(s\'), & \\text{if } s\' \\in F \\\\ \\max_{a\'} Q^*(s\', a\'), & \\text{otherwise} \\end{cases} \\;\\middle|\\; s, a \\right]',
            meaning:
              'Notice the course terminal convention: if $s\'$ is terminal, the future term is $\\gamma R(s\')$ (NOT $0$). Also $U^*(s) = \\max_a Q^*(s, a)$ and $\\pi^*(s) = \\arg\\max_a Q^*(s, a)$.',
          },
        ],
        examTips: [
          'If an exam asks to evaluate a fixed policy $\\pi$ on a small 2- or 3-state MDP, solving the linear system for $U^\\pi$ directly is fast and exact — and serves as an airtight check on iterative Policy Evaluation.',
        ],
      },
      {
        id: 'u5-vi-pi',
        title: 'Solving Known MDPs: Value Iteration & Policy Iteration',
        content: [
          'When the complete MDP model ($T$ and $R$) is known, two dynamic programming algorithms compute $U^*$ and $\\pi^*$:',
          '',
          '**1. Value Iteration (Slides 27–29):**',
          '- Turns the Bellman optimality equation into a **synchronous (two-buffer)** iterative update rule: all $U_{i+1}(s)$ for $s \\in S$ are computed strictly from the previous iteration\'s $U_i$, while terminal values stay frozen at $U(f) = R(f)$.',
          '- Tracks the maximum change $\\delta = \\max_{s \\in S} |U\'(s) - U(s)|$ per sweep and terminates when **`δ < ε`**.',
          '- After convergence, extract $\\pi^*(s) = \\arg\\max_a [R(s, a) + \\gamma \\sum_{s\'} T(s, a, s\') U(s\')]$.',
          '',
          '**2. Policy Iteration (Slides 32–36):**',
          '- Starts from an arbitrary (random) initial policy $\\pi_0$ and alternates two steps until the policy stops changing ($\\pi = \\pi\'$):',
          '  1. **Policy Evaluation:** Compute $U^\\pi$ for the current fixed policy $\\pi$ (either iteratively via synchronous Bellman updates without $\\max$ until $\\delta < \\varepsilon$, or exactly via linear algebra).',
          '  2. **Policy Improvement:** Compute greedy improved policy $\\pi\'(s) \\leftarrow \\arg\\max_a \\left( R(s, a) + \\gamma \\sum_{s\'} T(s, a, s\') U^\\pi(s\') \\right)$ for all $s \\in S$.',
        ].join('\n'),
        formulas: [
          {
            name: 'Synchronous Value Iteration Update',
            latex: 'U_{i+1}(s) \\leftarrow \\max_{a} \\left( R(s, a) + \\gamma \\sum_{s\'} T(s, a, s\') U_i(s\') \\right) \\quad \\forall s \\in S',
            meaning:
              'With $U_0(s) = 0$ for $s \\in S$ and $U_i(f) = R(f)$ fixed for all $f \\in F$ across all iterations $i \\ge 0$.',
          },
        ],
        algorithm: {
          name: 'Value-Iteration & PolicyIteration (Lesson 5, Slides 28, 33, 35, 36)',
          steps: [
            '**Value-Iteration($\\text{MDP}\\langle S \\cup F, A, T, R, \\gamma \\rangle, \\varepsilon$):** Initialize $U(s) \\leftarrow 0$ for all $s \\in S$ and $U(f) \\leftarrow R(f)$ for all $f \\in F$.',
            'Repeat: set $\\delta \\leftarrow 0$ and copy $U\' \\leftarrow U$ (preserving terminal states). For each $s \\in S$: compute $U\'(s) \\leftarrow \\max_a [R(s, a) + \\gamma \\sum_{s\'} T(s, a, s\') U(s\')]$ and set $\\delta \\leftarrow \\max(\\delta, |U\'(s) - U(s)|)$. After looping over all $s \\in S$, assign $U \\leftarrow U\'$. Stop when $\\delta < \\varepsilon$; return $U$.',
            '**PolicyIteration($\\text{MDP}\\langle S \\cup F, A, T, R, \\gamma \\rangle, \\varepsilon$):** Initialize $\\pi\' \\leftarrow \\text{RandomInit}(S)$.',
            'Repeat: set $\\pi \\leftarrow \\pi\'$; compute $U \\leftarrow \\text{PolicyEvaluation}(\\text{MDP}, \\pi, \\varepsilon)$ (same synchronous loop as Value Iteration, but using $a = \\pi(s)$ without $\\max$); compute $\\pi\' \\leftarrow \\text{PolicyImprovement}(\\text{MDP}, U)$. Stop when $\\pi = \\pi\'$; return $\\pi\'$.',
          ],
        },
        table: {
          caption: 'Value Iteration vs. Policy Iteration',
          headers: ['Feature', 'Value Iteration', 'Policy Iteration'],
          rows: [
            ['**What iterates**', 'Utility vector $U_i$', 'Policy $\\pi_k$ (via alternating Evaluation & Improvement)'],
            ['**Per-sweep update**', 'Non-linear ($\\max_a$ at every sweep)', 'Linear during Policy Evaluation; one greedy $\\arg\\max_a$ per improvement'],
            ['**Stopping test**', '$\\delta = \\max_{s \\in S} |U\'(s) - U(s)| < \\varepsilon$', 'Policy unchanged: $\\pi\' = \\pi$'],
            ['**Terminal handling**', '$U(f) = R(f)$ fixed throughout', '$U(f) = R(f)$ fixed throughout'],
          ],
        },
        examTips: [
          'NEVER perform in-place (Gauss-Seidel) updates when tracing Value Iteration on an exam! Always compute the entire vector $U_{i+1}$ using ONLY values from $U_i$.',
          'Do NOT multiply the stopping tolerance $\\varepsilon$ by $(1-\\gamma)/\\gamma$ — the course pseudocode stops strictly at $\\delta < \\varepsilon$.',
        ],
      },
      {
        id: 'u5-qlearning',
        title: 'Model-Free Reinforcement Learning & Q-Learning',
        content: [
          'When the environment model ($T$ and $R$) is **unknown**, the agent learns directly from observed transitions $(s, a, r, s\')$:',
          '- **Model-based RL:** Estimates $\\hat{T}$ and $\\hat{R}$ from experience, then solves the estimated MDP.',
          '- **Model-free RL:** Directly estimates an action-value table $\\hat{Q}(s, a)$ without ever learning $T$ or $R$. Why learn $\\hat{Q}$ instead of $\\hat{U}$? Knowing only $U^*(s)$ is insufficient to pick actions without $T$ and $R$, whereas $\\hat{Q}(s, a)$ enables direct greedy action choice $\\pi(s) = \\arg\\max_a \\hat{Q}(s, a)$.',
          '',
          '**Q-Learning (Off-Policy TD Control — Slides 44–57):**',
          '- Initializes $\\hat{Q}(s, a) \\leftarrow 0$ for all $(s, a)$.',
          '- Updates $\\hat{Q}(s, a)$ toward the Bellman optimality sample target $y$ using learning rate $\\alpha \\in (0, 1]$:',
          '  - When $\\alpha = 1$, gives direct one-sample replacement $\\hat{Q}(s, a) \\leftarrow y$ (works in deterministic MDPs, oscillates in stochastic ones).',
          '  - When $\\alpha = 0$, no learning happens.',
          '- **Learning rate $\\alpha$ behavior (Slides 54–57):**',
          '  - Large fixed $\\alpha$: fast learning, noisy/sensitive to recent stochastic transitions.',
          '  - Small fixed $\\alpha$: slow learning, smoother and more stable.',
          '  - **Decaying $\\alpha$** (e.g., $\\alpha(n) = 1/n$ or $\\alpha_i = \\alpha_0 \\cdot 0.999^i$): combines fast early adaptation with late-stage stability.',
        ].join('\n'),
        formulas: [
          {
            name: 'Q-Learning Target y (Course Terminal Convention)',
            latex: 'y = \\begin{cases} r + \\gamma R(s\'), & \\text{if } s\' \\text{ is terminal} \\\\ r + \\gamma \\max_{a\'} \\hat{Q}(s\', a\'), & \\text{otherwise} \\end{cases}',
            meaning:
              'Observed step reward $r$ plus discounted terminal reward $\\gamma R(s\')$ if $s\' \\in F$, or discounted best next Q-value otherwise.',
          },
          {
            name: 'Q-Learning TD Update (Two Equivalent Forms)',
            latex: '\\hat{Q}(s, a) \\leftarrow \\hat{Q}(s, a) + \\alpha \\underbrace{[y - \\hat{Q}(s, a)]}_{\\text{TD error}} = (1 - \\alpha)\\hat{Q}(s, a) + \\alpha y',
            meaning:
              'Exponentially weighted blend of the current estimate $\\hat{Q}(s, a)$ and the new sample target $y$.',
          },
        ],
        algorithm: {
          name: 'Q-Learning (Lesson 5, Slide 50)',
          steps: [
            'Initialize $\\hat{Q}(s, a) \\leftarrow 0$ for every $(s, a)$.',
            'For `episode = 1 ... N`: reset environment to initial state $s \\leftarrow \\text{Reset}(\\text{environment})$.',
            'Repeat until `terminal` or step limit is reached: choose action $a$ via greedy ($\\arg\\max_{a\'} \\hat{Q}(s, a\')$) or $\\varepsilon$-greedy (random with prob $\\varepsilon$, else greedy).',
            'Execute $(s\', r, \\text{terminal}) \\leftarrow \\text{Step}(\\text{environment}, a)$.',
            'If `terminal`: update $\\hat{Q}(s, a) \\leftarrow (1 - \\alpha)\\hat{Q}(s, a) + \\alpha(r + \\gamma R(s\'))$. Else: update $\\hat{Q}(s, a) \\leftarrow (1 - \\alpha)\\hat{Q}(s, a) + \\alpha[r + \\gamma \\max_{a\'} \\hat{Q}(s\', a\')]$.',
            'Advance $s \\leftarrow s\'$. After the episode ends, optionally decay $\\varepsilon$ and $\\alpha$.',
            'Return greedy policy $\\pi(s) = \\arg\\max_a \\hat{Q}(s, a)$.',
          ],
        },
        examTips: [
          'Double-check terminal transitions! If $r = -0.05$, $\\gamma = 1$, and $s\'$ is terminal with $R(s\') = +1$, then $y = -0.05 + 1(1) = 0.95$ (do NOT omit $\\gamma R(s\')$!).',
          'Because Q-learning uses $\\max_{a\'} \\hat{Q}(s\', a\')$ regardless of what action the agent actually takes next, it is **off-policy** and directly estimates $Q^*$.',
        ],
      },
      {
        id: 'u5-exploration',
        title: 'Exploration vs. Exploitation',
        content: [
          'Pure greedy action selection can get stuck in suboptimal policies because it never tries unexplored actions that could lead to higher-reward regions (Slide 58). The course covers two exploration mechanisms:',
          '',
          '**Option A: $\\varepsilon$-Greedy Exploration (Slides 60–64):**',
          '- With probability $\\varepsilon$, pick a uniformly random action; with probability $1 - \\varepsilon$, pick the greedy action $\\arg\\max_{a\'} \\hat{Q}(s, a\')$.',
          '- **Constant $\\varepsilon > 0$:** Explores forever, yielding more accurate Q-tables (lower RMSE relative to $Q^*$), at the expense of lower online return **during training** (more visits to negative terminals).',
          '- **Decaying $\\varepsilon$** (e.g., $\\varepsilon_i = \\max(0.01, 0.30 \\cdot 0.998^i)$, Slide 61): Shifts gradually from exploration to exploitation; must not decay too fast before important $(s, a)$ pairs are visited.',
          '',
          '**Option B: Exploration Function $f(u, n)$ (Slides 65–67):**',
          '- Maintains a visit counter $N(s, a)$ for every state-action pair and selects actions using an optimistic exploration function $f(\\hat{Q}(s, a\'), N(s, a\'))$.',
          '- Standard course example assigns an optimistic value $R^+$ to any action visited fewer than $N_e$ times, and its true learned estimate $u = \\hat{Q}(s, a)$ once $N(s, a) \\ge N_e$.',
          '- After executing $a$, increment $N(s, a) \\leftarrow N(s, a) + 1$.',
          '- **CRITICAL EXAM RULE (Slides 65, 67):** $R^+$ is used **ONLY for action selection**; it is **NOT** a reward and **NEVER** enters the Q-learning update target $y = r + \\gamma \\max_{a\'} \\hat{Q}(s\', a\')$.',
        ].join('\n'),
        formulas: [
          {
            name: 'ε-Greedy Action Selection',
            latex: 'a = \\begin{cases} \\text{random action}, & \\text{with probability } \\varepsilon \\\\ \\arg\\max_{a\'} \\hat{Q}(s, a\'), & \\text{with probability } 1 - \\varepsilon \\end{cases}',
            meaning:
              'Randomly explores with probability $\\varepsilon$ and exploits the current best estimate with probability $1 - \\varepsilon$.',
          },
          {
            name: 'Optimistic Exploration Function (Slides 65–67)',
            latex: 'a = \\arg\\max_{a\'} f\\big(\\hat{Q}(s, a\'),\\; N(s, a\')\\big), \\qquad f(u, n) = \\begin{cases} R^+, & \\text{if } n < N_e \\\\ u, & \\text{otherwise} \\end{cases}',
            meaning:
              'Guarantees each $(s, a)$ is tried at least $N_e$ times using optimistic value $R^+$, without ever corrupting the TD update target $y$.',
          },
        ],
        table: {
          caption: 'Comparison of Exploration Methods in Unit 5',
          headers: ['Property', '$\\varepsilon$-Greedy', 'Exploration Function $f(u, n)$'],
          rows: [
            ['**Extra Memory**', 'None (only scalar $\\varepsilon$)', 'Visit-count table $N(s, a)$'],
            ['**Exploration Pattern**', 'Undirected (random across all actions)', 'Directed toward under-visited pairs ($N(s, a) < N_e$)'],
            ['**Effect on TD Target $y$**', 'None (only affects action selection)', 'None — $R^+$ NEVER enters $y$'],
            ['**Hyperparameters**', '$\\varepsilon$ (fixed or decaying schedule)', 'Optimistic constant $R^+$ and visit threshold $N_e$'],
          ],
        },
        examTips: [
          'Classic exam trap: inserting $R^+$ into the Q-learning update target $y$. Remember: $R^+$ ONLY affects which action $a$ is chosen, NEVER the TD update!',
        ],
      },
      {
        id: 'u5-sarsa',
        title: 'SARSA (On-Policy TD Control) & Q-Learning vs. SARSA',
        content: [
          '**SARSA** (named after the 5-tuple $(s_t, a_t, r_{t+1}, s_{t+1}, a_{t+1})$) is an **on-policy** temporal-difference control algorithm (Slides 68–76).',
          '',
          '**Core Difference from Q-Learning:**',
          '- Instead of bootstrapping on $\\max_{a\'} \\hat{Q}(s\', a\')$ (the optimal greedy next action), SARSA chooses the next action $a\'$ using the **actual behavior policy** ($\\varepsilon$-greedy) and bootstraps on $\\hat{Q}(s\', a\')$.',
          '- Consequently, SARSA learns $Q^\\pi$ (the value of the exploratory policy being followed, **including** the risk of random exploratory moves), whereas Q-learning learns $Q^*$ (the value of the optimal greedy policy, regardless of how exploration occurs).',
          '- **Terminal-state equivalence:** When $s\'$ is **terminal**, SARSA and Q-learning use the **exact same target** $y = r + \\gamma R(s\')$ (Slide 69, Proposed Exercise 3).',
          '- **Convergence:** If $\\varepsilon \\to 0$ (sufficient visits to all $(s, a)$), both SARSA and Q-learning converge to $Q^*$.',
          '',
          '**Cliff-Walking Case Study ($4 \\times 12$ grid, $\\varepsilon = 0.1$, Slides 72–76):**',
          '- **SARSA** anticipates the $10\\%$ chance of a random step off the cliff and learns the **safer $17$-step path** along the top edge — achieving much higher online return during training ($\\approx -27$) and under $\\varepsilon = 0.1$ control ($-21.82$, only $0.03$ falls/episode).',
          '- **Q-Learning** ignores exploratory risk and learns the **shortest $13$-step path** hugging the cliff edge — optimal under pure greedy deployment $\\varepsilon = 0$ ($-13$), but much worse online during training ($\\approx -51$, $0.35$ falls/episode).',
        ].join('\n'),
        formulas: [
          {
            name: 'SARSA Target y & Update (Slides 69–70)',
            latex: 'y = \\begin{cases} r_{t+1} + \\gamma R(s_{t+1}), & \\text{if } s_{t+1} \\text{ is terminal} \\\\ r_{t+1} + \\gamma \\hat{Q}(s_{t+1}, a_{t+1}), & \\text{otherwise} \\end{cases}, \\qquad \\hat{Q}(s_t, a_t) \\leftarrow (1 - \\alpha)\\hat{Q}(s_t, a_t) + \\alpha y',
            meaning:
              'Uses the Q-value of the actual next action $a_{t+1}$ chosen by $\\varepsilon$-greedy rather than taking a $\\max$ over all actions.',
          },
        ],
        algorithm: {
          name: 'SARSA On-Policy TD Control (Lesson 5, Slide 70)',
          steps: [
            'Initialize $\\hat{Q}(s, a) \\leftarrow 0$ for every $(s, a)$.',
            'For `episode = 1 ... N`: reset $s \\leftarrow \\text{Reset}(\\text{environment})$ and pick initial action $a \\leftarrow \\text{EpsilonGreedy}(\\hat{Q}, s, \\varepsilon)$.',
            'Repeat until `terminal` or step limit: execute $(s\', r, \\text{terminal}) \\leftarrow \\text{Step}(\\text{environment}, a)$.',
            'If `terminal`: update $\\hat{Q}(s, a) \\leftarrow (1 - \\alpha)\\hat{Q}(s, a) + \\alpha(r + \\gamma R(s\'))$.',
            'Else: select next action $a\' \\leftarrow \\text{EpsilonGreedy}(\\hat{Q}, s\', \\varepsilon)$ and update $\\hat{Q}(s, a) \\leftarrow (1 - \\alpha)\\hat{Q}(s, a) + \\alpha(r + \\gamma \\hat{Q}(s\', a\'))$.',
            'Advance $s \\leftarrow s\'$ and $a \\leftarrow a\'$. After episode ends, optionally decay $\\varepsilon$ and $\\alpha$.',
            'Return $\\pi(s) = \\arg\\max_a \\hat{Q}(s, a)$.',
          ],
        },
        table: {
          caption: 'Q-Learning vs. SARSA Direct Comparison (Lesson 5, Slides 71–76)',
          headers: ['Property', 'SARSA', 'Q-Learning'],
          rows: [
            ['**Learning Type**', '**On-policy**', '**Off-policy**'],
            ['**Non-Terminal Target**', '$r + \\gamma \\hat{Q}(s\', a\')$', '$r + \\gamma \\max_{a\'} \\hat{Q}(s\', a\')$'],
            ['**Terminal Target**', '$r + \\gamma R(s\')$', '$r + \\gamma R(s\')$'],
            ['**What It Estimates**', '$Q^\\pi$ (behavior policy, including exploration)', '$Q^*$ (optimal greedy policy, independent of behavior)'],
            ['**If $\\varepsilon \\to 0$ (enough visits)**', 'Converges to $Q^*$', 'Converges to $Q^*$'],
            ['**Cliff-Walking ($\\varepsilon = 0.1$)**', 'Safer $17$-step path; online $\\approx -27$ ($0.03$ falls/ep)', 'Optimal $13$-step cliff edge; greedy $-13$, online $\\approx -51$ ($0.35$ falls/ep)'],
            ['**When to Prefer**', 'Costly exploratory errors during training (physical robots, industrial systems)', 'Cheap/simulated training, or off-policy replay data'],
          ],
        },
        examTips: [
          'Remember that in SARSA, the action $a\'$ chosen to compute the update target MUST be the exact same action executed at the next step ($a \\leftarrow a\'$).',
          'If asked when SARSA and Q-learning produce the same update for a single transition: (1) whenever $s\'$ is terminal ($y = r + \\gamma R(s\')$), or (2) whenever the $\\varepsilon$-greedy next action $a\'$ happens to equal $\\arg\\max_{a\'\'} \\hat{Q}(s\', a\'\')$.',
        ],
      },
    ],
  },
];

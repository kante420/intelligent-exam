import { VisualGraphData } from '../../types';

export const GAME_TREE_VISUALS: Record<string, VisualGraphData> = {
  "exam-jan-2026|jan2026-q5|jan2026-q5a|3": {
    "type": "game-tree",
    "title": "Jan 2026 Q5 — Alpha-Beta Tree (v = 3, Optimal: M3)",
    "nodes": [
      {
        "id": "R",
        "label": "ROOT",
        "sublabel": "v = 3, α = 3",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "M1",
        "label": "M1",
        "sublabel": "v = 2, β = 2",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 2
      },
      {
        "id": "X1",
        "label": "X1",
        "sublabel": "v = 2",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 2
      },
      {
        "id": "l1",
        "label": "2",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "l2",
        "label": "-7",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "l3",
        "label": "-10",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "X2",
        "label": "X2",
        "sublabel": "v ≥ 14",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 3
      },
      {
        "id": "l4",
        "label": "14",
        "kind": "leaf",
        "parentId": "X2",
        "step": 3
      },
      {
        "id": "l5",
        "label": "✂ 19",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X2",
        "pruned": true,
        "step": 3
      },
      {
        "id": "l6",
        "label": "✂ 13",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X2",
        "pruned": true,
        "step": 3
      },
      {
        "id": "X3",
        "label": "X3",
        "sublabel": "v = 3",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 4
      },
      {
        "id": "l7",
        "label": "-7",
        "kind": "leaf",
        "parentId": "X3",
        "step": 4
      },
      {
        "id": "l8",
        "label": "-14",
        "kind": "leaf",
        "parentId": "X3",
        "step": 4
      },
      {
        "id": "l9",
        "label": "3",
        "kind": "leaf",
        "parentId": "X3",
        "step": 4
      },
      {
        "id": "M2",
        "label": "M2",
        "sublabel": "v = -5, β = -5",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 5
      },
      {
        "id": "X4",
        "label": "X4",
        "sublabel": "v = 17",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M2",
        "step": 5
      },
      {
        "id": "l10",
        "label": "11",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "l11",
        "label": "-4",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "l12",
        "label": "17",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "X5",
        "label": "X5",
        "sublabel": "v = -5",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M2",
        "step": 6
      },
      {
        "id": "l13",
        "label": "-5",
        "kind": "leaf",
        "parentId": "X5",
        "step": 6
      },
      {
        "id": "l14",
        "label": "-10",
        "kind": "leaf",
        "parentId": "X5",
        "step": 6
      },
      {
        "id": "l15",
        "label": "-12",
        "kind": "leaf",
        "parentId": "X5",
        "step": 6
      },
      {
        "id": "X6",
        "label": "✂ X6",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "M2",
        "pruned": true,
        "step": 7
      },
      {
        "id": "l16",
        "label": "✂ -15",
        "kind": "pruned",
        "parentId": "X6",
        "pruned": true,
        "step": 7
      },
      {
        "id": "l17",
        "label": "✂ -12",
        "kind": "pruned",
        "parentId": "X6",
        "pruned": true,
        "step": 7
      },
      {
        "id": "l18",
        "label": "✂ 10",
        "kind": "pruned",
        "parentId": "X6",
        "pruned": true,
        "step": 7
      },
      {
        "id": "M3",
        "label": "M3",
        "sublabel": "v = 3 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "highlight": true,
        "step": 8
      },
      {
        "id": "X7",
        "label": "X7",
        "sublabel": "v = 3",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "highlight": true,
        "step": 8
      },
      {
        "id": "l19",
        "label": "-19",
        "kind": "leaf",
        "parentId": "X7",
        "step": 8
      },
      {
        "id": "l20",
        "label": "3",
        "kind": "leaf",
        "parentId": "X7",
        "highlight": true,
        "step": 8
      },
      {
        "id": "l21",
        "label": "-12",
        "kind": "leaf",
        "parentId": "X7",
        "step": 8
      },
      {
        "id": "X8",
        "label": "X8",
        "sublabel": "v ≥ 5",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 9
      },
      {
        "id": "l22",
        "label": "-20",
        "kind": "leaf",
        "parentId": "X8",
        "step": 9
      },
      {
        "id": "l23",
        "label": "5",
        "kind": "leaf",
        "parentId": "X8",
        "step": 9
      },
      {
        "id": "l24",
        "label": "✂ 6",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X8",
        "pruned": true,
        "step": 9
      },
      {
        "id": "X9",
        "label": "X9",
        "sublabel": "v ≥ 3",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 10
      },
      {
        "id": "l25",
        "label": "-8",
        "kind": "leaf",
        "parentId": "X9",
        "step": 10
      },
      {
        "id": "l26",
        "label": "3",
        "kind": "leaf",
        "parentId": "X9",
        "step": 10
      },
      {
        "id": "l27",
        "label": "✂ 8",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X9",
        "pruned": true,
        "step": 10
      }
    ],
    "stepNotes": {
      "1": "Initialize ROOT MAX with α = −∞, β = +∞.",
      "2": "M1 → X1 evaluates {2, −7, −10} ⇒ X1 = 2, M1 updates β = 2.",
      "3": "X2 sees 14 ⇒ α = 14 ≥ β = 2. ✂ Pruned leaves 19 and 13.",
      "4": "X3 evaluates {−7, −14, 3} ⇒ X3 = 3. M1 returns 2 ⇒ ROOT sets α = 2.",
      "5": "M2 (α = 2) → X4 evaluates {11, −4, 17} ⇒ X4 = 17, M2 sets β = 17.",
      "6": "X5 evaluates {−5, −10, −12} ⇒ X5 = −5, M2 updates β = −5.",
      "7": "At M2: α = 2 ≥ β = −5. ✂ Pruned entire MAX node X6 and leaves {−15, −12, 10}.",
      "8": "M3 (α = 2) → X7 evaluates {−19, 3, −12} ⇒ X7 = 3, M3 sets β = 3.",
      "9": "X8 sees −20, then 5 ⇒ α = 5 ≥ β = 3. ✂ Pruned leaf 6.",
      "10": "X9 sees −8, then 3 ⇒ α = 3 ≥ β = 3 (equality cutoff!). ✂ Pruned leaf 8. ROOT chooses M3 with v = 3."
    }
  },
  "exam-jun-2022|jun2022-q2|jun2022-q2a|2": {
    "type": "game-tree",
    "title": "Jun 2022 Q2 — Alpha-Beta Tree (v = 7, Optimal: M3)",
    "nodes": [
      {
        "id": "R",
        "label": "ROOT",
        "sublabel": "v = 7, α = 7",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "M1",
        "label": "M1",
        "sublabel": "v = -14",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 2
      },
      {
        "id": "X1",
        "label": "X1",
        "sublabel": "v = 4",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 2
      },
      {
        "id": "l1",
        "label": "-11",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "l2",
        "label": "0",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "l3",
        "label": "4",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "X2",
        "label": "X2",
        "sublabel": "v ≥ 7",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 3
      },
      {
        "id": "l4",
        "label": "1",
        "kind": "leaf",
        "parentId": "X2",
        "step": 3
      },
      {
        "id": "l5",
        "label": "7",
        "kind": "leaf",
        "parentId": "X2",
        "step": 3
      },
      {
        "id": "l6",
        "label": "✂ 19",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X2",
        "pruned": true,
        "step": 3
      },
      {
        "id": "X3",
        "label": "X3",
        "sublabel": "v = -14",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 4
      },
      {
        "id": "l7",
        "label": "-14",
        "kind": "leaf",
        "parentId": "X3",
        "step": 4
      },
      {
        "id": "l8",
        "label": "-15",
        "kind": "leaf",
        "parentId": "X3",
        "step": 4
      },
      {
        "id": "l9",
        "label": "-18",
        "kind": "leaf",
        "parentId": "X3",
        "step": 4
      },
      {
        "id": "M2",
        "label": "M2",
        "sublabel": "v = -7",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 5
      },
      {
        "id": "X4",
        "label": "X4",
        "sublabel": "v = 14",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M2",
        "step": 5
      },
      {
        "id": "l10",
        "label": "7",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "l11",
        "label": "-7",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "l12",
        "label": "14",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "X5",
        "label": "X5",
        "sublabel": "v = -7",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M2",
        "step": 6
      },
      {
        "id": "l13",
        "label": "-7",
        "kind": "leaf",
        "parentId": "X5",
        "step": 6
      },
      {
        "id": "l14",
        "label": "-12",
        "kind": "leaf",
        "parentId": "X5",
        "step": 6
      },
      {
        "id": "l15",
        "label": "-18",
        "kind": "leaf",
        "parentId": "X5",
        "step": 6
      },
      {
        "id": "X6",
        "label": "X6",
        "sublabel": "v ≥ 8",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M2",
        "step": 7
      },
      {
        "id": "l16",
        "label": "8",
        "kind": "leaf",
        "parentId": "X6",
        "step": 7
      },
      {
        "id": "l17",
        "label": "✂ -9",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X6",
        "pruned": true,
        "step": 7
      },
      {
        "id": "l18",
        "label": "✂ -16",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X6",
        "pruned": true,
        "step": 7
      },
      {
        "id": "M3",
        "label": "M3",
        "sublabel": "v = 7 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "highlight": true,
        "step": 8
      },
      {
        "id": "X7",
        "label": "X7",
        "sublabel": "v = 7",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "highlight": true,
        "step": 8
      },
      {
        "id": "l19",
        "label": "5",
        "kind": "leaf",
        "parentId": "X7",
        "step": 8
      },
      {
        "id": "l20",
        "label": "7",
        "kind": "leaf",
        "parentId": "X7",
        "highlight": true,
        "step": 8
      },
      {
        "id": "l21",
        "label": "-1",
        "kind": "leaf",
        "parentId": "X7",
        "step": 8
      },
      {
        "id": "X8",
        "label": "X8",
        "sublabel": "v ≥ 17",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 9
      },
      {
        "id": "l22",
        "label": "17",
        "kind": "leaf",
        "parentId": "X8",
        "step": 9
      },
      {
        "id": "l23",
        "label": "✂ -4",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X8",
        "pruned": true,
        "step": 9
      },
      {
        "id": "l24",
        "label": "✂ 16",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X8",
        "pruned": true,
        "step": 9
      },
      {
        "id": "X9",
        "label": "X9",
        "sublabel": "v ≥ 11",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 10
      },
      {
        "id": "l25",
        "label": "-8",
        "kind": "leaf",
        "parentId": "X9",
        "step": 10
      },
      {
        "id": "l26",
        "label": "11",
        "kind": "leaf",
        "parentId": "X9",
        "step": 10
      },
      {
        "id": "l27",
        "label": "✂ -8",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X9",
        "pruned": true,
        "step": 10
      }
    ],
    "stepNotes": {
      "1": "Initialize ROOT MAX with α = −∞, β = +∞.",
      "2": "M1 → X1 evaluates {−11, 0, 4} ⇒ X1 = 4, M1 sets β = 4.",
      "3": "X2 sees 1, then 7 ⇒ α = 7 ≥ β = 4. ✂ Pruned leaf 19.",
      "4": "X3 evaluates {−14, −15, −18} ⇒ X3 = −14. M1 returns −14 ⇒ ROOT sets α = −14.",
      "5": "M2 (α = −14) → X4 evaluates {7, −7, 14} ⇒ X4 = 14, M2 sets β = 14.",
      "6": "X5 evaluates {−7, −12, −18} ⇒ X5 = −7, M2 updates β = −7.",
      "7": "X6 sees 8 ⇒ α = 8 ≥ β = −7. ✂ Pruned leaves −9 and −16. M2 returns −7 ⇒ ROOT sets α = −7.",
      "8": "M3 (α = −7) → X7 evaluates {5, 7, −1} ⇒ X7 = 7, M3 sets β = 7.",
      "9": "X8 sees 17 ⇒ α = 17 ≥ β = 7. ✂ Pruned leaves −4 and 16.",
      "10": "X9 sees −8, then 11 ⇒ α = 11 ≥ β = 7. ✂ Pruned leaf −8. ROOT chooses M3 with v = 7."
    }
  },
  "exam-jan-2022|jan2022-q2|jan2022-q2a|1": {
    "type": "game-tree",
    "title": "Jan 2022 Q2 — Alpha-Beta Tree (v = 6, Optimal: D)",
    "nodes": [
      {
        "id": "A",
        "label": "A",
        "sublabel": "v = 6, α = 6 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "B",
        "label": "B",
        "sublabel": "v = 1, β = 1",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 2
      },
      {
        "id": "F",
        "label": "F = 1",
        "kind": "leaf",
        "parentId": "B",
        "step": 2
      },
      {
        "id": "G",
        "label": "G",
        "sublabel": "v ≥ 10, β = 1",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B",
        "step": 3
      },
      {
        "id": "N",
        "label": "N = 10",
        "kind": "leaf",
        "parentId": "G",
        "step": 3
      },
      {
        "id": "O",
        "label": "✂ O",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "G",
        "pruned": true,
        "step": 3
      },
      {
        "id": "H",
        "label": "H = 5",
        "kind": "leaf",
        "parentId": "B",
        "step": 4
      },
      {
        "id": "C",
        "label": "C",
        "sublabel": "v = 3, α = 1, β = 3",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 5
      },
      {
        "id": "I",
        "label": "I",
        "sublabel": "v = 15",
        "badge": "MAX",
        "kind": "max",
        "parentId": "C",
        "step": 5
      },
      {
        "id": "P",
        "label": "P = 3",
        "kind": "leaf",
        "parentId": "I",
        "step": 5
      },
      {
        "id": "Q",
        "label": "Q = 15",
        "kind": "leaf",
        "parentId": "I",
        "step": 5
      },
      {
        "id": "J",
        "label": "J = 3",
        "kind": "leaf",
        "parentId": "C",
        "step": 6
      },
      {
        "id": "D",
        "label": "D",
        "sublabel": "v = 6 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "highlight": true,
        "step": 7
      },
      {
        "id": "K",
        "label": "K",
        "sublabel": "v = 6",
        "badge": "MAX",
        "kind": "max",
        "parentId": "D",
        "highlight": true,
        "step": 7
      },
      {
        "id": "R",
        "label": "R = 6",
        "kind": "leaf",
        "parentId": "K",
        "highlight": true,
        "step": 7
      },
      {
        "id": "S",
        "label": "S = 2",
        "kind": "leaf",
        "parentId": "K",
        "step": 7
      },
      {
        "id": "E",
        "label": "E",
        "sublabel": "v = 1, α = 6, β = 1",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 8
      },
      {
        "id": "L",
        "label": "L = 24",
        "kind": "leaf",
        "parentId": "E",
        "step": 8
      },
      {
        "id": "M",
        "label": "M",
        "sublabel": "v = 1",
        "badge": "MAX",
        "kind": "max",
        "parentId": "E",
        "step": 9
      },
      {
        "id": "T",
        "label": "T = 1",
        "kind": "leaf",
        "parentId": "M",
        "step": 9
      }
    ],
    "stepNotes": {
      "1": "Initialize root A (MAX) with α = −∞, β = +∞.",
      "2": "B (MIN) explores F = 1 ⇒ β = 1.",
      "3": "G (MAX, β = 1) sees N = 10 ⇒ α = 10 ≥ β = 1. ✂ Pruned O.",
      "4": "B explores H = 5 (no update). B returns 1 ⇒ A updates α = 1.",
      "5": "C (MIN, α = 1) → I (MAX) explores P = 3, Q = 15 ⇒ I = 15, C sets β = 15.",
      "6": "C explores J = 3 ⇒ C returns 3. A updates α = 3.",
      "7": "D (MIN, α = 3) → K (MAX) explores R = 6, S = 2 ⇒ K = 6, D returns 6. A updates α = 6.",
      "8": "E (MIN, α = 6) explores L = 24 ⇒ β = 24.",
      "9": "M (MAX) explores T = 1 ⇒ M = 1, E returns 1. A keeps v = 6 and chooses D!"
    }
  },
  "exam-jun-2021|jun2021-q2|jun2021-q2a|0": {
    "type": "game-tree",
    "title": "Jun 2021 Q2(a) — Alpha-Beta Tree (24 visited, 8 pruned, v = 11)",
    "nodes": [
      {
        "id": "A",
        "label": "A",
        "sublabel": "v = 11, α = 11 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "B",
        "label": "B",
        "sublabel": "v = 11 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "highlight": true,
        "step": 2
      },
      {
        "id": "E",
        "label": "E",
        "sublabel": "v = 13",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B",
        "step": 2
      },
      {
        "id": "e1",
        "label": "4",
        "kind": "leaf",
        "parentId": "E",
        "step": 2
      },
      {
        "id": "e2",
        "label": "13",
        "kind": "leaf",
        "parentId": "E",
        "step": 2
      },
      {
        "id": "F",
        "label": "F",
        "sublabel": "v = 11",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B",
        "highlight": true,
        "step": 3
      },
      {
        "id": "M",
        "label": "M",
        "sublabel": "v = 5",
        "badge": "MIN",
        "kind": "min",
        "parentId": "F",
        "step": 3
      },
      {
        "id": "m1",
        "label": "5",
        "kind": "leaf",
        "parentId": "M",
        "step": 3
      },
      {
        "id": "m2",
        "label": "10",
        "kind": "leaf",
        "parentId": "M",
        "step": 3
      },
      {
        "id": "f2",
        "label": "11",
        "kind": "leaf",
        "parentId": "F",
        "highlight": true,
        "step": 3
      },
      {
        "id": "G",
        "label": "G = 16",
        "kind": "leaf",
        "parentId": "B",
        "step": 4
      },
      {
        "id": "C",
        "label": "C",
        "sublabel": "v = 9, β = 9 ≤ α",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 5
      },
      {
        "id": "H",
        "label": "H",
        "sublabel": "v = 9",
        "badge": "MAX",
        "kind": "max",
        "parentId": "C",
        "step": 5
      },
      {
        "id": "N",
        "label": "N",
        "sublabel": "v = 1",
        "badge": "MIN",
        "kind": "min",
        "parentId": "H",
        "step": 5
      },
      {
        "id": "n1",
        "label": "1",
        "kind": "leaf",
        "parentId": "N",
        "step": 5
      },
      {
        "id": "n2",
        "label": "✂ 8",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "N",
        "pruned": true,
        "step": 5
      },
      {
        "id": "h2",
        "label": "9",
        "kind": "leaf",
        "parentId": "H",
        "step": 6
      },
      {
        "id": "O",
        "label": "O",
        "sublabel": "v = 6",
        "badge": "MIN",
        "kind": "min",
        "parentId": "H",
        "step": 7
      },
      {
        "id": "o1",
        "label": "6",
        "kind": "leaf",
        "parentId": "O",
        "step": 7
      },
      {
        "id": "o2",
        "label": "✂ 12",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "O",
        "pruned": true,
        "step": 7
      },
      {
        "id": "I",
        "label": "✂ I (12)",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "C",
        "pruned": true,
        "step": 8
      },
      {
        "id": "D",
        "label": "D",
        "sublabel": "v = 10, β = 10 ≤ α",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 9
      },
      {
        "id": "J",
        "label": "J",
        "sublabel": "v = 10",
        "badge": "MAX",
        "kind": "max",
        "parentId": "D",
        "step": 9
      },
      {
        "id": "j1",
        "label": "10",
        "kind": "leaf",
        "parentId": "J",
        "step": 9
      },
      {
        "id": "j2",
        "label": "8",
        "kind": "leaf",
        "parentId": "J",
        "step": 9
      },
      {
        "id": "P",
        "label": "P",
        "sublabel": "v = 2",
        "badge": "MIN",
        "kind": "min",
        "parentId": "J",
        "step": 10
      },
      {
        "id": "p1",
        "label": "2",
        "kind": "leaf",
        "parentId": "P",
        "step": 10
      },
      {
        "id": "p2",
        "label": "✂ 5",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "P",
        "pruned": true,
        "step": 10
      },
      {
        "id": "p3",
        "label": "✂ 7",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "P",
        "pruned": true,
        "step": 10
      },
      {
        "id": "K",
        "label": "✂ K",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "D",
        "pruned": true,
        "step": 11
      },
      {
        "id": "k1",
        "label": "✂ 7",
        "kind": "pruned",
        "parentId": "K",
        "pruned": true,
        "step": 11
      },
      {
        "id": "k2",
        "label": "✂ 4",
        "kind": "pruned",
        "parentId": "K",
        "pruned": true,
        "step": 11
      }
    ],
    "stepNotes": {
      "1": "Initialize root A (MAX) with α = −∞, β = +∞.",
      "2": "B → E evaluates {4, 13} ⇒ E = 13, B sets β = 13.",
      "3": "F → M evaluates {5, 10} ⇒ M = 5; F then sees 11 ⇒ F = 11, B sets β = 11.",
      "4": "B sees G = 16 (no update). B returns 11 ⇒ A updates α = 11.",
      "5": "C (α = 11) → H → N sees 1 ⇒ β = 1 ≤ α = 11. ✂ Pruned leaf 8 under N.",
      "6": "H sees leaf 9 ⇒ H updates α = 9.",
      "7": "O sees 6 ⇒ β = 6 ≤ α = 9 (from H). ✂ Pruned leaf 12 under O. H returns 9.",
      "8": "C updates β = 9 ≤ α = 11. ✂ Pruned leaf I (12).",
      "9": "D (α = 11) → J sees leaves 10 and 8 ⇒ J sets α = 10.",
      "10": "P sees 2 ⇒ β = 2 ≤ α = 10 (wait: actually P compares against J's α=10/A's α=11!). ✂ Pruned leaves 5 and 7 under P.",
      "11": "D updates β = 10 ≤ α = 11. ✂ Pruned internal node K and leaves {7, 4}. A chooses B with v = 11!"
    }
  },
  "exam-jun-2021|jun2021-q2|jun2021-q2b|1": {
    "type": "game-tree",
    "title": "Jun 2021 Q2(b) — 3-Player Minimax Tree ⟨P1, P2, P3⟩",
    "nodes": [
      {
        "id": "A",
        "label": "A (P1)",
        "sublabel": "⟨8, 8, 16⟩ ★",
        "badge": "P1",
        "kind": "max",
        "highlight": true,
        "step": 7
      },
      {
        "id": "B",
        "label": "B (P2)",
        "sublabel": "⟨8, 8, 16⟩ ★",
        "badge": "P2",
        "kind": "min",
        "parentId": "A",
        "highlight": true,
        "step": 4
      },
      {
        "id": "E",
        "label": "E (P3)",
        "sublabel": "⟨13, 6.5, 6.5⟩",
        "badge": "P3",
        "kind": "chance",
        "parentId": "B",
        "step": 1
      },
      {
        "id": "e1",
        "label": "⟨4, 2, 2⟩",
        "sublabel": "leaf [4]",
        "kind": "leaf",
        "parentId": "E",
        "step": 1
      },
      {
        "id": "e2",
        "label": "⟨13, 6.5, 6.5⟩",
        "sublabel": "leaf [13]",
        "kind": "leaf",
        "parentId": "E",
        "step": 1
      },
      {
        "id": "F",
        "label": "F (P3)",
        "sublabel": "⟨11, 5.5, 5.5⟩",
        "badge": "P3",
        "kind": "chance",
        "parentId": "B",
        "step": 3
      },
      {
        "id": "M",
        "label": "M (P1)",
        "sublabel": "⟨5, 10, 5⟩",
        "badge": "MAX",
        "kind": "max",
        "parentId": "F",
        "step": 2
      },
      {
        "id": "m1",
        "label": "[5]",
        "kind": "leaf",
        "parentId": "M",
        "step": 2
      },
      {
        "id": "m2",
        "label": "[10]",
        "kind": "leaf",
        "parentId": "M",
        "step": 2
      },
      {
        "id": "f2",
        "label": "⟨11, 5.5, 5.5⟩",
        "sublabel": "leaf [11]",
        "kind": "leaf",
        "parentId": "F",
        "step": 3
      },
      {
        "id": "G",
        "label": "⟨8, 8, 16⟩",
        "sublabel": "leaf [16]",
        "kind": "leaf",
        "parentId": "B",
        "highlight": true,
        "step": 4
      },
      {
        "id": "C",
        "label": "C (P2)",
        "sublabel": "⟨6, 12, 6⟩",
        "badge": "P2",
        "kind": "min",
        "parentId": "A",
        "step": 6
      },
      {
        "id": "H",
        "label": "H (P3)",
        "sublabel": "⟨6, 12, 6⟩",
        "badge": "P3",
        "kind": "chance",
        "parentId": "C",
        "step": 5
      },
      {
        "id": "N",
        "label": "N (P1)",
        "sublabel": "⟨4, 8, 4⟩",
        "badge": "MAX",
        "kind": "max",
        "parentId": "H",
        "step": 5
      },
      {
        "id": "n1",
        "label": "[1]",
        "kind": "leaf",
        "parentId": "N",
        "step": 5
      },
      {
        "id": "n2",
        "label": "[8]",
        "kind": "leaf",
        "parentId": "N",
        "step": 5
      },
      {
        "id": "h2",
        "label": "⟨9, 4.5, 4.5⟩",
        "sublabel": "leaf [9]",
        "kind": "leaf",
        "parentId": "H",
        "step": 5
      },
      {
        "id": "O",
        "label": "O (P1)",
        "sublabel": "⟨6, 12, 6⟩",
        "badge": "MAX",
        "kind": "max",
        "parentId": "H",
        "step": 5
      },
      {
        "id": "o1",
        "label": "[6]",
        "kind": "leaf",
        "parentId": "O",
        "step": 5
      },
      {
        "id": "o2",
        "label": "[12]",
        "kind": "leaf",
        "parentId": "O",
        "step": 5
      },
      {
        "id": "I",
        "label": "⟨6, 6, 12⟩",
        "sublabel": "leaf [12]",
        "kind": "leaf",
        "parentId": "C",
        "step": 6
      }
    ],
    "stepNotes": {
      "1": "P3 maximizes component 3 at E: max(2, 6.5) ⇒ ⟨13, 6.5, 6.5⟩.",
      "2": "P1 maximizes component 1 at M over {[5], [10]} ⇒ ⟨5, 10, 5⟩.",
      "3": "P3 maximizes component 3 at F: max(5, 5.5) ⇒ ⟨11, 5.5, 5.5⟩.",
      "4": "P2 maximizes component 2 at B: max(6.5, 5.5, 8) ⇒ ⟨8, 8, 16⟩.",
      "5": "Under C: N = ⟨4, 8, 4⟩, O = ⟨6, 12, 6⟩; P3 maximizes component 3 at H ⇒ ⟨6, 12, 6⟩.",
      "6": "P2 maximizes component 2 at C: max(12, 6) ⇒ ⟨6, 12, 6⟩.",
      "7": "P1 maximizes component 1 at root A: max(8, 6) ⇒ ⟨8, 8, 16⟩. ★ Choose LEFT (B)."
    }
  },
  "exam-jan-2021|jan2021-q2|jan2021-q2a|0": {
    "type": "game-tree",
    "title": "Jan 2021 Q2(a) — Original Tree (17 explored, 6 saved, v = 7)",
    "nodes": [
      {
        "id": "A",
        "label": "A",
        "sublabel": "v = 7, α = 7 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "B",
        "label": "B",
        "sublabel": "v = 3, β = 3",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 2
      },
      {
        "id": "E",
        "label": "E = 5",
        "kind": "leaf",
        "parentId": "B",
        "step": 2
      },
      {
        "id": "F",
        "label": "F = 3",
        "kind": "leaf",
        "parentId": "B",
        "step": 2
      },
      {
        "id": "C",
        "label": "C",
        "sublabel": "v = 2, β = 2 ≤ α",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 3
      },
      {
        "id": "G",
        "label": "G = 6",
        "kind": "leaf",
        "parentId": "C",
        "step": 3
      },
      {
        "id": "H",
        "label": "H",
        "sublabel": "v = 2",
        "badge": "MAX",
        "kind": "max",
        "parentId": "C",
        "step": 4
      },
      {
        "id": "L",
        "label": "L",
        "sublabel": "v = 1",
        "badge": "MIN",
        "kind": "min",
        "parentId": "H",
        "step": 4
      },
      {
        "id": "R",
        "label": "R = 5",
        "kind": "leaf",
        "parentId": "L",
        "step": 4
      },
      {
        "id": "S",
        "label": "S = 1",
        "kind": "leaf",
        "parentId": "L",
        "step": 4
      },
      {
        "id": "T",
        "label": "✂ T = 9",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "L",
        "pruned": true,
        "step": 4
      },
      {
        "id": "M",
        "label": "M = 2",
        "kind": "leaf",
        "parentId": "H",
        "step": 5
      },
      {
        "id": "I",
        "label": "✂ I",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "C",
        "pruned": true,
        "step": 6
      },
      {
        "id": "N",
        "label": "✂ N",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 6
      },
      {
        "id": "Nt",
        "label": "✂ Ñ",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 6
      },
      {
        "id": "O",
        "label": "✂ O",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 6
      },
      {
        "id": "D",
        "label": "D",
        "sublabel": "v = 7 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "highlight": true,
        "step": 7
      },
      {
        "id": "J",
        "label": "J",
        "sublabel": "v = 9",
        "badge": "MAX",
        "kind": "max",
        "parentId": "D",
        "step": 7
      },
      {
        "id": "P",
        "label": "P",
        "sublabel": "v = 1",
        "badge": "MIN",
        "kind": "min",
        "parentId": "J",
        "step": 7
      },
      {
        "id": "U",
        "label": "U = 1",
        "kind": "leaf",
        "parentId": "P",
        "step": 7
      },
      {
        "id": "V",
        "label": "✂ V = 2",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "P",
        "pruned": true,
        "step": 7
      },
      {
        "id": "Q",
        "label": "Q = 9",
        "kind": "leaf",
        "parentId": "J",
        "step": 8
      },
      {
        "id": "K",
        "label": "K = 7",
        "kind": "leaf",
        "parentId": "D",
        "highlight": true,
        "step": 9
      }
    ],
    "stepNotes": {
      "1": "Initialize root A (MAX) with α = −∞, β = +∞.",
      "2": "B (MIN) explores E = 5, F = 3 ⇒ B = 3. A updates α = 3.",
      "3": "C (MIN, α = 3) explores G = 6 ⇒ β = 6.",
      "4": "H → L (MIN, α = 3) sees R = 5, S = 1 ⇒ β = 1 ≤ α = 3. ✂ Pruned T = 9.",
      "5": "H explores M = 2 ⇒ H returns 2.",
      "6": "C updates β = 2 ≤ α = 3. ✂ Pruned I and children {N, Ñ, O}.",
      "7": "D (MIN, α = 3) → J → P (MIN, α = 3) sees U = 1 ⇒ β = 1 ≤ α = 3. ✂ Pruned V = 2.",
      "8": "J explores Q = 9 ⇒ J = 9, D sets β = 9.",
      "9": "D explores K = 7 ⇒ D = 7. A updates α = 7 and chooses D!"
    }
  },
  "exam-jan-2021|jan2021-q2|jan2021-q2b|1": {
    "type": "game-tree",
    "title": "Jan 2021 Q2(b) — Optimally Reordered Tree (9 explored, 14 saved)",
    "nodes": [
      {
        "id": "A",
        "label": "A",
        "sublabel": "v = 7, α = 7 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "D",
        "label": "D",
        "sublabel": "v = 7 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "highlight": true,
        "step": 2
      },
      {
        "id": "K",
        "label": "K = 7",
        "kind": "leaf",
        "parentId": "D",
        "highlight": true,
        "step": 2
      },
      {
        "id": "J",
        "label": "J",
        "sublabel": "v = 9, β = 7",
        "badge": "MAX",
        "kind": "max",
        "parentId": "D",
        "step": 3
      },
      {
        "id": "Q",
        "label": "Q = 9",
        "kind": "leaf",
        "parentId": "J",
        "step": 3
      },
      {
        "id": "P",
        "label": "✂ P",
        "sublabel": "pruned",
        "badge": "MIN",
        "kind": "pruned",
        "parentId": "J",
        "pruned": true,
        "step": 3
      },
      {
        "id": "U",
        "label": "✂ U",
        "kind": "pruned",
        "parentId": "P",
        "pruned": true,
        "step": 3
      },
      {
        "id": "V",
        "label": "✂ V",
        "kind": "pruned",
        "parentId": "P",
        "pruned": true,
        "step": 3
      },
      {
        "id": "B",
        "label": "B",
        "sublabel": "v = 5, β = 5 ≤ α",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 4
      },
      {
        "id": "E",
        "label": "E = 5",
        "kind": "leaf",
        "parentId": "B",
        "step": 4
      },
      {
        "id": "F",
        "label": "✂ F = 3",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "B",
        "pruned": true,
        "step": 4
      },
      {
        "id": "C",
        "label": "C",
        "sublabel": "v = 6, β = 6 ≤ α",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 5
      },
      {
        "id": "G",
        "label": "G = 6",
        "kind": "leaf",
        "parentId": "C",
        "step": 5
      },
      {
        "id": "H",
        "label": "✂ H",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "C",
        "pruned": true,
        "step": 5
      },
      {
        "id": "L",
        "label": "✂ L",
        "badge": "MIN",
        "kind": "pruned",
        "parentId": "H",
        "pruned": true,
        "step": 5
      },
      {
        "id": "R",
        "label": "✂ R",
        "kind": "pruned",
        "parentId": "L",
        "pruned": true,
        "step": 5
      },
      {
        "id": "S",
        "label": "✂ S",
        "kind": "pruned",
        "parentId": "L",
        "pruned": true,
        "step": 5
      },
      {
        "id": "T",
        "label": "✂ T",
        "kind": "pruned",
        "parentId": "L",
        "pruned": true,
        "step": 5
      },
      {
        "id": "M",
        "label": "✂ M",
        "kind": "pruned",
        "parentId": "H",
        "pruned": true,
        "step": 5
      },
      {
        "id": "I",
        "label": "✂ I",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "C",
        "pruned": true,
        "step": 5
      },
      {
        "id": "N",
        "label": "✂ N",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 5
      },
      {
        "id": "Nt",
        "label": "✂ Ñ",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 5
      },
      {
        "id": "O",
        "label": "✂ O",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 5
      }
    ],
    "stepNotes": {
      "1": "Initialize root A (MAX) with α = −∞, β = +∞.",
      "2": "Best child D first: explores K = 7 ⇒ D sets β = 7.",
      "3": "J (MAX, β = 7) explores Q = 9 ⇒ α = 9 ≥ β = 7. ✂ Pruned P and {U, V}. D returns 7 ⇒ A sets α = 7.",
      "4": "B (MIN, α = 7) explores E = 5 ⇒ β = 5 ≤ α = 7. ✂ Pruned F = 3.",
      "5": "C (MIN, α = 7) explores G = 6 ⇒ β = 6 ≤ α = 7. ✂ Pruned H (and L, M, R, S, T) and I (and N, Ñ, O). Only 9 nodes visited!"
    }
  },
  "exam-jun-2019|jun2019-q2|jun2019-q2a|2": {
    "type": "game-tree",
    "title": "Jun 2019 Q2 — Alpha-Beta Tree (v = 45, 9 leaves pruned)",
    "nodes": [
      {
        "id": "R",
        "label": "R",
        "sublabel": "v = 45, α = 45 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "M1",
        "label": "M1",
        "sublabel": "v = 34, β = 34",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 2
      },
      {
        "id": "X1",
        "label": "X1",
        "sublabel": "v = 35",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 2
      },
      {
        "id": "l1",
        "label": "-38",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "l2",
        "label": "-16",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "l3",
        "label": "35",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "X2",
        "label": "X2",
        "sublabel": "v ≥ 39",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 3
      },
      {
        "id": "l4",
        "label": "39",
        "kind": "leaf",
        "parentId": "X2",
        "step": 3
      },
      {
        "id": "l5",
        "label": "✂ -16",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X2",
        "pruned": true,
        "step": 3
      },
      {
        "id": "l6",
        "label": "✂ 9",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X2",
        "pruned": true,
        "step": 3
      },
      {
        "id": "X3",
        "label": "X3",
        "sublabel": "v = 34",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 4
      },
      {
        "id": "l7",
        "label": "17",
        "kind": "leaf",
        "parentId": "X3",
        "step": 4
      },
      {
        "id": "l8",
        "label": "-31",
        "kind": "leaf",
        "parentId": "X3",
        "step": 4
      },
      {
        "id": "l9",
        "label": "34",
        "kind": "leaf",
        "parentId": "X3",
        "step": 4
      },
      {
        "id": "M2",
        "label": "M2",
        "sublabel": "v ≤ 19, β = 19",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 5
      },
      {
        "id": "X4",
        "label": "X4",
        "sublabel": "v = 19",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M2",
        "step": 5
      },
      {
        "id": "l10",
        "label": "8",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "l11",
        "label": "14",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "l12",
        "label": "19",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "X5",
        "label": "✂ X5",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "M2",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l13",
        "label": "✂ -29",
        "kind": "pruned",
        "parentId": "X5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l14",
        "label": "✂ 27",
        "kind": "pruned",
        "parentId": "X5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l15",
        "label": "✂ 20",
        "kind": "pruned",
        "parentId": "X5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "X6",
        "label": "✂ X6",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "M2",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l16",
        "label": "✂ -22",
        "kind": "pruned",
        "parentId": "X6",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l17",
        "label": "✂ -15",
        "kind": "pruned",
        "parentId": "X6",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l18",
        "label": "✂ -24",
        "kind": "pruned",
        "parentId": "X6",
        "pruned": true,
        "step": 6
      },
      {
        "id": "M3",
        "label": "M3",
        "sublabel": "v = 45 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "highlight": true,
        "step": 7
      },
      {
        "id": "X7",
        "label": "X7",
        "sublabel": "v = 50",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 7
      },
      {
        "id": "l19",
        "label": "20",
        "kind": "leaf",
        "parentId": "X7",
        "step": 7
      },
      {
        "id": "l20",
        "label": "30",
        "kind": "leaf",
        "parentId": "X7",
        "step": 7
      },
      {
        "id": "l21",
        "label": "50",
        "kind": "leaf",
        "parentId": "X7",
        "step": 7
      },
      {
        "id": "X8",
        "label": "X8",
        "sublabel": "v = 45",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "highlight": true,
        "step": 8
      },
      {
        "id": "l22",
        "label": "-41",
        "kind": "leaf",
        "parentId": "X8",
        "step": 8
      },
      {
        "id": "l23",
        "label": "45",
        "kind": "leaf",
        "parentId": "X8",
        "highlight": true,
        "step": 8
      },
      {
        "id": "l24",
        "label": "-5",
        "kind": "leaf",
        "parentId": "X8",
        "step": 8
      },
      {
        "id": "X9",
        "label": "X9",
        "sublabel": "v ≥ 48",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 9
      },
      {
        "id": "l25",
        "label": "-11",
        "kind": "leaf",
        "parentId": "X9",
        "step": 9
      },
      {
        "id": "l26",
        "label": "48",
        "kind": "leaf",
        "parentId": "X9",
        "step": 9
      },
      {
        "id": "l27",
        "label": "✂ 3",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X9",
        "pruned": true,
        "step": 9
      }
    ],
    "stepNotes": {
      "1": "Initialize root R (MAX) with α = −∞, β = +∞.",
      "2": "M1 → X1 evaluates {−38, −16, 35} ⇒ X1 = 35, M1 sets β = 35.",
      "3": "X2 sees 39 ⇒ α = 39 ≥ β = 35. ✂ Pruned leaves −16 and 9.",
      "4": "X3 evaluates {17, −31, 34} ⇒ X3 = 34. M1 returns 34 ⇒ R sets α = 34.",
      "5": "M2 (α = 34) → X4 evaluates {8, 14, 19} ⇒ X4 = 19, M2 sets β = 19.",
      "6": "At M2: α = 34 ≥ β = 19. ✂ Pruned entire subtrees X5 {−29, 27, 20} and X6 {−22, −15, −24} (6 leaves!).",
      "7": "M3 (α = 34) → X7 evaluates {20, 30, 50} ⇒ X7 = 50, M3 sets β = 50.",
      "8": "X8 evaluates {−41, 45, −5} ⇒ X8 = 45, M3 updates β = 45.",
      "9": "X9 sees −11, then 48 ⇒ α = 48 ≥ β = 45. ✂ Pruned leaf 3. R chooses M3 with v = 45!"
    }
  },
  "exam-jan-2019|jan2019-q2|jan2019-q2a|2": {
    "type": "game-tree",
    "title": "Jan 2019 Q2 — Alpha-Beta Tree (v = 15, α = β Equality Cutoff!)",
    "nodes": [
      {
        "id": "R",
        "label": "R",
        "sublabel": "v = 15, α = 15 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "M1",
        "label": "M1",
        "sublabel": "v = 11, β = 11",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 2
      },
      {
        "id": "X1",
        "label": "X1",
        "sublabel": "v = 16",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 2
      },
      {
        "id": "l1",
        "label": "5",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "l2",
        "label": "-19",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "l3",
        "label": "16",
        "kind": "leaf",
        "parentId": "X1",
        "step": 2
      },
      {
        "id": "X2",
        "label": "X2",
        "sublabel": "v = 11",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 3
      },
      {
        "id": "l4",
        "label": "-4",
        "kind": "leaf",
        "parentId": "X2",
        "step": 3
      },
      {
        "id": "l5",
        "label": "11",
        "kind": "leaf",
        "parentId": "X2",
        "step": 3
      },
      {
        "id": "l6",
        "label": "-17",
        "kind": "leaf",
        "parentId": "X2",
        "step": 3
      },
      {
        "id": "X3",
        "label": "X3",
        "sublabel": "v ≥ 16",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 4
      },
      {
        "id": "l7",
        "label": "5",
        "kind": "leaf",
        "parentId": "X3",
        "step": 4
      },
      {
        "id": "l8",
        "label": "16",
        "kind": "leaf",
        "parentId": "X3",
        "step": 4
      },
      {
        "id": "l9",
        "label": "✂ -1",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X3",
        "pruned": true,
        "step": 4
      },
      {
        "id": "M2",
        "label": "M2",
        "sublabel": "v ≤ -4, β = -4",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 5
      },
      {
        "id": "X4",
        "label": "X4",
        "sublabel": "v = -4",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M2",
        "step": 5
      },
      {
        "id": "l10",
        "label": "-14",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "l11",
        "label": "-4",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "l12",
        "label": "-13",
        "kind": "leaf",
        "parentId": "X4",
        "step": 5
      },
      {
        "id": "X5",
        "label": "✂ X5",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "M2",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l13",
        "label": "✂ 14",
        "kind": "pruned",
        "parentId": "X5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l14",
        "label": "✂ 13",
        "kind": "pruned",
        "parentId": "X5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l15",
        "label": "✂ 10",
        "kind": "pruned",
        "parentId": "X5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "X6",
        "label": "✂ X6",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "M2",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l16",
        "label": "✂ 4",
        "kind": "pruned",
        "parentId": "X6",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l17",
        "label": "✂ 9",
        "kind": "pruned",
        "parentId": "X6",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l18",
        "label": "✂ 3",
        "kind": "pruned",
        "parentId": "X6",
        "pruned": true,
        "step": 6
      },
      {
        "id": "M3",
        "label": "M3",
        "sublabel": "v = 15 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "highlight": true,
        "step": 7
      },
      {
        "id": "X7",
        "label": "X7",
        "sublabel": "v = 15",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "highlight": true,
        "step": 7
      },
      {
        "id": "l19",
        "label": "15",
        "kind": "leaf",
        "parentId": "X7",
        "highlight": true,
        "step": 7
      },
      {
        "id": "l20",
        "label": "-11",
        "kind": "leaf",
        "parentId": "X7",
        "step": 7
      },
      {
        "id": "l21",
        "label": "9",
        "kind": "leaf",
        "parentId": "X7",
        "step": 7
      },
      {
        "id": "X8",
        "label": "X8",
        "sublabel": "v ≥ 15",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 8
      },
      {
        "id": "l22",
        "label": "15",
        "kind": "leaf",
        "parentId": "X8",
        "step": 8
      },
      {
        "id": "l23",
        "label": "✂ 8",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X8",
        "pruned": true,
        "step": 8
      },
      {
        "id": "l24",
        "label": "✂ -3",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "X8",
        "pruned": true,
        "step": 8
      },
      {
        "id": "X9",
        "label": "X9",
        "sublabel": "v = 19",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 9
      },
      {
        "id": "l25",
        "label": "-16",
        "kind": "leaf",
        "parentId": "X9",
        "step": 9
      },
      {
        "id": "l26",
        "label": "-16",
        "kind": "leaf",
        "parentId": "X9",
        "step": 9
      },
      {
        "id": "l27",
        "label": "19",
        "kind": "leaf",
        "parentId": "X9",
        "step": 9
      }
    ],
    "stepNotes": {
      "1": "Initialize root R (MAX) with α = −∞, β = +∞.",
      "2": "M1 → X1 evaluates {5, −19, 16} ⇒ X1 = 16, M1 sets β = 16.",
      "3": "X2 evaluates {−4, 11, −17} ⇒ X2 = 11, M1 updates β = 11.",
      "4": "X3 sees 5, then 16 ⇒ α = 16 ≥ β = 11. ✂ Pruned leaf −1. M1 returns 11 ⇒ R sets α = 11.",
      "5": "M2 (α = 11) → X4 evaluates {−14, −4, −13} ⇒ X4 = −4, M2 sets β = −4.",
      "6": "At M2: α = 11 ≥ β = −4. ✂ Pruned entire subtrees X5 {14, 13, 10} and X6 {4, 9, 3} (6 leaves!).",
      "7": "M3 (α = 11) → X7 evaluates {15, −11, 9} ⇒ X7 = 15, M3 sets β = 15.",
      "8": "X8 sees 15 ⇒ α = 15 ≥ β = 15 (equality cutoff!). ✂ Pruned leaves 8 and −3.",
      "9": "X9 evaluates {−16, −16, 19} ⇒ X9 = 19. M3 returns 15 ⇒ R chooses M3 with v = 15!"
    }
  },
  "ex-collection-2526|col2526-p3|col2526-p3-sol|1": {
    "type": "game-tree",
    "title": "Collection 25/26 P3 — Alpha-Beta Tree (v = 12, Optimal: M3)",
    "nodes": [
      {
        "id": "R",
        "label": "Root",
        "sublabel": "v = 12, α = 12 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "M1",
        "label": "M1",
        "sublabel": "v = 0, β = 0",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 2
      },
      {
        "id": "A1",
        "label": "A1",
        "sublabel": "v = 0",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 2
      },
      {
        "id": "l1",
        "label": "-7",
        "kind": "leaf",
        "parentId": "A1",
        "step": 2
      },
      {
        "id": "l2",
        "label": "0",
        "kind": "leaf",
        "parentId": "A1",
        "step": 2
      },
      {
        "id": "l3",
        "label": "-3",
        "kind": "leaf",
        "parentId": "A1",
        "step": 2
      },
      {
        "id": "A2",
        "label": "A2",
        "sublabel": "v ≥ 0",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 3
      },
      {
        "id": "l4",
        "label": "0",
        "kind": "leaf",
        "parentId": "A2",
        "step": 3
      },
      {
        "id": "l5",
        "label": "✂ -1",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "A2",
        "pruned": true,
        "step": 3
      },
      {
        "id": "l6",
        "label": "✂ -16",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "A2",
        "pruned": true,
        "step": 3
      },
      {
        "id": "A3",
        "label": "A3",
        "sublabel": "v ≥ 19",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 4
      },
      {
        "id": "l7",
        "label": "-4",
        "kind": "leaf",
        "parentId": "A3",
        "step": 4
      },
      {
        "id": "l8",
        "label": "19",
        "kind": "leaf",
        "parentId": "A3",
        "step": 4
      },
      {
        "id": "l9",
        "label": "✂ 0",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "A3",
        "pruned": true,
        "step": 4
      },
      {
        "id": "M2",
        "label": "M2",
        "sublabel": "v = -3, β = -3",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 5
      },
      {
        "id": "A4",
        "label": "A4",
        "sublabel": "v = 9",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M2",
        "step": 5
      },
      {
        "id": "l10",
        "label": "1",
        "kind": "leaf",
        "parentId": "A4",
        "step": 5
      },
      {
        "id": "l11",
        "label": "6",
        "kind": "leaf",
        "parentId": "A4",
        "step": 5
      },
      {
        "id": "l12",
        "label": "9",
        "kind": "leaf",
        "parentId": "A4",
        "step": 5
      },
      {
        "id": "A5",
        "label": "A5",
        "sublabel": "v = -3",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M2",
        "step": 6
      },
      {
        "id": "l13",
        "label": "-3",
        "kind": "leaf",
        "parentId": "A5",
        "step": 6
      },
      {
        "id": "l14",
        "label": "-4",
        "kind": "leaf",
        "parentId": "A5",
        "step": 6
      },
      {
        "id": "l15",
        "label": "-7",
        "kind": "leaf",
        "parentId": "A5",
        "step": 6
      },
      {
        "id": "A6",
        "label": "✂ A6",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "M2",
        "pruned": true,
        "step": 7
      },
      {
        "id": "l16",
        "label": "✂ -14",
        "kind": "pruned",
        "parentId": "A6",
        "pruned": true,
        "step": 7
      },
      {
        "id": "l17",
        "label": "✂ -13",
        "kind": "pruned",
        "parentId": "A6",
        "pruned": true,
        "step": 7
      },
      {
        "id": "l18",
        "label": "✂ -16",
        "kind": "pruned",
        "parentId": "A6",
        "pruned": true,
        "step": 7
      },
      {
        "id": "M3",
        "label": "M3",
        "sublabel": "v = 12 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "highlight": true,
        "step": 8
      },
      {
        "id": "A7",
        "label": "A7",
        "sublabel": "v = 17",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 8
      },
      {
        "id": "l19",
        "label": "-3",
        "kind": "leaf",
        "parentId": "A7",
        "step": 8
      },
      {
        "id": "l20",
        "label": "-17",
        "kind": "leaf",
        "parentId": "A7",
        "step": 8
      },
      {
        "id": "l21",
        "label": "17",
        "kind": "leaf",
        "parentId": "A7",
        "step": 8
      },
      {
        "id": "A8",
        "label": "A8",
        "sublabel": "v = 16",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 9
      },
      {
        "id": "l22",
        "label": "-16",
        "kind": "leaf",
        "parentId": "A8",
        "step": 9
      },
      {
        "id": "l23",
        "label": "16",
        "kind": "leaf",
        "parentId": "A8",
        "step": 9
      },
      {
        "id": "l24",
        "label": "11",
        "kind": "leaf",
        "parentId": "A8",
        "step": 9
      },
      {
        "id": "A9",
        "label": "A9",
        "sublabel": "v = 12",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "highlight": true,
        "step": 10
      },
      {
        "id": "l25",
        "label": "12",
        "kind": "leaf",
        "parentId": "A9",
        "highlight": true,
        "step": 10
      },
      {
        "id": "l26",
        "label": "0",
        "kind": "leaf",
        "parentId": "A9",
        "step": 10
      },
      {
        "id": "l27",
        "label": "8",
        "kind": "leaf",
        "parentId": "A9",
        "step": 10
      }
    ],
    "stepNotes": {
      "1": "Initialize Root MAX with α = −∞, β = +∞.",
      "2": "M1 → A1 evaluates {−7, 0, −3} ⇒ A1 = 0, M1 sets β = 0.",
      "3": "A2 sees 0 ⇒ α = 0 ≥ β = 0 (equality cutoff!). ✂ Pruned leaves −1 and −16.",
      "4": "A3 sees −4, then 19 ⇒ α = 19 ≥ β = 0. ✂ Pruned leaf 0. M1 returns 0 ⇒ Root sets α = 0.",
      "5": "M2 (α = 0) → A4 evaluates {1, 6, 9} ⇒ A4 = 9, M2 sets β = 9.",
      "6": "A5 evaluates {−3, −4, −7} ⇒ A5 = −3, M2 updates β = −3.",
      "7": "At M2: α = 0 ≥ β = −3. ✂ Pruned entire MAX node A6 and leaves {−14, −13, −16}.",
      "8": "M3 (α = 0) → A7 evaluates {−3, −17, 17} ⇒ A7 = 17, M3 sets β = 17.",
      "9": "A8 evaluates {−16, 16, 11} ⇒ A8 = 16, M3 updates β = 16.",
      "10": "A9 evaluates {12, 0, 8} ⇒ A9 = 12, M3 returns 12. Root chooses M3 with v = 12!"
    }
  },
  "ex-collection-2526|col2526-p4|col2526-p4-sol|0": {
    "type": "game-tree",
    "title": "Collection 25/26 P4 — Alpha-Beta Tree (v = 11, Optimal: M3)",
    "nodes": [
      {
        "id": "R",
        "label": "Root",
        "sublabel": "v = 11, α = 11 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "M1",
        "label": "M1",
        "sublabel": "v = 8, β = 8",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 2
      },
      {
        "id": "A1",
        "label": "A1",
        "sublabel": "v = 8",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 2
      },
      {
        "id": "l1",
        "label": "3",
        "kind": "leaf",
        "parentId": "A1",
        "step": 2
      },
      {
        "id": "l2",
        "label": "6",
        "kind": "leaf",
        "parentId": "A1",
        "step": 2
      },
      {
        "id": "l3",
        "label": "8",
        "kind": "leaf",
        "parentId": "A1",
        "step": 2
      },
      {
        "id": "A2",
        "label": "A2",
        "sublabel": "v = 15",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 3
      },
      {
        "id": "l4",
        "label": "7",
        "kind": "leaf",
        "parentId": "A2",
        "step": 3
      },
      {
        "id": "l5",
        "label": "7",
        "kind": "leaf",
        "parentId": "A2",
        "step": 3
      },
      {
        "id": "l6",
        "label": "15",
        "kind": "leaf",
        "parentId": "A2",
        "step": 3
      },
      {
        "id": "A3",
        "label": "A3",
        "sublabel": "v ≥ 8",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M1",
        "step": 4
      },
      {
        "id": "l7",
        "label": "8",
        "kind": "leaf",
        "parentId": "A3",
        "step": 4
      },
      {
        "id": "l8",
        "label": "✂ -2",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "A3",
        "pruned": true,
        "step": 4
      },
      {
        "id": "l9",
        "label": "✂ 15",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "A3",
        "pruned": true,
        "step": 4
      },
      {
        "id": "M2",
        "label": "M2",
        "sublabel": "v = 5, β = 5",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 5
      },
      {
        "id": "A4",
        "label": "A4",
        "sublabel": "v = 5",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M2",
        "step": 5
      },
      {
        "id": "l10",
        "label": "5",
        "kind": "leaf",
        "parentId": "A4",
        "step": 5
      },
      {
        "id": "l11",
        "label": "2",
        "kind": "leaf",
        "parentId": "A4",
        "step": 5
      },
      {
        "id": "l12",
        "label": "1",
        "kind": "leaf",
        "parentId": "A4",
        "step": 5
      },
      {
        "id": "A5",
        "label": "✂ A5",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "M2",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l13",
        "label": "✂ 3",
        "kind": "pruned",
        "parentId": "A5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l14",
        "label": "✂ 4",
        "kind": "pruned",
        "parentId": "A5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l15",
        "label": "✂ 1",
        "kind": "pruned",
        "parentId": "A5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "A6",
        "label": "✂ A6",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "M2",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l16",
        "label": "✂ -7",
        "kind": "pruned",
        "parentId": "A6",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l17",
        "label": "✂ 5",
        "kind": "pruned",
        "parentId": "A6",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l18",
        "label": "✂ 6",
        "kind": "pruned",
        "parentId": "A6",
        "pruned": true,
        "step": 6
      },
      {
        "id": "M3",
        "label": "M3",
        "sublabel": "v = 11 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "highlight": true,
        "step": 7
      },
      {
        "id": "A7",
        "label": "A7",
        "sublabel": "v = 16",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 7
      },
      {
        "id": "l19",
        "label": "5",
        "kind": "leaf",
        "parentId": "A7",
        "step": 7
      },
      {
        "id": "l20",
        "label": "-5",
        "kind": "leaf",
        "parentId": "A7",
        "step": 7
      },
      {
        "id": "l21",
        "label": "16",
        "kind": "leaf",
        "parentId": "A7",
        "step": 7
      },
      {
        "id": "A8",
        "label": "A8",
        "sublabel": "v ≥ 16",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "step": 8
      },
      {
        "id": "l22",
        "label": "-8",
        "kind": "leaf",
        "parentId": "A8",
        "step": 8
      },
      {
        "id": "l23",
        "label": "16",
        "kind": "leaf",
        "parentId": "A8",
        "step": 8
      },
      {
        "id": "l24",
        "label": "✂ 8",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "A8",
        "pruned": true,
        "step": 8
      },
      {
        "id": "A9",
        "label": "A9",
        "sublabel": "v = 11",
        "badge": "MAX",
        "kind": "max",
        "parentId": "M3",
        "highlight": true,
        "step": 9
      },
      {
        "id": "l25",
        "label": "11",
        "kind": "leaf",
        "parentId": "A9",
        "highlight": true,
        "step": 9
      },
      {
        "id": "l26",
        "label": "10",
        "kind": "leaf",
        "parentId": "A9",
        "step": 9
      },
      {
        "id": "l27",
        "label": "0",
        "kind": "leaf",
        "parentId": "A9",
        "step": 9
      }
    ],
    "stepNotes": {
      "1": "Initialize Root MAX with α = −∞, β = +∞.",
      "2": "M1 → A1 evaluates {3, 6, 8} ⇒ A1 = 8, M1 sets β = 8.",
      "3": "A2 evaluates {7, 7, 15} ⇒ A2 = 15 (no cutoff before last leaf).",
      "4": "A3 sees 8 ⇒ α = 8 ≥ β = 8 (equality cutoff!). ✂ Pruned leaves −2 and 15. M1 returns 8 ⇒ Root sets α = 8.",
      "5": "M2 (α = 8) → A4 evaluates {5, 2, 1} ⇒ A4 = 5, M2 sets β = 5.",
      "6": "At M2: α = 8 ≥ β = 5. ✂ Pruned entire subtrees A5 {3, 4, 1} and A6 {−7, 5, 6} (6 leaves!).",
      "7": "M3 (α = 8) → A7 evaluates {5, −5, 16} ⇒ A7 = 16, M3 sets β = 16.",
      "8": "A8 sees −8, then 16 ⇒ α = 16 ≥ β = 16 (equality cutoff!). ✂ Pruned leaf 8.",
      "9": "A9 evaluates {11, 10, 0} ⇒ A9 = 11, M3 returns 11. Root chooses M3 with v = 11!"
    }
  },
  "ex-to-submit-2122|pts2122-p3|pts2122-p3a|1": {
    "type": "game-tree",
    "title": "Problems to Submit 21/22 P3(a) — Original Tree (17 visited, 6 pruned)",
    "nodes": [
      {
        "id": "A",
        "label": "A",
        "sublabel": "v = 7, α = 7 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "B",
        "label": "B",
        "sublabel": "v = 3",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 2
      },
      {
        "id": "E",
        "label": "E = 5",
        "kind": "leaf",
        "parentId": "B",
        "step": 2
      },
      {
        "id": "F",
        "label": "F = 3",
        "kind": "leaf",
        "parentId": "B",
        "step": 2
      },
      {
        "id": "C",
        "label": "C",
        "sublabel": "v = 2",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 3
      },
      {
        "id": "G",
        "label": "G = 6",
        "kind": "leaf",
        "parentId": "C",
        "step": 3
      },
      {
        "id": "H",
        "label": "H",
        "sublabel": "v = 2",
        "badge": "MAX",
        "kind": "max",
        "parentId": "C",
        "step": 4
      },
      {
        "id": "L",
        "label": "L",
        "sublabel": "v = 1",
        "badge": "MIN",
        "kind": "min",
        "parentId": "H",
        "step": 4
      },
      {
        "id": "R",
        "label": "R = 5",
        "kind": "leaf",
        "parentId": "L",
        "step": 4
      },
      {
        "id": "S",
        "label": "S = 1",
        "kind": "leaf",
        "parentId": "L",
        "step": 4
      },
      {
        "id": "T",
        "label": "✂ T",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "L",
        "pruned": true,
        "step": 4
      },
      {
        "id": "M",
        "label": "M = 2",
        "kind": "leaf",
        "parentId": "H",
        "step": 5
      },
      {
        "id": "I",
        "label": "✂ I",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "C",
        "pruned": true,
        "step": 6
      },
      {
        "id": "N",
        "label": "✂ N",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 6
      },
      {
        "id": "Nt",
        "label": "✂ Ñ",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 6
      },
      {
        "id": "O",
        "label": "✂ O",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 6
      },
      {
        "id": "D",
        "label": "D",
        "sublabel": "v = 7 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "highlight": true,
        "step": 7
      },
      {
        "id": "J",
        "label": "J",
        "sublabel": "v = 9",
        "badge": "MAX",
        "kind": "max",
        "parentId": "D",
        "step": 7
      },
      {
        "id": "P",
        "label": "P",
        "sublabel": "v = 1",
        "badge": "MIN",
        "kind": "min",
        "parentId": "J",
        "step": 7
      },
      {
        "id": "U",
        "label": "U = 1",
        "kind": "leaf",
        "parentId": "P",
        "step": 7
      },
      {
        "id": "V",
        "label": "✂ V",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "P",
        "pruned": true,
        "step": 7
      },
      {
        "id": "Q",
        "label": "Q = 9",
        "kind": "leaf",
        "parentId": "J",
        "step": 8
      },
      {
        "id": "K",
        "label": "K = 7",
        "kind": "leaf",
        "parentId": "D",
        "highlight": true,
        "step": 9
      }
    ],
    "stepNotes": {
      "1": "Initialize root A (MAX) with α = −∞, β = +∞.",
      "2": "B (MIN) visits E = 5, F = 3 ⇒ B = 3. A sets α = 3.",
      "3": "C (MIN, α = 3) visits G = 6 ⇒ β = 6.",
      "4": "H → L (MIN, α = 3) visits R = 5, S = 1 ⇒ β = 1 ≤ α = 3. ✂ Pruned T.",
      "5": "H visits M = 2 ⇒ H returns 2.",
      "6": "C sets β = 2 ≤ α = 3. ✂ Pruned I and children {N, Ñ, O}.",
      "7": "D (MIN, α = 3) → J → P (MIN, α = 3) visits U = 1 ⇒ β = 1 ≤ α = 3. ✂ Pruned V.",
      "8": "J visits Q = 9 ⇒ J = 9, D sets β = 9.",
      "9": "D visits K = 7 ⇒ D = 7. A chooses D (BEST) with v = 7! (17 visited, 6 pruned)"
    }
  },
  "ex-to-submit-2122|pts2122-p3|pts2122-p3b|1": {
    "type": "game-tree",
    "title": "Problems to Submit 21/22 P3(b) — Maximally Pruned Tree (9 visited, 14 pruned)",
    "nodes": [
      {
        "id": "A",
        "label": "A",
        "sublabel": "v = 7, α = 7 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "D",
        "label": "D",
        "sublabel": "v = 7 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "highlight": true,
        "step": 2
      },
      {
        "id": "K",
        "label": "K = 7",
        "kind": "leaf",
        "parentId": "D",
        "highlight": true,
        "step": 2
      },
      {
        "id": "J",
        "label": "J",
        "sublabel": "v = 9",
        "badge": "MAX",
        "kind": "max",
        "parentId": "D",
        "step": 3
      },
      {
        "id": "Q",
        "label": "Q = 9",
        "kind": "leaf",
        "parentId": "J",
        "step": 3
      },
      {
        "id": "P",
        "label": "✂ P",
        "sublabel": "pruned",
        "badge": "MIN",
        "kind": "pruned",
        "parentId": "J",
        "pruned": true,
        "step": 3
      },
      {
        "id": "U",
        "label": "✂ U",
        "kind": "pruned",
        "parentId": "P",
        "pruned": true,
        "step": 3
      },
      {
        "id": "V",
        "label": "✂ V",
        "kind": "pruned",
        "parentId": "P",
        "pruned": true,
        "step": 3
      },
      {
        "id": "B",
        "label": "B",
        "sublabel": "v = 5",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 4
      },
      {
        "id": "E",
        "label": "E = 5",
        "kind": "leaf",
        "parentId": "B",
        "step": 4
      },
      {
        "id": "F",
        "label": "✂ F",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "B",
        "pruned": true,
        "step": 4
      },
      {
        "id": "C",
        "label": "C",
        "sublabel": "v = 6",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 5
      },
      {
        "id": "G",
        "label": "G = 6",
        "kind": "leaf",
        "parentId": "C",
        "step": 5
      },
      {
        "id": "H",
        "label": "✂ H",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "C",
        "pruned": true,
        "step": 5
      },
      {
        "id": "L",
        "label": "✂ L",
        "badge": "MIN",
        "kind": "pruned",
        "parentId": "H",
        "pruned": true,
        "step": 5
      },
      {
        "id": "R",
        "label": "✂ R",
        "kind": "pruned",
        "parentId": "L",
        "pruned": true,
        "step": 5
      },
      {
        "id": "S",
        "label": "✂ S",
        "kind": "pruned",
        "parentId": "L",
        "pruned": true,
        "step": 5
      },
      {
        "id": "T",
        "label": "✂ T",
        "kind": "pruned",
        "parentId": "L",
        "pruned": true,
        "step": 5
      },
      {
        "id": "M",
        "label": "✂ M",
        "kind": "pruned",
        "parentId": "H",
        "pruned": true,
        "step": 5
      },
      {
        "id": "I",
        "label": "✂ I",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "C",
        "pruned": true,
        "step": 5
      },
      {
        "id": "N",
        "label": "✂ N",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 5
      },
      {
        "id": "Nt",
        "label": "✂ Ñ",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 5
      },
      {
        "id": "O",
        "label": "✂ O",
        "kind": "pruned",
        "parentId": "I",
        "pruned": true,
        "step": 5
      }
    ],
    "stepNotes": {
      "1": "Initialize root A (MAX) with α = −∞, β = +∞.",
      "2": "Optimal ordering starts with D → K = 7 ⇒ D sets β = 7.",
      "3": "J sees Q = 9 ⇒ α = 9 ≥ β = 7. ✂ Pruned P and {U, V}. D returns 7 ⇒ A sets α = 7.",
      "4": "B sees E = 5 ⇒ β = 5 ≤ α = 7. ✂ Pruned F.",
      "5": "C sees G = 6 ⇒ β = 6 ≤ α = 7. ✂ Pruned H {L, M, R, S, T} and I {N, Ñ, O}. Total: 9 visited, 14 pruned!"
    }
  },
  "ex-to-submit-2122|pts2122-p4|pts2122-p4a|1": {
    "type": "game-tree",
    "title": "Problems to Submit 21/22 P4 — Alpha-Beta Tree (24/32 visited, 8 pruned)",
    "nodes": [
      {
        "id": "R",
        "label": "R",
        "sublabel": "v = 11, α = 11 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "A",
        "label": "A",
        "sublabel": "v = 11 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "highlight": true,
        "step": 2
      },
      {
        "id": "A1",
        "label": "A1",
        "sublabel": "v = 13",
        "badge": "MAX",
        "kind": "max",
        "parentId": "A",
        "step": 2
      },
      {
        "id": "a1l",
        "label": "4",
        "kind": "leaf",
        "parentId": "A1",
        "step": 2
      },
      {
        "id": "a1r",
        "label": "13",
        "kind": "leaf",
        "parentId": "A1",
        "step": 2
      },
      {
        "id": "A2",
        "label": "A2",
        "sublabel": "v = 11",
        "badge": "MAX",
        "kind": "max",
        "parentId": "A",
        "highlight": true,
        "step": 3
      },
      {
        "id": "A2a",
        "label": "A2a",
        "sublabel": "v = 5",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A2",
        "step": 3
      },
      {
        "id": "a2al",
        "label": "5",
        "kind": "leaf",
        "parentId": "A2a",
        "step": 3
      },
      {
        "id": "a2ar",
        "label": "10",
        "kind": "leaf",
        "parentId": "A2a",
        "step": 3
      },
      {
        "id": "a2r",
        "label": "11",
        "kind": "leaf",
        "parentId": "A2",
        "highlight": true,
        "step": 3
      },
      {
        "id": "A3",
        "label": "A3 = 16",
        "kind": "leaf",
        "parentId": "A",
        "step": 4
      },
      {
        "id": "B",
        "label": "B",
        "sublabel": "v = 9",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 5
      },
      {
        "id": "B1",
        "label": "B1",
        "sublabel": "v = 9",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B",
        "step": 5
      },
      {
        "id": "B1a",
        "label": "B1a",
        "sublabel": "v = 1",
        "badge": "MIN",
        "kind": "min",
        "parentId": "B1",
        "step": 5
      },
      {
        "id": "b1al",
        "label": "1",
        "kind": "leaf",
        "parentId": "B1a",
        "step": 5
      },
      {
        "id": "b1ar",
        "label": "✂ 8",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "B1a",
        "pruned": true,
        "step": 5
      },
      {
        "id": "b1m",
        "label": "9",
        "kind": "leaf",
        "parentId": "B1",
        "step": 6
      },
      {
        "id": "B1b",
        "label": "B1b",
        "sublabel": "v = 6",
        "badge": "MIN",
        "kind": "min",
        "parentId": "B1",
        "step": 7
      },
      {
        "id": "b1bl",
        "label": "6",
        "kind": "leaf",
        "parentId": "B1b",
        "step": 7
      },
      {
        "id": "b1br",
        "label": "✂ 12",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "B1b",
        "pruned": true,
        "step": 7
      },
      {
        "id": "B2",
        "label": "✂ 12",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "B",
        "pruned": true,
        "step": 8
      },
      {
        "id": "C",
        "label": "C",
        "sublabel": "v = 10",
        "badge": "MIN",
        "kind": "min",
        "parentId": "R",
        "step": 9
      },
      {
        "id": "C1",
        "label": "C1",
        "sublabel": "v = 10",
        "badge": "MAX",
        "kind": "max",
        "parentId": "C",
        "step": 9
      },
      {
        "id": "c1a",
        "label": "10",
        "kind": "leaf",
        "parentId": "C1",
        "step": 9
      },
      {
        "id": "c1b",
        "label": "8",
        "kind": "leaf",
        "parentId": "C1",
        "step": 9
      },
      {
        "id": "C1a",
        "label": "C1a",
        "sublabel": "v = 2",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C1",
        "step": 10
      },
      {
        "id": "c1a1",
        "label": "2",
        "kind": "leaf",
        "parentId": "C1a",
        "step": 10
      },
      {
        "id": "c1a2",
        "label": "✂ 5",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "C1a",
        "pruned": true,
        "step": 10
      },
      {
        "id": "c1a3",
        "label": "✂ 7",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "C1a",
        "pruned": true,
        "step": 10
      },
      {
        "id": "C2",
        "label": "✂ C2",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "C",
        "pruned": true,
        "step": 11
      },
      {
        "id": "c2l",
        "label": "✂ 7",
        "kind": "pruned",
        "parentId": "C2",
        "pruned": true,
        "step": 11
      },
      {
        "id": "c2r",
        "label": "✂ 4",
        "kind": "pruned",
        "parentId": "C2",
        "pruned": true,
        "step": 11
      }
    ],
    "stepNotes": {
      "1": "Initialize root R (MAX) with α = −∞, β = +∞.",
      "2": "A → A1 evaluates {4, 13} ⇒ A1 = 13, A sets β = 13.",
      "3": "A2 → A2a evaluates {5, 10} ⇒ A2a = 5; A2 then sees 11 ⇒ A2 = 11, A sets β = 11.",
      "4": "A sees A3 = 16 (no update). A returns 11 ⇒ R sets α = 11.",
      "5": "B (α = 11) → B1 → B1a sees 1 ⇒ β = 1 ≤ α = 11. ✂ Pruned leaf 8.",
      "6": "B1 sees leaf 9 ⇒ B1 sets α = 9.",
      "7": "B1b sees 6 ⇒ β = 6 ≤ α = 9 (wait: from B1). ✂ Pruned leaf 12. B1 returns 9.",
      "8": "B sets β = 9 ≤ α = 11. ✂ Pruned leaf 12 (B2).",
      "9": "C (α = 11) → C1 sees 10, 8 ⇒ C1 sets α = 10.",
      "10": "C1a sees 2 ⇒ β = 2 ≤ α = 10. ✂ Pruned leaves 5 and 7.",
      "11": "C sets β = 10 ≤ α = 11. ✂ Pruned internal node C2 and leaves {7, 4}. R chooses A with v = 11!"
    }
  },
  "ex-alphabeta-2021|ab2021-p1|ab2021-p1-a|1": {
    "type": "game-tree",
    "title": "Alpha-Beta 2021 P1(a) — Pure Minimax Backup (v = 41)",
    "nodes": [
      {
        "id": "A",
        "label": "A",
        "sublabel": "MAX = 41 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 7
      },
      {
        "id": "B1",
        "label": "B1",
        "sublabel": "MIN = 22",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 5
      },
      {
        "id": "C1",
        "label": "C1",
        "sublabel": "MAX = 61",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B1",
        "step": 2
      },
      {
        "id": "D1",
        "label": "D1",
        "sublabel": "MIN = 61",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C1",
        "step": 1
      },
      {
        "id": "l92",
        "label": "92",
        "kind": "leaf",
        "parentId": "D1",
        "step": 1
      },
      {
        "id": "l61",
        "label": "61",
        "kind": "leaf",
        "parentId": "D1",
        "step": 1
      },
      {
        "id": "C2",
        "label": "C2",
        "sublabel": "MAX = 22",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B1",
        "step": 2
      },
      {
        "id": "D2",
        "label": "D2",
        "sublabel": "MIN = 22",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C2",
        "step": 1
      },
      {
        "id": "l22",
        "label": "22",
        "kind": "leaf",
        "parentId": "D2",
        "step": 1
      },
      {
        "id": "l59",
        "label": "59",
        "kind": "leaf",
        "parentId": "D2",
        "step": 1
      },
      {
        "id": "D3",
        "label": "D3",
        "sublabel": "MIN = 10",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C2",
        "step": 1
      },
      {
        "id": "l21",
        "label": "21",
        "kind": "leaf",
        "parentId": "D3",
        "step": 1
      },
      {
        "id": "l10",
        "label": "10",
        "kind": "leaf",
        "parentId": "D3",
        "step": 1
      },
      {
        "id": "C3",
        "label": "C3",
        "sublabel": "MAX = 53",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B1",
        "step": 2
      },
      {
        "id": "D4",
        "label": "D4",
        "sublabel": "MIN = 31",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C3",
        "step": 1
      },
      {
        "id": "l64",
        "label": "64",
        "kind": "leaf",
        "parentId": "D4",
        "step": 1
      },
      {
        "id": "l31",
        "label": "31",
        "kind": "leaf",
        "parentId": "D4",
        "step": 1
      },
      {
        "id": "D5",
        "label": "D5",
        "sublabel": "MIN = 53",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C3",
        "step": 1
      },
      {
        "id": "l82",
        "label": "82",
        "kind": "leaf",
        "parentId": "D5",
        "step": 1
      },
      {
        "id": "l65",
        "label": "65",
        "kind": "leaf",
        "parentId": "D5",
        "step": 1
      },
      {
        "id": "l53",
        "label": "53",
        "kind": "leaf",
        "parentId": "D5",
        "step": 1
      },
      {
        "id": "D6",
        "label": "D6",
        "sublabel": "MIN = 39",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C3",
        "step": 1
      },
      {
        "id": "l39",
        "label": "39",
        "kind": "leaf",
        "parentId": "D6",
        "step": 1
      },
      {
        "id": "l47",
        "label": "47",
        "kind": "leaf",
        "parentId": "D6",
        "step": 1
      },
      {
        "id": "B2",
        "label": "B2",
        "sublabel": "MIN = 41 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "highlight": true,
        "step": 6
      },
      {
        "id": "C4",
        "label": "C4",
        "sublabel": "MAX = 47",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B2",
        "step": 4
      },
      {
        "id": "D7",
        "label": "D7",
        "sublabel": "MIN = 1",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C4",
        "step": 3
      },
      {
        "id": "l36",
        "label": "36",
        "kind": "leaf",
        "parentId": "D7",
        "step": 3
      },
      {
        "id": "l1",
        "label": "1",
        "kind": "leaf",
        "parentId": "D7",
        "step": 3
      },
      {
        "id": "D8",
        "label": "D8",
        "sublabel": "MIN = 47",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C4",
        "step": 3
      },
      {
        "id": "l47b",
        "label": "47",
        "kind": "leaf",
        "parentId": "D8",
        "step": 3
      },
      {
        "id": "l78",
        "label": "78",
        "kind": "leaf",
        "parentId": "D8",
        "step": 3
      },
      {
        "id": "C5",
        "label": "C5",
        "sublabel": "MAX = 41 ★",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B2",
        "highlight": true,
        "step": 4
      },
      {
        "id": "D9",
        "label": "D9",
        "sublabel": "MIN = 41 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C5",
        "highlight": true,
        "step": 3
      },
      {
        "id": "l55",
        "label": "55",
        "kind": "leaf",
        "parentId": "D9",
        "step": 3
      },
      {
        "id": "l41",
        "label": "41",
        "kind": "leaf",
        "parentId": "D9",
        "highlight": true,
        "step": 3
      },
      {
        "id": "D10",
        "label": "D10",
        "sublabel": "MIN = 14",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C5",
        "step": 3
      },
      {
        "id": "l14",
        "label": "14",
        "kind": "leaf",
        "parentId": "D10",
        "step": 3
      },
      {
        "id": "l45",
        "label": "45",
        "kind": "leaf",
        "parentId": "D10",
        "step": 3
      }
    ],
    "stepNotes": {
      "1": "Depth-3 MIN under B1: D1 = 61, D2 = 22, D3 = 10, D4 = 31, D5 = 53, D6 = 39.",
      "2": "Depth-2 MAX under B1: C1 = 61, C2 = max(22, 10) = 22, C3 = max(31, 53, 39) = 53.",
      "3": "Depth-3 MIN under B2: D7 = 1, D8 = 47, D9 = 41, D10 = 14.",
      "4": "Depth-2 MAX under B2: C4 = max(1, 47) = 47, C5 = max(41, 14) = 41.",
      "5": "Depth-1 MIN: B1 = min(61, 22, 53) = 22.",
      "6": "Depth-1 MIN: B2 = min(47, 41) = 41.",
      "7": "Root MAX: A = max(22, 41) = 41. ★ Optimal move: B2!"
    }
  },
  "ex-alphabeta-2021|ab2021-p1|ab2021-p1-b|2": {
    "type": "game-tree",
    "title": "Alpha-Beta 2021 P1(b) — Annotated Pruning Tree (v = 41)",
    "nodes": [
      {
        "id": "A",
        "label": "A",
        "sublabel": "v = 41, α = 41 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "B1",
        "label": "B1",
        "sublabel": "v = 22, β = 22",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 2
      },
      {
        "id": "C1",
        "label": "C1",
        "sublabel": "v = 61",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B1",
        "step": 2
      },
      {
        "id": "D1",
        "label": "D1",
        "sublabel": "v = 61",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C1",
        "step": 2
      },
      {
        "id": "l92",
        "label": "92",
        "kind": "leaf",
        "parentId": "D1",
        "step": 2
      },
      {
        "id": "l61",
        "label": "61",
        "kind": "leaf",
        "parentId": "D1",
        "step": 2
      },
      {
        "id": "C2",
        "label": "C2",
        "sublabel": "v = 22",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B1",
        "step": 3
      },
      {
        "id": "D2",
        "label": "D2",
        "sublabel": "v = 22",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C2",
        "step": 3
      },
      {
        "id": "l22",
        "label": "22",
        "kind": "leaf",
        "parentId": "D2",
        "step": 3
      },
      {
        "id": "l59",
        "label": "59",
        "kind": "leaf",
        "parentId": "D2",
        "step": 3
      },
      {
        "id": "D3",
        "label": "D3",
        "sublabel": "v = 21",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C2",
        "step": 4
      },
      {
        "id": "l21",
        "label": "21",
        "kind": "leaf",
        "parentId": "D3",
        "step": 4
      },
      {
        "id": "l10",
        "label": "✂ 10",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "D3",
        "pruned": true,
        "step": 4
      },
      {
        "id": "C3",
        "label": "C3",
        "sublabel": "v = 31*",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B1",
        "step": 5
      },
      {
        "id": "D4",
        "label": "D4",
        "sublabel": "v = 31",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C3",
        "step": 5
      },
      {
        "id": "l64",
        "label": "64",
        "kind": "leaf",
        "parentId": "D4",
        "step": 5
      },
      {
        "id": "l31",
        "label": "31",
        "kind": "leaf",
        "parentId": "D4",
        "step": 5
      },
      {
        "id": "D5",
        "label": "✂ D5",
        "sublabel": "pruned",
        "badge": "MIN",
        "kind": "pruned",
        "parentId": "C3",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l82",
        "label": "✂ 82",
        "kind": "pruned",
        "parentId": "D5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l65",
        "label": "✂ 65",
        "kind": "pruned",
        "parentId": "D5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l53",
        "label": "✂ 53",
        "kind": "pruned",
        "parentId": "D5",
        "pruned": true,
        "step": 6
      },
      {
        "id": "D6",
        "label": "✂ D6",
        "sublabel": "pruned",
        "badge": "MIN",
        "kind": "pruned",
        "parentId": "C3",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l39",
        "label": "✂ 39",
        "kind": "pruned",
        "parentId": "D6",
        "pruned": true,
        "step": 6
      },
      {
        "id": "l47",
        "label": "✂ 47",
        "kind": "pruned",
        "parentId": "D6",
        "pruned": true,
        "step": 6
      },
      {
        "id": "B2",
        "label": "B2",
        "sublabel": "v = 41, α = 22, β = 41 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "highlight": true,
        "step": 7
      },
      {
        "id": "C4",
        "label": "C4",
        "sublabel": "v = 47",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B2",
        "step": 7
      },
      {
        "id": "D7",
        "label": "D7",
        "sublabel": "v = 1",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C4",
        "step": 7
      },
      {
        "id": "l36",
        "label": "36",
        "kind": "leaf",
        "parentId": "D7",
        "step": 7
      },
      {
        "id": "l1",
        "label": "1",
        "kind": "leaf",
        "parentId": "D7",
        "step": 7
      },
      {
        "id": "D8",
        "label": "D8",
        "sublabel": "v = 47",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C4",
        "step": 7
      },
      {
        "id": "l47b",
        "label": "47",
        "kind": "leaf",
        "parentId": "D8",
        "step": 7
      },
      {
        "id": "l78",
        "label": "78",
        "kind": "leaf",
        "parentId": "D8",
        "step": 7
      },
      {
        "id": "C5",
        "label": "C5",
        "sublabel": "v = 41 ★",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B2",
        "highlight": true,
        "step": 8
      },
      {
        "id": "D9",
        "label": "D9",
        "sublabel": "v = 41 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C5",
        "highlight": true,
        "step": 8
      },
      {
        "id": "l55",
        "label": "55",
        "kind": "leaf",
        "parentId": "D9",
        "step": 8
      },
      {
        "id": "l41",
        "label": "41",
        "kind": "leaf",
        "parentId": "D9",
        "highlight": true,
        "step": 8
      },
      {
        "id": "D10",
        "label": "D10",
        "sublabel": "v = 14",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C5",
        "step": 9
      },
      {
        "id": "l14",
        "label": "14",
        "kind": "leaf",
        "parentId": "D10",
        "step": 9
      },
      {
        "id": "l45",
        "label": "✂ 45",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "D10",
        "pruned": true,
        "step": 9
      }
    ],
    "stepNotes": {
      "1": "Initialize root A (MAX) with α = −∞, β = +∞.",
      "2": "B1 → C1 → D1 = min(92, 61) = 61 ⇒ C1 = 61, B1 sets β = 61.",
      "3": "C2 → D2 = min(22, 59) = 22 ⇒ C2 sets α = 22.",
      "4": "D3 sees 21 ⇒ β = 21 ≤ α = 22. ✂ Pruned leaf 10. C2 returns 22 ⇒ B1 sets β = 22.",
      "5": "C3 (β = 22) → D4 = min(64, 31) = 31 ⇒ C3 sets α = 31.",
      "6": "At C3: α = 31 ≥ β = 22. ✂ Pruned D5 {82, 65, 53} and D6 {39, 47}! B1 returns 22 ⇒ A sets α = 22.",
      "7": "B2 (α = 22) → C4 evaluates D7 = 1, D8 = 47 ⇒ C4 = 47, B2 sets β = 47.",
      "8": "C5 → D9 = min(55, 41) = 41 ⇒ C5 sets α = 41.",
      "9": "D10 sees 14 ⇒ β = 14 ≤ α = 41. ✂ Pruned leaf 45. B2 returns 41 ⇒ A chooses B2 with v = 41!"
    }
  },
  "ex-alphabeta-2021|ab2021-p2|ab2021-p2-a|0": {
    "type": "game-tree",
    "title": "Alpha-Beta 2021 P2(a) — Pure Minimax (v = 57)",
    "nodes": [
      {
        "id": "A",
        "label": "A",
        "sublabel": "MAX = 57 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 8
      },
      {
        "id": "B1",
        "label": "B1",
        "sublabel": "MIN = 57 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "highlight": true,
        "step": 7
      },
      {
        "id": "C1",
        "label": "C1",
        "sublabel": "MAX = 61",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B1",
        "step": 2
      },
      {
        "id": "D1",
        "label": "D1",
        "sublabel": "MIN = 61",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C1",
        "step": 1
      },
      {
        "id": "l92",
        "label": "92",
        "kind": "leaf",
        "parentId": "D1",
        "step": 1
      },
      {
        "id": "l61",
        "label": "61",
        "kind": "leaf",
        "parentId": "D1",
        "step": 1
      },
      {
        "id": "D2",
        "label": "D2",
        "sublabel": "MIN = 53",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C1",
        "step": 1
      },
      {
        "id": "l53",
        "label": "53",
        "kind": "leaf",
        "parentId": "D2",
        "step": 1
      },
      {
        "id": "l59",
        "label": "59",
        "kind": "leaf",
        "parentId": "D2",
        "step": 1
      },
      {
        "id": "C2",
        "label": "C2",
        "sublabel": "MAX = 57 ★",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B1",
        "highlight": true,
        "step": 2
      },
      {
        "id": "D3",
        "label": "D3",
        "sublabel": "MIN = 21",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C2",
        "step": 1
      },
      {
        "id": "l21",
        "label": "21",
        "kind": "leaf",
        "parentId": "D3",
        "step": 1
      },
      {
        "id": "l64",
        "label": "64",
        "kind": "leaf",
        "parentId": "D3",
        "step": 1
      },
      {
        "id": "D4",
        "label": "D4",
        "sublabel": "MIN = 57 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C2",
        "highlight": true,
        "step": 1
      },
      {
        "id": "l57",
        "label": "57",
        "kind": "leaf",
        "parentId": "D4",
        "highlight": true,
        "step": 1
      },
      {
        "id": "l82",
        "label": "82",
        "kind": "leaf",
        "parentId": "D4",
        "step": 1
      },
      {
        "id": "B2",
        "label": "B2",
        "sublabel": "MIN = 47",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 7
      },
      {
        "id": "C3",
        "label": "C3",
        "sublabel": "MAX = 53",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B2",
        "step": 4
      },
      {
        "id": "D5",
        "label": "D5",
        "sublabel": "MIN = 53",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C3",
        "step": 3
      },
      {
        "id": "l65",
        "label": "65",
        "kind": "leaf",
        "parentId": "D5",
        "step": 3
      },
      {
        "id": "l53b",
        "label": "53",
        "kind": "leaf",
        "parentId": "D5",
        "step": 3
      },
      {
        "id": "D6",
        "label": "D6",
        "sublabel": "MIN = 39",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C3",
        "step": 3
      },
      {
        "id": "l39",
        "label": "39",
        "kind": "leaf",
        "parentId": "D6",
        "step": 3
      },
      {
        "id": "l47",
        "label": "47",
        "kind": "leaf",
        "parentId": "D6",
        "step": 3
      },
      {
        "id": "C4",
        "label": "C4",
        "sublabel": "MAX = 47",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B2",
        "step": 4
      },
      {
        "id": "D7",
        "label": "D7",
        "sublabel": "MIN = 1",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C4",
        "step": 3
      },
      {
        "id": "l36",
        "label": "36",
        "kind": "leaf",
        "parentId": "D7",
        "step": 3
      },
      {
        "id": "l1",
        "label": "1",
        "kind": "leaf",
        "parentId": "D7",
        "step": 3
      },
      {
        "id": "D8",
        "label": "D8",
        "sublabel": "MIN = 47",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C4",
        "step": 3
      },
      {
        "id": "l47b",
        "label": "47",
        "kind": "leaf",
        "parentId": "D8",
        "step": 3
      },
      {
        "id": "l78",
        "label": "78",
        "kind": "leaf",
        "parentId": "D8",
        "step": 3
      },
      {
        "id": "B3",
        "label": "B3",
        "sublabel": "MIN = 41",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 7
      },
      {
        "id": "C5",
        "label": "C5",
        "sublabel": "MAX = 41",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B3",
        "step": 6
      },
      {
        "id": "D9",
        "label": "D9",
        "sublabel": "MIN = 41",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C5",
        "step": 5
      },
      {
        "id": "l55",
        "label": "55",
        "kind": "leaf",
        "parentId": "D9",
        "step": 5
      },
      {
        "id": "l41",
        "label": "41",
        "kind": "leaf",
        "parentId": "D9",
        "step": 5
      },
      {
        "id": "D10",
        "label": "D10",
        "sublabel": "MIN = 15",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C5",
        "step": 5
      },
      {
        "id": "l15",
        "label": "15",
        "kind": "leaf",
        "parentId": "D10",
        "step": 5
      },
      {
        "id": "l90",
        "label": "90",
        "kind": "leaf",
        "parentId": "D10",
        "step": 5
      },
      {
        "id": "C6",
        "label": "C6",
        "sublabel": "MAX = 58",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B3",
        "step": 6
      },
      {
        "id": "D11",
        "label": "D11",
        "sublabel": "MIN = 14",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C6",
        "step": 5
      },
      {
        "id": "l14",
        "label": "14",
        "kind": "leaf",
        "parentId": "D11",
        "step": 5
      },
      {
        "id": "l45",
        "label": "45",
        "kind": "leaf",
        "parentId": "D11",
        "step": 5
      },
      {
        "id": "D12",
        "label": "D12",
        "sublabel": "MIN = 58",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C6",
        "step": 5
      },
      {
        "id": "l58",
        "label": "58",
        "kind": "leaf",
        "parentId": "D12",
        "step": 5
      }
    ],
    "stepNotes": {
      "1": "Depth-3 MIN under B1: D1 = 61, D2 = 53, D3 = 21, D4 = 57.",
      "2": "Depth-2 MAX under B1: C1 = 61, C2 = 57.",
      "3": "Depth-3 MIN under B2: D5 = 53, D6 = 39, D7 = 1, D8 = 47.",
      "4": "Depth-2 MAX under B2: C3 = 53, C4 = 47.",
      "5": "Depth-3 MIN under B3: D9 = 41, D10 = 15, D11 = 14, D12 = 58.",
      "6": "Depth-2 MAX under B3: C5 = 41, C6 = 58.",
      "7": "Depth-1 MIN: B1 = 57, B2 = 47, B3 = 41.",
      "8": "Root MAX: A = max(57, 47, 41) = 57. ★ Optimal move: B1!"
    }
  },
  "ex-alphabeta-2021|ab2021-p2|ab2021-p2-b|3": {
    "type": "game-tree",
    "title": "Alpha-Beta 2021 P2(b) — 6 Cutoffs (v = 57, Optimal: B1)",
    "nodes": [
      {
        "id": "A",
        "label": "A",
        "sublabel": "v = 57, α = 57 ★",
        "badge": "MAX",
        "kind": "max",
        "highlight": true,
        "step": 1
      },
      {
        "id": "B1",
        "label": "B1",
        "sublabel": "v = 57, β = 57 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "highlight": true,
        "step": 2
      },
      {
        "id": "C1",
        "label": "C1",
        "sublabel": "v = 61",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B1",
        "step": 2
      },
      {
        "id": "D1",
        "label": "D1",
        "sublabel": "v = 61",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C1",
        "step": 2
      },
      {
        "id": "l92",
        "label": "92",
        "kind": "leaf",
        "parentId": "D1",
        "step": 2
      },
      {
        "id": "l61",
        "label": "61",
        "kind": "leaf",
        "parentId": "D1",
        "step": 2
      },
      {
        "id": "D2",
        "label": "D2",
        "sublabel": "v = 53",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C1",
        "step": 3
      },
      {
        "id": "l53",
        "label": "53",
        "kind": "leaf",
        "parentId": "D2",
        "step": 3
      },
      {
        "id": "l59",
        "label": "✂ 59",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "D2",
        "pruned": true,
        "step": 3
      },
      {
        "id": "C2",
        "label": "C2",
        "sublabel": "v = 57 ★",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B1",
        "highlight": true,
        "step": 4
      },
      {
        "id": "D3",
        "label": "D3",
        "sublabel": "v = 21",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C2",
        "step": 4
      },
      {
        "id": "l21",
        "label": "21",
        "kind": "leaf",
        "parentId": "D3",
        "step": 4
      },
      {
        "id": "l64",
        "label": "64",
        "kind": "leaf",
        "parentId": "D3",
        "step": 4
      },
      {
        "id": "D4",
        "label": "D4",
        "sublabel": "v = 57 ★",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C2",
        "highlight": true,
        "step": 5
      },
      {
        "id": "l57",
        "label": "57",
        "kind": "leaf",
        "parentId": "D4",
        "highlight": true,
        "step": 5
      },
      {
        "id": "l82",
        "label": "82",
        "kind": "leaf",
        "parentId": "D4",
        "step": 5
      },
      {
        "id": "B2",
        "label": "B2",
        "sublabel": "v = 53, β = 53 ≤ α",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 6
      },
      {
        "id": "C3",
        "label": "C3",
        "sublabel": "v = 53",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B2",
        "step": 6
      },
      {
        "id": "D5",
        "label": "D5",
        "sublabel": "v = 53",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C3",
        "step": 6
      },
      {
        "id": "l65",
        "label": "65",
        "kind": "leaf",
        "parentId": "D5",
        "step": 6
      },
      {
        "id": "l53b",
        "label": "53",
        "kind": "leaf",
        "parentId": "D5",
        "step": 6
      },
      {
        "id": "D6",
        "label": "D6",
        "sublabel": "v = 39",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C3",
        "step": 7
      },
      {
        "id": "l39",
        "label": "39",
        "kind": "leaf",
        "parentId": "D6",
        "step": 7
      },
      {
        "id": "l47",
        "label": "✂ 47",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "D6",
        "pruned": true,
        "step": 7
      },
      {
        "id": "C4",
        "label": "✂ C4",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "B2",
        "pruned": true,
        "step": 8
      },
      {
        "id": "l36",
        "label": "✂ 36",
        "kind": "pruned",
        "parentId": "C4",
        "pruned": true,
        "step": 8
      },
      {
        "id": "l1",
        "label": "✂ 1",
        "kind": "pruned",
        "parentId": "C4",
        "pruned": true,
        "step": 8
      },
      {
        "id": "l47b",
        "label": "✂ 47",
        "kind": "pruned",
        "parentId": "C4",
        "pruned": true,
        "step": 8
      },
      {
        "id": "l78",
        "label": "✂ 78",
        "kind": "pruned",
        "parentId": "C4",
        "pruned": true,
        "step": 8
      },
      {
        "id": "B3",
        "label": "B3",
        "sublabel": "v = 55, β = 55 ≤ α",
        "badge": "MIN",
        "kind": "min",
        "parentId": "A",
        "step": 9
      },
      {
        "id": "C5",
        "label": "C5",
        "sublabel": "v = 55*",
        "badge": "MAX",
        "kind": "max",
        "parentId": "B3",
        "step": 9
      },
      {
        "id": "D9",
        "label": "D9",
        "sublabel": "v = 55",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C5",
        "step": 9
      },
      {
        "id": "l55",
        "label": "55",
        "kind": "leaf",
        "parentId": "D9",
        "step": 9
      },
      {
        "id": "l41",
        "label": "✂ 41",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "D9",
        "pruned": true,
        "step": 9
      },
      {
        "id": "D10",
        "label": "D10",
        "sublabel": "v = 15",
        "badge": "MIN",
        "kind": "min",
        "parentId": "C5",
        "step": 10
      },
      {
        "id": "l15",
        "label": "15",
        "kind": "leaf",
        "parentId": "D10",
        "step": 10
      },
      {
        "id": "l90",
        "label": "✂ 90",
        "sublabel": "pruned",
        "kind": "pruned",
        "parentId": "D10",
        "pruned": true,
        "step": 10
      },
      {
        "id": "C6",
        "label": "✂ C6",
        "sublabel": "pruned",
        "badge": "MAX",
        "kind": "pruned",
        "parentId": "B3",
        "pruned": true,
        "step": 11
      },
      {
        "id": "l14",
        "label": "✂ 14",
        "kind": "pruned",
        "parentId": "C6",
        "pruned": true,
        "step": 11
      },
      {
        "id": "l45",
        "label": "✂ 45",
        "kind": "pruned",
        "parentId": "C6",
        "pruned": true,
        "step": 11
      },
      {
        "id": "l58",
        "label": "✂ 58",
        "kind": "pruned",
        "parentId": "C6",
        "pruned": true,
        "step": 11
      }
    ],
    "stepNotes": {
      "1": "Initialize root A (MAX) with α = −∞, β = +∞.",
      "2": "B1 → C1 → D1 = min(92, 61) = 61 ⇒ C1 sets α = 61.",
      "3": "D2 sees 53 ⇒ β = 53 ≤ α = 61. ✂ Pruned leaf 59. C1 returns 61 ⇒ B1 sets β = 61.",
      "4": "C2 → D3 = min(21, 64) = 21 ⇒ C2 sets α = 21.",
      "5": "D4 = min(57, 82) = 57 ⇒ C2 returns 57. B1 returns 57 ⇒ A sets α = 57.",
      "6": "B2 (α = 57) → C3 → D5 = min(65, 53) = 53 ⇒ C3 sets α = 53.",
      "7": "D6 sees 39 ⇒ β = 39 ≤ α = 53. ✂ Pruned leaf 47. C3 returns 53.",
      "8": "At B2: α = 57 ≥ β = 53. ✂ Pruned entire subtree C4 {36, 1, 47, 78}.",
      "9": "B3 (α = 57) → C5 → D9 sees 55 ⇒ β = 55 ≤ α = 57. ✂ Pruned leaf 41. C5 sets α = 55*.",
      "10": "D10 sees 15 ⇒ β = 15 ≤ α = 55. ✂ Pruned leaf 90. C5 returns upper bound 55*.",
      "11": "At B3: α = 57 ≥ β = 55. ✂ Pruned entire subtree C6 {14, 45, 58}. A chooses B1 with v = 57!"
    }
  }
};

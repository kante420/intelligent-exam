import { ProblemCollection } from '../../types';
import { EX_COLLECTION_2526 } from './collection2526';
import { EX_TO_SUBMIT_2122 } from './problemsToSubmit2122';
import { EX_PROBLEM_SETS_2021 } from './problemSets2021';
import { EX_PRACTICE_AND_SHEET1 } from './practiceAndSheet1';
import { EX_INDIVIDUAL_1819 } from './individual1819';

export const ALL_EXERCISES: ProblemCollection[] = [
  EX_COLLECTION_2526,
  EX_TO_SUBMIT_2122,
  ...EX_PROBLEM_SETS_2021,
  ...EX_PRACTICE_AND_SHEET1,
  EX_INDIVIDUAL_1819,
];

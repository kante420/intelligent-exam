import { VisualGraphData } from '../../types';
import { GAME_TREE_VISUALS } from './gameTrees';
import { DECISION_TREE_VISUALS } from './decisionTrees';
import { SEARCH_AND_MDP_VISUALS } from './searchAndMdps';

export const CUSTOM_VISUALS: Record<string, VisualGraphData> = {
  ...GAME_TREE_VISUALS,
  ...DECISION_TREE_VISUALS,
  ...SEARCH_AND_MDP_VISUALS,
};

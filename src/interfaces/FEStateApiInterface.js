// @flow

import type {itemInitialStates, TreeItemCommand, treeItemStateMap} from "../types/FEState";
import type {basicTreeItem, treeItemSkeleton} from "../types/FETree";
import {DirItemCommand, InputItemCommand, ItemCommand} from "../types/FEState";
import type {RootApiInterface} from "./RootApiInterface";

export interface FEStateApiInterface {
  rootApi: RootApiInterface;

  initState(item: treeItemSkeleton): itemInitialStates;

  transition(item: basicTreeItem, command: TreeItemCommand): basicTreeItem;

}

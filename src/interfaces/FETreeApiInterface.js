// @flow

import type {
  RootApiInterface
} from "./RootApiInterface";
import type {
  activeIndexTree,
  activeTree,
  basicTreeItem,
  tree,
  treeIdMap, treeItemId, treeItemPath, treeItemSkeleton, treeItemType
} from '../types/FETree';
import {ActiveTreeComponents} from "../types/FETree";

export interface FETreeApiInterface {
  rootApi: RootApiInterface;
  tree: tree;
  treeIdMap: treeIdMap;
  activeTree: activeTree;
  activeIndexTree: activeIndexTree;

  setTree(tree: tree): void;

  updateTreeIdMap(tree: tree): void;

  insertTreeIdMap(item: basicTreeItem): void;

  removeTreeIdMap(item: basicTreeItem): void;

  findItem(id: treeItemId): basicTreeItem;

  findItemByPath(path: treeItemPath): basicTreeItem;

  setItem(id: treeItemId, item: basicTreeItem): void;

  createItem(itemPath: treeItemPath, item: basicTreeItem | treeItemSkeleton): void; // it just create by itemPath so i think treeItemSkeleton valid

  deleteItem(id: treeItemId): void;

  sortItem(id: treeItemId): void;

  // FIXME function below refactor
  updateActiveTree(): void;

  collectActiveItems(tree: tree): activeTree;

  updateActiveIndexTreeItem(item: basicTreeItem, type: ActiveTreeComponents, isActive: boolean): void;

}

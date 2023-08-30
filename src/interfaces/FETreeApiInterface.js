// @flow

import type {
  RootApiInterface
} from "./RootApiInterface";
import type {
  activeIndexTree,
  activeTree,
  basicTreeItem,
  tree,
  treeIdMap, treeItemId, treeItemPath, treeItemType
} from '../types/FETree';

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

  createItem(itemPath: treeItemPath, item: basicTreeItem): void;

  deleteItem(id: treeItemId): void;

  sortItem(id: treeItemId): void;

  // FIXME function below refactor
  updateActiveTree(): void;

  collectActiveItems(tree: tree): activeTree;

  updateActiveIndexTreeItem(item: basicTreeItem, type: treeItemType, wentActive: boolean): void;

}

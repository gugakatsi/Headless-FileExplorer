// @flow

// type - tree ArrayOf<>

// type - activeFileTree
// type - activeFoldersTree
// type - activeFilesTree

// type - activeFileIndexTree
// type - activeFoldersIndexTree
// type - activeFilesIndexTree

// type - basicTreeItem
// type - treeItemId
// type - treeItemPath
// type -
import {CreateItemTypes, FileItemTypes, ItemTypes} from "./FEFiles";

export type treeItemId = string;

export type treeItemPath = Array<string | number>;

export type treeItemState = string;

export type treeItemType = ItemTypes;

export type treeItemPayload = string;

export type treeItemSkeleton = {
  type: treeItemType,

  itemPath?: treeItemPath,

  cstate?: treeItemState,
  fstate?: treeItemState,

  title?: string,

  payload?: treeItemPayload;
  children?: tree,
};

export type basicTreeItem = {
  id: treeItemId,
  itemPath: treeItemPath,

  cstate: treeItemState,
  fstate: treeItemState,

  type: treeItemType,

  title: string,

  payload?: treeItemPayload;
  children?: tree,
}

export type tree = Array<basicTreeItem>

export type treeIdMap = {
  [key: treeItemId]: basicTreeItem,
}

export enum ActiveTreeComponents {
  ActiveItems,
  ActiveDirItems,
}

export type activeTreeItem = basicTreeItem;

export type activeTreeItems = Array<activeTreeItem>;

export type activeTree = Map<ActiveTreeComponents, activeTreeItems>;

export type activeIndexTreeItem = { globalActiveIndex: number };

export type activeIndexTreeItems = {
  [key: treeItemId]: activeIndexTreeItem,
}

export type activeIndexTree = Map<ActiveTreeComponents, activeIndexTreeItems>

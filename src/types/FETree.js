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
export type treeItemId = string;

export type treeItemPath = Array<string | number>;

export type treeItemState = string;

export type treeItemType = string;

export type treeItemPayload = string;

export type treeItemSkeleton = {
  type: treeItemType,

  itemPath?: treeItemPath,

  cstate?: treeItemState,
  fstate?: treeItemState,

  title?: string,

  payload?: treeItemPayload;
  children?: tree, // FIXME
};

export type basicTreeItem = {
  id: treeItemId,
  itemPath: treeItemPath,

  cstate: treeItemState,
  fstate: treeItemState,

  type: treeItemType,

  title: string,

  payload?: treeItemPayload;
  children?: tree, // FIXME
}

export type tree = Array<basicTreeItem>

export type treeIdMap = {
  [key: treeItemId]: basicTreeItem,
}

export type activeTreeItem = basicTreeItem;

export type activeTreeItems = Array<activeTreeItem>;

export type activeTree = {
  activeItems: activeTreeItems,
  activeDirItems: activeTreeItems,
}

export type activeIndexTreeItem = basicTreeItem & { globalActiveIndex: string };

export type activeIndexTreeItems = {
  [key: treeItemId]: activeIndexTreeItem,
}

export type activeIndexTree = {
  activeItems: activeIndexTreeItems,
  activeDirItems: activeIndexTreeItems,
}

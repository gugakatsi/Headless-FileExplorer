// @flow

import type { treeItemPath } from "./FETree";

// type - toggleItem() --> opts { treeRootStateUpdate }
// type - create() --> opts { treeRootUpdate, newItemPathOverride }
// type - paste() --> payload, options = { treeRootState }

export enum InputValidationEvents {
  TE_ITEM_CREATED,
  TE_ITEM_RENAMED,
}

export type createTreeItem = string; // TODO enums ?

// TODO maybe postOperationCallbacks ?
export type operationCallbacks = {
  [key: string]: {
    [key: string]: Function,
  },
};

export type toggleItemOptions = {
  treeRootUpdate: boolean,
}

export type createItemOptions = {
  treeRootUpdate?: boolean,
  newItemPathOverride?: treeItemPath // TODO export as ind type
}

export type pasteItemPayload = string;

export type pasteItemOptions = {
  treeRootUpdate?: boolean,
}


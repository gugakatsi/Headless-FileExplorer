// @flow

import type { treeItemPath } from "./FETree";
import {CFO_NEW_FILE, CFO_NEW_FOLDER} from "../data";

// type - toggleItem() --> opts { treeRootStateUpdate }
// type - create() --> opts { treeRootUpdate, newItemPathOverride }
// type - paste() --> payload, options = { treeRootState }

export enum ItemTypes {
  STANDART_FOLDER,
  STANDART_FILE,
  INPUT_SLOT,
  CFO_NEW_FILE,
  CFO_NEW_FOLDER
}

export enum FileItemTypes {
  STANDART_FOLDER,
  STANDART_FILE,
  INPUT_SLOT,
}

export enum CreateItemTypes {
  CFO_NEW_FILE,
  CFO_NEW_FOLDER
}

export enum InputValidationEvents {
  TE_ITEM_CREATED,
  TE_ITEM_RENAMED,
}

export type createTreeItem = CreateItemTypes;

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
  newItemPathOverride?: treeItemPath
}

export type pasteItemPayload = string;

export type pasteItemOptions = {
  treeRootUpdate?: boolean,
}


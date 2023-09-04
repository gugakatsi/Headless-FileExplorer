// @flow

import type {RootApiInterface} from "./RootApiInterface";
import type {
  operationCallbacks,
  toggleItemOptions,
  createTreeItem,
  createItemOptions,
  pasteItemPayload,
  pasteItemOptions
} from "../types/FEFiles";
import type {treeItemId} from "../types/FETree";
import {ItemTypes} from "../types/FEFiles";

export interface FEFilesApiInterface {
  rootApi: RootApiInterface;

  CALLBACKS: operationCallbacks;

  toggleItem(id: treeItemId, options?: toggleItemOptions): void;

  // TODO ItemTypes -> createItemTypes 
  create(createType: ItemTypes, id: treeItemId, opts?: createItemOptions): void;

  delete(id: treeItemId): void;

  rename(id: treeItemId): void;

  copy(id: treeItemId): void;

  paste(id: treeItemId, payload: pasteItemPayload, options?: pasteItemOptions): void;

}

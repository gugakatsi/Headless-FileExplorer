// @flow
import type { tree, activeTree } from './FETree'
import {TE_ITEM_TOGGLED} from "../data";

export type TreeEvent =
    TreeEvents |
    TreeToggleEvents |
    TreeCreateEvents |
    TreeDeleteEvents |
    TreeRenameEvents |
    TreeCopyEvents |
    TreePasteEvent;

export enum TreeToggleEvents {
  TE_ITEM_TOGGLED,
  TE_FILE_TOGGLED,
  TE_FOLDER_TOGGLED
}

export enum TreeCreateEvents {
  TE_ITEM_CREATED,
  TE_FILE_CREATED,
  TE_FOLDER_CREATED,
  TE_INPUT_CREATED,
  TE_CF_INPUT_CREATED,
  TE_CFO_INPUT_CREATED
}

export enum TreeDeleteEvents {
  TE_ITEM_DELETED,
  TE_FILE_DELETED,
  TE_FOLDER_DELETED,
  TE_INPUT_DELETED
}

export enum TreeRenameEvents {
  TE_ITEM_RENAMED,
  TE_FILE_RENAMED,
  TE_FOLDER_RENAMED,
  TE_INPUT_RENAMED
}

export enum TreeCopyEvents {
  TE_ITEM_COPIED,
  TE_FILE_COPIED
}

export enum TreePasteEvent {
  TE_ITEM_PASTED,
  TE_ITEM_PASTED_WITHOUT_KEYBOARD,
  TE_FILE_PASTED
}

export enum TreeEvents {
  TE_TREE_UPDATED,
  TE_TREE_FORCE_UPDATED,
  TE_ACTIVE_TREE_UPDATED,
  TE_TREES_UPDATED,
  TE_TREE_ITEM_SET,
  TE_TREE_ITEM_DELETE,
  TE_TREE_ITEM_SORT
}

export type eventLog = TreeEvent;

export type eventLogs = Array<eventLog>;

export type eventData = Object;

export type basicEvent = {
  eventName: TreeEvent,
  subEventName: TreeEvent,
}

export type event = {
  eventName: TreeEvent,
  subEventName: TreeEvent,
  lastEventName?: TreeEvent,
  tree: tree,
  activeTree: activeTree,
};

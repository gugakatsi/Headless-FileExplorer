// @flow

// type - ENUM of file cstate/fstate
// type - ENUM of folder cstate/fstate
// type - ENUM of input cstate/fstate
// type - COMMAND enum  ?
import type {basicTreeItem, treeItemState, treeItemType} from "./FETree";
import {
  FOLDER_C_STATE_DELETED,
  FOLDER_C_STATE_EXPANDED,
  FOLDER_C_STATE_IDLE,
  FOLDER_STATE_DELETED,
  FOLDER_STATE_IDLE,
  FOLDER_STATE_RENAME
} from "../data";

export type TreeItemCommand = DirItemCommand | ItemCommand | InputItemCommand;

export enum DirItemCommand {
  GO_F_IDLE,
  GO_F_RENAME,
  GO_C_IDLE,
  GO_C_EXPAND,
  GO_FC_DELETED,
}

export enum ItemCommand {
  GO_F_IDLE,
  GO_F_RENAME,
  GO_C_IDLE,
  GO_C_ACTIVE,
  GO_FC_DELETED,
}

export enum InputItemCommand {
  GO_F_IDLE,
  GO_C_IDLE,
  GO_F_VALID,
  GO_F_INVALID,
  GO_C_TYPING,
  GO_FC_IDLE,
  GO_FC_HIDDEN,
}

export type machineCommand = string;

export type machineFunction = (item: basicTreeItem) => basicTreeItem;

export type itemStateMachine = {
  commands: Map<DirItemCommand | ItemCommand | InputItemCommand, machineFunction>,
  initialState: {
    fstate: treeItemState,
    cstate: treeItemState,
  },
  fstate: {
    [key: string]: treeItemState,
  },
  cstate: {
    [key: string]: treeItemState,
  },
}

export type itemInitialStates = {
  cstate: treeItemState,
  fstate: treeItemState,
}

export type treeItemStateMap = Map<treeItemType, itemStateMachine>


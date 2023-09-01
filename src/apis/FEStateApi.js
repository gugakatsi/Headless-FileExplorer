// @flow

// TRACK, TRANSITION EACH ITEM COMPONENT_STATE
// 1. Provide model for each state
// 2. Provide transitions
// 3. Getters like grabPayload
// 4.

import type {
  machineCommand,
  itemStateMachine,
  itemInitialStates,
  treeItemStateMap, TreeItemCommand
} from "../types/FEState";
import type {basicTreeItem, treeItemSkeleton} from "../types/FETree";

import {
  FILE_C_STATE_ACTIVE,
  FILE_C_STATE_DELETED,
  FILE_C_STATE_IDLE,
  FILE_STATE_DELETED,
  FILE_STATE_IDLE,
  FILE_STATE_RENAME,
  FOLDER_C_STATE_DELETED,
  FOLDER_C_STATE_EXPANDED,
  FOLDER_C_STATE_IDLE,
  FOLDER_STATE_DELETED,
  FOLDER_STATE_IDLE,
  FOLDER_STATE_RENAME,
  INPUT_C_STATE_HIDDEN,
  INPUT_C_STATE_IDLE,
  INPUT_C_STATE_TYPING,
  INPUT_STATE_HIDDEN,
  INPUT_STATE_IDLE,
  INPUT_STATE_INVALID,
  INPUT_STATE_VALID
} from "../data/TreeStateOptions";

import {
  STANDART_FILE,
  STANDART_FOLDER
} from "../data/TreeItemOptions";

import {
  CFO_NEW_FILE,
  CFO_NEW_FOLDER
} from "../data";

import {DirItemCommand, InputItemCommand, ItemCommand} from "../../src/types/FEState";
import type {RootApiInterface} from "../interfaces/RootApiInterface";

export default class FEStateApi {
  rootApi: RootApiInterface;

  static FOLDER_STATES: itemStateMachine = {
    commands: new Map([
      [
        DirItemCommand.GO_F_IDLE,
        (item: basicTreeItem) => {
          return {
            ...item,
            'fstate': FOLDER_STATE_IDLE,
          }
        }
      ],
      [
        DirItemCommand.GO_F_RENAME,
        (item: basicTreeItem) => {
          return {
            ...item,
            'fstate': FOLDER_STATE_RENAME,
          }
        }
      ],
      [
        DirItemCommand.GO_C_IDLE,
        (item: basicTreeItem) => {
          return {
            ...item,
            'fstate': FOLDER_C_STATE_IDLE,
          }
        }
      ],
      [
        DirItemCommand.GO_C_EXPAND,
        (item: basicTreeItem) => {
          return {
            ...item,
            'fstate': FOLDER_C_STATE_EXPANDED,
          }
        }
      ],
      [
        DirItemCommand.GO_FC_DELETED,
        (item: basicTreeItem) => {
          return {
            ...item,
            'cstate': FOLDER_STATE_DELETED,
            'fstate': FOLDER_C_STATE_DELETED,
          }
        }
      ],
    ]),
    initialState: {
      fstate: FOLDER_STATE_IDLE,
      cstate: FOLDER_C_STATE_IDLE,
    },
    fstate: { // TODO make it statemachinish or remove
      'idle': 'IDLE',
      'renaming': 'RENAMING',
    },
    cstate: {
      'idle': 'IDLE',
      'expanded': 'EXPANDED',
    },
  };
  static FILE_STATES: itemStateMachine = {
    commands: new Map([
      [
        ItemCommand.GO_F_IDLE,
        (item: basicTreeItem) => {
          return {
            ...item,
            'fstate': FILE_STATE_IDLE,
          }
        }
      ],
      [
        ItemCommand.GO_F_RENAME,
        (item: basicTreeItem) => {
          return {
            ...item,
            'fstate': FILE_STATE_RENAME,
          }
        }
      ],
      [
        ItemCommand.GO_C_IDLE,
        (item: basicTreeItem) => {
          return {
            ...item,
            'fstate': FILE_C_STATE_IDLE,
          }
        }
      ],
      [
        ItemCommand.GO_C_ACTIVE,
        (item: basicTreeItem) => {
          return {
            ...item,
            'fstate': FILE_C_STATE_ACTIVE,
          }
        }
      ],
      [
        ItemCommand.GO_FC_DELETED,
        (item: basicTreeItem) => {
          return {
            ...item,
            'cstate': FILE_STATE_DELETED,
            'fstate': FILE_C_STATE_DELETED,
          }
        }
      ],
    ]),
    initialState: {
      fstate: FILE_STATE_IDLE,
      cstate: FILE_C_STATE_IDLE,
    },
    fstate: { // TODO make it statemachinish
      'idle': 'IDLE',
      'renaming': 'RENAMING',
    },
    cstate: {
      'idle': 'IDLE',
      'active': 'ACTIVE',
    },
  };
  static INPUT_STATES: itemStateMachine = {
    commands: new Map([
      [
        InputItemCommand.GO_F_IDLE,
        (item: basicTreeItem) => {
          return {
            ...item,
            'fstate': INPUT_STATE_IDLE,
          }
        }
      ],
      [
        InputItemCommand.GO_F_VALID,
        (item: basicTreeItem) => {
          return {
            ...item,
            'fstate': INPUT_STATE_VALID,
          }
        }
      ],
      [
        InputItemCommand.GO_F_INVALID,
        (item: basicTreeItem) => {
          return {
            ...item,
            'fstate': INPUT_STATE_INVALID,
          }
        }
      ],
      [
        InputItemCommand.GO_C_IDLE,
        (item: basicTreeItem) => {
          return {
            ...item,
            'cstate': INPUT_C_STATE_IDLE,
          }
        }
      ],
      [
        InputItemCommand.GO_C_TYPING,
        (item: basicTreeItem) => {
          return {
            ...item,
            'cstate': INPUT_C_STATE_TYPING,
          }
        }
      ],
      [
        InputItemCommand.GO_FC_IDLE,
        (item: basicTreeItem) => {
          return {
            ...item,
            'cstate': INPUT_C_STATE_IDLE,
            'fstate': INPUT_STATE_IDLE,
          }
        }
      ],
      [
        InputItemCommand.GO_FC_HIDDEN,
        (item: basicTreeItem) => {
          return {
            ...item,
            'cstate': INPUT_C_STATE_HIDDEN,
            'fstate': INPUT_STATE_HIDDEN,
          }
        }
      ],
    ]),
    initialState: {
      fstate: INPUT_STATE_IDLE,
      cstate: INPUT_C_STATE_IDLE,
    },
    fstate: { // TODO make it statemachinish
      'idle': 'IDLE',
      'valid': 'VALID_INPUT',
      'invalid': 'INVALID_INPUT',
    },
    cstate: {
      'idle': 'IDLE',
      'typing': 'TYPING',
    },
  };

  static treeItemMap: treeItemStateMap = {
    ['INPUT_SLOT']: FEStateApi.INPUT_STATES,
    [STANDART_FOLDER]: FEStateApi.FOLDER_STATES,
    [STANDART_FILE]: FEStateApi.FILE_STATES,
    [CFO_NEW_FILE]: FEStateApi.INPUT_STATES,
    [CFO_NEW_FOLDER]: FEStateApi.INPUT_STATES,
  }

  constructor(rootApi: RootApiInterface) {
    this.rootApi = rootApi;
  }

  initState(item: treeItemSkeleton): itemInitialStates {
    if (!FEStateApi.treeItemMap[item.type]) {
      throw Error("Error no such type of tree item type")
    }
    return FEStateApi.treeItemMap[item.type].initialState;
  }

  transition(item: basicTreeItem, command: TreeItemCommand): basicTreeItem { // TODO command enum
    if (!item.fstate || !item.cstate) {
      throw Error("Error required states not avbl");
    }
    const commandFn = FEStateApi.treeItemMap[item.type].commands.get(command);

    if (!commandFn) {
      throw Error('Error no required transition in <commands>');
    }

    return commandFn(item);
  }

}

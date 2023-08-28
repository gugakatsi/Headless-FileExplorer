// @flow

// TRACK, TRANSITION EACH ITEM COMPONENT_STATE
// 1. Provide model for each state
// 2. Provide transitions
// 3. Getters like grabPayload
// 4.

import type {itemStateMachine, itemInitialStates, treeItemStateMap} from "../../src/types/FEState";
import type {basicTreeItem} from "../../src/types/FETree";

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

export default class FEStateApi {
  static FOLDER_STATES: itemStateMachine = {
    commands: {
      GO_FILE_IDLE: (item: basicTreeItem) => {
        return {
          ...item,
          'fstate': FOLDER_STATE_IDLE,
        }
      },
      GO_FILE_RENAME: (item: basicTreeItem) => {
        return {
          ...item,
          'fstate': FOLDER_STATE_RENAME,
        }
      },

      GO_COMP_IDLE: (item: basicTreeItem) => {
        return {
          ...item,
          'cstate': FOLDER_C_STATE_IDLE,
        }
      },
      GO_COMP_EXPAND: (item: basicTreeItem) => {
        return {
          ...item,
          'cstate': FOLDER_C_STATE_EXPANDED,
        }
      },

      GO_DELETED: (item: basicTreeItem) => {
        return {
          ...item,
          'cstate': FOLDER_C_STATE_DELETED,
          'fstate': FOLDER_STATE_DELETED,
        }
      }
    },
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
    commands: {
      GO_FILE_IDLE: (item: basicTreeItem) => {
        return {
          ...item,
          'fstate': FILE_STATE_IDLE,
        }
      },
      GO_FILE_RENAME: (item: basicTreeItem) => {
        return {
          ...item,
          'fstate': FILE_STATE_RENAME,
        }
      },

      GO_COMP_IDLE: (item: basicTreeItem) => {
        return {
          ...item,
          'cstate': FILE_C_STATE_IDLE,
        }
      },
      GO_COMP_ACTIVE: (item: basicTreeItem) => {
        return {
          ...item,
          'cstate': FILE_C_STATE_ACTIVE,
        }
      },

      GO_DELETED: (item: basicTreeItem) => {
        return {
          ...item,
          'cstate': FILE_C_STATE_DELETED,
          'fstate': FILE_STATE_DELETED,
        }
      },
    },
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
    commands: {
      GO_FILE_IDLE: (item: basicTreeItem) => {
        return {
          ...item,
          'fstate': INPUT_STATE_IDLE,
        }
      },
      GO_FILE_VALID: (item: basicTreeItem) => {
        return {
          ...item,
          'fstate': INPUT_STATE_VALID,
        }
      },
      GO_FILE_INVALID: (item: basicTreeItem) => {
        return {
          ...item,
          'fstate': INPUT_STATE_INVALID,
        }
      },

      GO_COMP_IDLE: (item: basicTreeItem) => {
        return {
          ...item,
          'cstate': INPUT_C_STATE_IDLE,
        }
      },
      GO_COMP_TYPING: (item: basicTreeItem) => {
        return {
          ...item,
          'cstate': INPUT_C_STATE_TYPING,
        }
      },

      GO_IDLE: (item: basicTreeItem) => {
        return {
          ...item,
          'cstate': INPUT_C_STATE_IDLE,
          'fstate': INPUT_STATE_IDLE,
        }
      },
      GO_HIDDEN: (item: basicTreeItem) => {
        return {
          ...item,
          'cstate': INPUT_C_STATE_HIDDEN,
          'fstate': INPUT_STATE_HIDDEN,
        }
      }
    },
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

  constructor(rootApi: Object) {
    // $FlowIgnore
    this.rootApi = rootApi;
  }

  initState(item: basicTreeItem): itemInitialStates {
    if (!FEStateApi.treeItemMap[item.type]) {
      throw Error("Error no such type of tree item type")
    }
    return FEStateApi.treeItemMap[item.type].initialState;
  }

  transition(item: basicTreeItem, command: string): basicTreeItem { // TODO command enum
    if (!item.fstate || !item.cstate) {
      throw Error("Error required states not avbl");
    }
    const commandFn = FEStateApi.treeItemMap[item.type].commands[command];
    return commandFn(item);
  }

}

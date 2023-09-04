// TRACK, TRANSITION EACH ITEM COMPONENT_STATE
// 1. Provide model for each state
// 2. Provide transitions
// 3. Getters like grabPayload
// 4.
import { FILE_C_STATE_ACTIVE, FILE_C_STATE_DELETED, FILE_C_STATE_IDLE, FILE_STATE_DELETED, FILE_STATE_IDLE, FILE_STATE_RENAME, FOLDER_C_STATE_DELETED, FOLDER_C_STATE_EXPANDED, FOLDER_C_STATE_IDLE, FOLDER_STATE_DELETED, FOLDER_STATE_IDLE, FOLDER_STATE_RENAME, INPUT_C_STATE_HIDDEN, INPUT_C_STATE_IDLE, INPUT_C_STATE_TYPING, INPUT_STATE_HIDDEN, INPUT_STATE_IDLE, INPUT_STATE_INVALID, INPUT_STATE_VALID } from "../data/TreeStateOptions";
import { STANDART_FILE, STANDART_FOLDER } from "../data/TreeItemOptions";
import { CFO_NEW_FILE, CFO_NEW_FOLDER } from "../data";
import { ItemTypes, DirItemCommand, InputItemCommand, ItemCommand } from "../types";
export default class FEStateApi {
  static FOLDER_STATES = {
    commands: new Map([[DirItemCommand.GO_F_IDLE, item => {
      return {
        ...item,
        'fstate': FOLDER_STATE_IDLE
      };
    }], [DirItemCommand.GO_F_RENAME, item => {
      return {
        ...item,
        'fstate': FOLDER_STATE_RENAME
      };
    }], [DirItemCommand.GO_C_IDLE, item => {
      return {
        ...item,
        'cstate': FOLDER_C_STATE_IDLE
      };
    }], [DirItemCommand.GO_C_EXPAND, item => {
      return {
        ...item,
        'cstate': FOLDER_C_STATE_EXPANDED
      };
    }], [DirItemCommand.GO_FC_DELETED, item => {
      return {
        ...item,
        'cstate': FOLDER_C_STATE_DELETED,
        'fstate': FOLDER_STATE_DELETED
      };
    }]]),
    initialState: {
      fstate: FOLDER_STATE_IDLE,
      cstate: FOLDER_C_STATE_IDLE
    },
    fstate: {
      'idle': 'IDLE',
      'renaming': 'RENAMING'
    },
    cstate: {
      'idle': 'IDLE',
      'expanded': 'EXPANDED'
    }
  };
  static FILE_STATES = {
    commands: new Map([[ItemCommand.GO_F_IDLE, item => {
      return {
        ...item,
        'fstate': FILE_STATE_IDLE
      };
    }], [ItemCommand.GO_F_RENAME, item => {
      return {
        ...item,
        'fstate': FILE_STATE_RENAME
      };
    }], [ItemCommand.GO_C_IDLE, item => {
      return {
        ...item,
        'cstate': FILE_C_STATE_IDLE
      };
    }], [ItemCommand.GO_C_ACTIVE, item => {
      return {
        ...item,
        'cstate': FILE_C_STATE_ACTIVE
      };
    }], [ItemCommand.GO_FC_DELETED, item => {
      return {
        ...item,
        'cstate': FILE_C_STATE_DELETED,
        'fstate': FILE_STATE_DELETED
      };
    }]]),
    initialState: {
      fstate: FILE_STATE_IDLE,
      cstate: FILE_C_STATE_IDLE
    },
    fstate: {
      'idle': 'IDLE',
      'renaming': 'RENAMING'
    },
    cstate: {
      'idle': 'IDLE',
      'active': 'ACTIVE'
    }
  };
  static INPUT_STATES = {
    commands: new Map([[InputItemCommand.GO_F_IDLE, item => {
      return {
        ...item,
        'fstate': INPUT_STATE_IDLE
      };
    }], [InputItemCommand.GO_F_VALID, item => {
      return {
        ...item,
        'fstate': INPUT_STATE_VALID
      };
    }], [InputItemCommand.GO_F_INVALID, item => {
      return {
        ...item,
        'fstate': INPUT_STATE_INVALID
      };
    }], [InputItemCommand.GO_C_IDLE, item => {
      return {
        ...item,
        'cstate': INPUT_C_STATE_IDLE
      };
    }], [InputItemCommand.GO_C_TYPING, item => {
      return {
        ...item,
        'cstate': INPUT_C_STATE_TYPING
      };
    }], [InputItemCommand.GO_FC_IDLE, item => {
      return {
        ...item,
        'cstate': INPUT_C_STATE_IDLE,
        'fstate': INPUT_STATE_IDLE
      };
    }], [InputItemCommand.GO_FC_HIDDEN, item => {
      return {
        ...item,
        'cstate': INPUT_C_STATE_HIDDEN,
        'fstate': INPUT_STATE_HIDDEN
      };
    }]]),
    initialState: {
      fstate: INPUT_STATE_IDLE,
      cstate: INPUT_C_STATE_IDLE
    },
    fstate: {
      'idle': 'IDLE',
      'valid': 'VALID_INPUT',
      'invalid': 'INVALID_INPUT'
    },
    cstate: {
      'idle': 'IDLE',
      'typing': 'TYPING'
    }
  };
  static treeItemMap = new Map([[ItemTypes.INPUT_SLOT, FEStateApi.INPUT_STATES], [ItemTypes.STANDART_FOLDER, FEStateApi.FOLDER_STATES], [ItemTypes.STANDART_FILE, FEStateApi.FILE_STATES], [ItemTypes.CFO_NEW_FILE, FEStateApi.INPUT_STATES], [ItemTypes.CFO_NEW_FOLDER, FEStateApi.INPUT_STATES]]);
  constructor(rootApi) {
    this.rootApi = rootApi;
  }
  initState(item) {
    const typeMappedData = FEStateApi.treeItemMap.get(item.type);
    if (!typeMappedData) throw Error("Error no data for item type");
    return typeMappedData.initialState;
  }
  transition(item, command) {
    if (!item.fstate || !item.cstate) throw Error("Error no required state attributes (cstate, fstate) in item");
    const mappedTransitionData = FEStateApi.treeItemMap.get(item.type);
    if (!mappedTransitionData) throw Error(`Error, transtiion data not found for item`);
    const commandFn = mappedTransitionData.commands.get(command);
    if (!commandFn) throw Error('Error no required transition in <commands> for item');
    return commandFn(item);
  }
}
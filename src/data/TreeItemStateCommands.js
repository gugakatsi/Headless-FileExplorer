// State commands types
import { INPUT_SLOT, STANDART_FILE, STANDART_FOLDER } from "./TreeItemOptions";

export const STATE_COMMAND_TYPE_FILE = 'F';
export const STATE_COMMAND_TYPE_COMPONENT = 'C';
export const STATE_COMMAND_TYPE_FC = 'FC';

export const stateCommandTypeChecker = {
  [STATE_COMMAND_TYPE_COMPONENT]: (command) => {
    return command.contains("_C_");
  },
  [STATE_COMMAND_TYPE_FILE]: (command) => {
    return command.contains("_F_");
  },
  [STATE_COMMAND_TYPE_FC]: (command) => {
    return command.contains('_FC_');
  }
};

export const filterStateCommandsByType = (source, type) => {
  return source.filter((command) => {
    return stateCommandTypeChecker[type](command);
  })
}

// Folder
export const GO_F_IDLE = "GO_F_IDLE";
export const GO_F_RENAME = "GO_F_RENAME";
export const GO_C_IDLE = "GO_C_IDLE";
export const GO_C_EXPAND = "GO_C_EXPAND";
export const GO_FC_DELETED = "GO_FC_DELETED";

// File
export const GO_C_ACTIVE = "GO_F_IDLE";

// Input
export const GO_F_VALID = "GO_F_VALID";
export const GO_F_INVALID = "GO_F_INVALID";
export const GO_C_TYPING = "GO_C_TYPING";
export const GO_FC_IDLE = "GO_FC_IDLE";
export const GO_FC_HIDDEN = "GO_FC_HIDDEN";

export const STANDART_FOLDER_STATE_COMMANDS = [
  GO_F_IDLE,
  GO_F_RENAME,
  GO_C_IDLE,
  GO_C_EXPAND,
  GO_FC_DELETED
];

export const STANDART_FILE_STATE_COMMANDS = [
  GO_F_IDLE,
  GO_F_RENAME,
  GO_C_IDLE,
  GO_C_ACTIVE,
  GO_FC_DELETED
];

export const INPUT_SLOT_STATE_COMMANDS = [
  GO_F_IDLE,
  GO_F_VALID,
  GO_F_INVALID,
  GO_FC_IDLE,
  GO_C_TYPING,
  GO_FC_IDLE,
  GO_FC_HIDDEN
];

export const TREE_TYPE_MAPPED_STATE_COMMANDS = {
  [STANDART_FOLDER]: STANDART_FOLDER_STATE_COMMANDS,
  [STANDART_FILE]: STANDART_FILE_STATE_COMMANDS,
  [INPUT_SLOT]: INPUT_SLOT_STATE_COMMANDS,
}

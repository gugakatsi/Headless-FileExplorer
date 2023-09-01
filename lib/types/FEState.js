// type - ENUM of file cstate/fstate
// type - ENUM of folder cstate/fstate
// type - ENUM of input cstate/fstate
// type - COMMAND enum  ?
import { FOLDER_C_STATE_DELETED, FOLDER_C_STATE_EXPANDED, FOLDER_C_STATE_IDLE, FOLDER_STATE_DELETED, FOLDER_STATE_IDLE, FOLDER_STATE_RENAME } from "../data";
export const DirItemCommand = require("flow-enums-runtime").Mirrored(["GO_F_IDLE", "GO_F_RENAME", "GO_C_IDLE", "GO_C_EXPAND", "GO_FC_DELETED"]);
export const ItemCommand = require("flow-enums-runtime").Mirrored(["GO_F_IDLE", "GO_F_RENAME", "GO_C_IDLE", "GO_C_ACTIVE", "GO_FC_DELETED"]);
export const InputItemCommand = require("flow-enums-runtime").Mirrored(["GO_F_IDLE", "GO_C_IDLE", "GO_F_VALID", "GO_F_INVALID", "GO_C_TYPING", "GO_FC_IDLE", "GO_FC_HIDDEN"]);
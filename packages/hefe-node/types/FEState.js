"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ItemCommand = exports.InputItemCommand = exports.DirItemCommand = void 0;
var _data = require("../data");
// type - ENUM of file cstate/fstate
// type - ENUM of folder cstate/fstate
// type - ENUM of input cstate/fstate
// type - COMMAND enum  ?

var DirItemCommand = exports.DirItemCommand = require("flow-enums-runtime").Mirrored(["GO_F_IDLE", "GO_F_RENAME", "GO_C_IDLE", "GO_C_EXPAND", "GO_FC_DELETED"]);
var ItemCommand = exports.ItemCommand = require("flow-enums-runtime").Mirrored(["GO_F_IDLE", "GO_F_RENAME", "GO_C_IDLE", "GO_C_ACTIVE", "GO_FC_DELETED"]);
var InputItemCommand = exports.InputItemCommand = require("flow-enums-runtime").Mirrored(["GO_F_IDLE", "GO_C_IDLE", "GO_F_VALID", "GO_F_INVALID", "GO_C_TYPING", "GO_FC_IDLE", "GO_FC_HIDDEN"]);
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.stateCommandTypeChecker = exports.filterStateCommandsByType = exports.TREE_TYPE_MAPPED_STATE_COMMANDS = exports.STATE_COMMAND_TYPE_FILE = exports.STATE_COMMAND_TYPE_FC = exports.STATE_COMMAND_TYPE_COMPONENT = exports.STANDART_FOLDER_STATE_COMMANDS = exports.STANDART_FILE_STATE_COMMANDS = exports.INPUT_SLOT_STATE_COMMANDS = exports.GO_F_VALID = exports.GO_F_RENAME = exports.GO_F_INVALID = exports.GO_F_IDLE = exports.GO_FC_IDLE = exports.GO_FC_HIDDEN = exports.GO_FC_DELETED = exports.GO_C_TYPING = exports.GO_C_IDLE = exports.GO_C_EXPAND = exports.GO_C_ACTIVE = void 0;
var _TreeItemOptions = require("./TreeItemOptions");
var _stateCommandTypeChec, _TREE_TYPE_MAPPED_STA;
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } // State commands types
var STATE_COMMAND_TYPE_FILE = exports.STATE_COMMAND_TYPE_FILE = 'F';
var STATE_COMMAND_TYPE_COMPONENT = exports.STATE_COMMAND_TYPE_COMPONENT = 'C';
var STATE_COMMAND_TYPE_FC = exports.STATE_COMMAND_TYPE_FC = 'FC';
var stateCommandTypeChecker = exports.stateCommandTypeChecker = (_stateCommandTypeChec = {}, _defineProperty(_stateCommandTypeChec, STATE_COMMAND_TYPE_COMPONENT, function (command) {
  return command.contains("_C_");
}), _defineProperty(_stateCommandTypeChec, STATE_COMMAND_TYPE_FILE, function (command) {
  return command.contains("_F_");
}), _defineProperty(_stateCommandTypeChec, STATE_COMMAND_TYPE_FC, function (command) {
  return command.contains('_FC_');
}), _stateCommandTypeChec);
var filterStateCommandsByType = exports.filterStateCommandsByType = function filterStateCommandsByType(source, type) {
  return source.filter(function (command) {
    return stateCommandTypeChecker[type](command);
  });
};

// Folder
var GO_F_IDLE = exports.GO_F_IDLE = "GO_F_IDLE";
var GO_F_RENAME = exports.GO_F_RENAME = "GO_F_RENAME";
var GO_C_IDLE = exports.GO_C_IDLE = "GO_C_IDLE";
var GO_C_EXPAND = exports.GO_C_EXPAND = "GO_C_EXPAND";
var GO_FC_DELETED = exports.GO_FC_DELETED = "GO_FC_DELETED";

// File
var GO_C_ACTIVE = exports.GO_C_ACTIVE = "GO_F_IDLE";

// Input
var GO_F_VALID = exports.GO_F_VALID = "GO_F_VALID";
var GO_F_INVALID = exports.GO_F_INVALID = "GO_F_INVALID";
var GO_C_TYPING = exports.GO_C_TYPING = "GO_C_TYPING";
var GO_FC_IDLE = exports.GO_FC_IDLE = "GO_FC_IDLE";
var GO_FC_HIDDEN = exports.GO_FC_HIDDEN = "GO_FC_HIDDEN";
var STANDART_FOLDER_STATE_COMMANDS = exports.STANDART_FOLDER_STATE_COMMANDS = [GO_F_IDLE, GO_F_RENAME, GO_C_IDLE, GO_C_EXPAND, GO_FC_DELETED];
var STANDART_FILE_STATE_COMMANDS = exports.STANDART_FILE_STATE_COMMANDS = [GO_F_IDLE, GO_F_RENAME, GO_C_IDLE, GO_C_ACTIVE, GO_FC_DELETED];
var INPUT_SLOT_STATE_COMMANDS = exports.INPUT_SLOT_STATE_COMMANDS = [GO_F_IDLE, GO_F_VALID, GO_F_INVALID, GO_FC_IDLE, GO_C_TYPING, GO_FC_IDLE, GO_FC_HIDDEN];
var TREE_TYPE_MAPPED_STATE_COMMANDS = exports.TREE_TYPE_MAPPED_STATE_COMMANDS = (_TREE_TYPE_MAPPED_STA = {}, _defineProperty(_TREE_TYPE_MAPPED_STA, _TreeItemOptions.STANDART_FOLDER, STANDART_FOLDER_STATE_COMMANDS), _defineProperty(_TREE_TYPE_MAPPED_STA, _TreeItemOptions.STANDART_FILE, STANDART_FILE_STATE_COMMANDS), _defineProperty(_TREE_TYPE_MAPPED_STA, _TreeItemOptions.INPUT_SLOT, INPUT_SLOT_STATE_COMMANDS), _TREE_TYPE_MAPPED_STA);
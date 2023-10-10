"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TREE_ITEM_TYPE_MAPPED_STATES = exports.STATE_TYPE_F = exports.STATE_TYPE_C = exports.INPUT_STATE_VALID = exports.INPUT_STATE_LOCKED = exports.INPUT_STATE_INVALID = exports.INPUT_STATE_IDLE = exports.INPUT_STATE_HIDDEN = exports.INPUT_F_STATE_OPTIONS = exports.INPUT_C_STATE_TYPING = exports.INPUT_C_STATE_OPTIONS = exports.INPUT_C_STATE_LOCKED = exports.INPUT_C_STATE_IDLE = exports.INPUT_C_STATE_HIDDEN = exports.FOLDER_STATE_RENAME = exports.FOLDER_STATE_IDLE = exports.FOLDER_STATE_DELETED = exports.FOLDER_STATE_DELETE = exports.FOLDER_F_STATE_OPTIONS = exports.FOLDER_C_STATE_OPTIONS = exports.FOLDER_C_STATE_IDLE = exports.FOLDER_C_STATE_EXPANDED = exports.FOLDER_C_STATE_DELETED = exports.FILE_STATE_RENAME = exports.FILE_STATE_PASTE = exports.FILE_STATE_IDLE = exports.FILE_STATE_DELETED = exports.FILE_STATE_DELETE = exports.FILE_STATE_COPY = exports.FILE_F_STATE_OPTIONS = exports.FILE_C_STATE_OPTIONS = exports.FILE_C_STATE_IDLE = exports.FILE_C_STATE_DELETED = exports.FILE_C_STATE_ACTIVE = void 0;
var _TreeItemOptions = require("./TreeItemOptions");
var _STANDART_FOLDER, _STANDART_FILE, _INPUT_SLOT, _TREE_ITEM_TYPE_MAPPE;
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /* File file and component states */ // File and component states
var FILE_STATE_RENAME = exports.FILE_STATE_RENAME = 'FS_RENAME';
var FILE_STATE_DELETE = exports.FILE_STATE_DELETE = 'FS_DELETE';
var FILE_STATE_PASTE = exports.FILE_STATE_PASTE = 'FS_PASTE';
var FILE_STATE_COPY = exports.FILE_STATE_COPY = 'FS_COPY';
var FILE_STATE_IDLE = exports.FILE_STATE_IDLE = 'FS_IDLE';
var FILE_STATE_DELETED = exports.FILE_STATE_DELETED = 'FS_DELETED';
var FILE_F_STATE_OPTIONS = exports.FILE_F_STATE_OPTIONS = [FILE_STATE_RENAME, FILE_STATE_DELETE, FILE_STATE_PASTE, FILE_STATE_COPY, FILE_STATE_IDLE, FILE_STATE_DELETED];
var FILE_C_STATE_IDLE = exports.FILE_C_STATE_IDLE = 'FS_C_IDLE';
var FILE_C_STATE_ACTIVE = exports.FILE_C_STATE_ACTIVE = 'FS_C_ACTIVE';
var FILE_C_STATE_DELETED = exports.FILE_C_STATE_DELETED = 'FS_C_DELETED';
var FILE_C_STATE_OPTIONS = exports.FILE_C_STATE_OPTIONS = [FILE_C_STATE_IDLE, FILE_C_STATE_ACTIVE, FILE_C_STATE_DELETED];

// Folder file and component states
var FOLDER_STATE_IDLE = exports.FOLDER_STATE_IDLE = 'FOS_IDLE';
var FOLDER_STATE_RENAME = exports.FOLDER_STATE_RENAME = 'FOS_RENAME';
var FOLDER_STATE_DELETE = exports.FOLDER_STATE_DELETE = 'FOS_DELETE';
var FOLDER_STATE_DELETED = exports.FOLDER_STATE_DELETED = 'FOS_DELETED';
var FOLDER_F_STATE_OPTIONS = exports.FOLDER_F_STATE_OPTIONS = [FOLDER_STATE_IDLE, FOLDER_STATE_RENAME, FOLDER_STATE_DELETE, FOLDER_STATE_DELETED];
var FOLDER_C_STATE_IDLE = exports.FOLDER_C_STATE_IDLE = 'FOS_C_IDLE';
var FOLDER_C_STATE_EXPANDED = exports.FOLDER_C_STATE_EXPANDED = 'FOS_C_EXPANDED';
var FOLDER_C_STATE_DELETED = exports.FOLDER_C_STATE_DELETED = 'FOS_C_DELETED';
var FOLDER_C_STATE_OPTIONS = exports.FOLDER_C_STATE_OPTIONS = [FOLDER_C_STATE_IDLE, FOLDER_C_STATE_EXPANDED, FOLDER_C_STATE_DELETED];

// Input file and component states
var INPUT_STATE_HIDDEN = exports.INPUT_STATE_HIDDEN = 'IN_HIDDEN';
var INPUT_STATE_VALID = exports.INPUT_STATE_VALID = 'IN_VALID_INPUT';
var INPUT_STATE_INVALID = exports.INPUT_STATE_INVALID = 'IN_INVALID_INPUT';
var INPUT_STATE_IDLE = exports.INPUT_STATE_IDLE = 'IN_IDLE';
var INPUT_STATE_LOCKED = exports.INPUT_STATE_LOCKED = 'IN_LOCKED';
var INPUT_F_STATE_OPTIONS = exports.INPUT_F_STATE_OPTIONS = [INPUT_STATE_HIDDEN, INPUT_STATE_VALID, INPUT_STATE_INVALID, INPUT_STATE_IDLE, INPUT_STATE_LOCKED];
var INPUT_C_STATE_LOCKED = exports.INPUT_C_STATE_LOCKED = 'IN_C_LOCKED';
var INPUT_C_STATE_HIDDEN = exports.INPUT_C_STATE_HIDDEN = 'IN_C_HIDDEN';
var INPUT_C_STATE_IDLE = exports.INPUT_C_STATE_IDLE = 'IN_C_IDLE';
var INPUT_C_STATE_TYPING = exports.INPUT_C_STATE_TYPING = 'IN_C_TYPING';
var INPUT_C_STATE_OPTIONS = exports.INPUT_C_STATE_OPTIONS = [INPUT_C_STATE_LOCKED, INPUT_C_STATE_HIDDEN, INPUT_C_STATE_IDLE, INPUT_C_STATE_TYPING];

// State types
var STATE_TYPE_C = exports.STATE_TYPE_C = 'COMPONENT';
var STATE_TYPE_F = exports.STATE_TYPE_F = 'FILE';
var TREE_ITEM_TYPE_MAPPED_STATES = exports.TREE_ITEM_TYPE_MAPPED_STATES = (_TREE_ITEM_TYPE_MAPPE = {}, _defineProperty(_TREE_ITEM_TYPE_MAPPE, _TreeItemOptions.STANDART_FOLDER, (_STANDART_FOLDER = {}, _defineProperty(_STANDART_FOLDER, STATE_TYPE_C, FOLDER_C_STATE_OPTIONS), _defineProperty(_STANDART_FOLDER, STATE_TYPE_F, FOLDER_F_STATE_OPTIONS), _STANDART_FOLDER)), _defineProperty(_TREE_ITEM_TYPE_MAPPE, _TreeItemOptions.STANDART_FILE, (_STANDART_FILE = {}, _defineProperty(_STANDART_FILE, STATE_TYPE_C, FILE_C_STATE_OPTIONS), _defineProperty(_STANDART_FILE, STATE_TYPE_F, FOLDER_F_STATE_OPTIONS), _STANDART_FILE)), _defineProperty(_TREE_ITEM_TYPE_MAPPE, _TreeItemOptions.INPUT_SLOT, (_INPUT_SLOT = {}, _defineProperty(_INPUT_SLOT, STATE_TYPE_C, INPUT_C_STATE_OPTIONS), _defineProperty(_INPUT_SLOT, STATE_TYPE_F, INPUT_F_STATE_OPTIONS), _INPUT_SLOT)), _TREE_ITEM_TYPE_MAPPE);
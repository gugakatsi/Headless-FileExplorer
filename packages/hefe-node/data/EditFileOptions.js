"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.EditFolderOptions = exports.EditFileOptions = exports.EFO_RENAME = exports.EFO_PASTE = exports.EFO_DELETE = exports.EFO_COPY = void 0;
var _TreeItemOptions = require("./TreeItemOptions");
var _modes, _modes2;
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
var EFO_RENAME = exports.EFO_RENAME = 'RENAME_FILE';
var EFO_DELETE = exports.EFO_DELETE = 'DELETE_FILE';
var EFO_COPY = exports.EFO_COPY = 'COPY_FILE';
var EFO_PASTE = exports.EFO_PASTE = 'PASTE_IN_FILE';
var EditFileOptions = exports.EditFileOptions = {
  'modes': (_modes = {}, _defineProperty(_modes, _TreeItemOptions.TREEI_MODE_READ_WRITE, [{
    title: 'Rename'
  }, {
    title: 'Delete'
  }, {
    title: 'Copy'
  }, {
    title: 'Paste'
  }]), _defineProperty(_modes, _TreeItemOptions.TREEI_MODE_READ_ONLY, [{
    title: 'Copy'
  }]), _modes),
  'array': [{
    title: 'Rename'
  }, {
    title: 'Delete'
  }, {
    title: 'Copy'
  }, {
    title: 'Paste'
  }],
  'kv': {
    'Rename': EFO_RENAME,
    'Delete': EFO_DELETE,
    'Copy': EFO_COPY,
    'Paste': EFO_PASTE
  }
};
var EditFolderOptions = exports.EditFolderOptions = {
  'modes': (_modes2 = {}, _defineProperty(_modes2, _TreeItemOptions.TREEI_MODE_READ_WRITE, [{
    title: 'Rename'
  }, {
    title: 'Delete'
  }]), _defineProperty(_modes2, _TreeItemOptions.TREEI_MODE_READ_ONLY, []), _modes2),
  'array': [{
    title: 'Rename'
  }, {
    title: 'Delete'
  }],
  'kv': {
    'Rename': EFO_RENAME,
    'Delete': EFO_DELETE
  }
};
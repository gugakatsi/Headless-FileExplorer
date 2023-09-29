"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.CreateFileOptions = exports.CFO_NEW_FOLDER = exports.CFO_NEW_FILE = void 0;
var _TreeItemOptions = require("./TreeItemOptions");
var _modes;
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
var CFO_NEW_FILE = exports.CFO_NEW_FILE = 'CFO_NEW_FILE';
var CFO_NEW_FOLDER = exports.CFO_NEW_FOLDER = 'CFO_NEW_FOLDER';
var CreateFileOptions = exports.CreateFileOptions = {
  'modes': (_modes = {}, _defineProperty(_modes, _TreeItemOptions.TREEI_MODE_READ_ONLY, []), _defineProperty(_modes, _TreeItemOptions.TREEI_MODE_READ_WRITE, [{
    title: 'New File'
  }, {
    title: 'New Folder'
  }]), _modes),
  'array': [{
    title: 'New File'
  }, {
    title: 'New Folder'
  }],
  'kv': {
    'New File': CFO_NEW_FILE,
    'New Folder': CFO_NEW_FOLDER
  }
};
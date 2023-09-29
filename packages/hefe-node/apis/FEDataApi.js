"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _data = require("../data");
var _FEObjUtils = require("../utils/FEObjUtils");
var _types = require("../types");
var _class;
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } // Get initial datas for treeItem(s)
var FEDataApi = exports["default"] = /*#__PURE__*/function () {
  function FEDataApi(rootApi) {
    _classCallCheck(this, FEDataApi);
    this.rootApi = rootApi;
  }

  // TODO merging maybe not good idea ?
  _createClass(FEDataApi, null, [{
    key: "getDataForItem",
    value: function getDataForItem(type, prefilledData) {
      if (!FEDataApi.typeMap.get(type)) {
        throw Error('Error no such type tree item data' + prefilledData);
      }
      return (0, _FEObjUtils.mergeObjects)(FEDataApi.typeMap.get(type), prefilledData);
    }
  }]);
  return FEDataApi;
}();
_class = FEDataApi;
_defineProperty(FEDataApi, "INPUT_SLOT_DATA", {
  type: _types.ItemTypes.INPUT_SLOT,
  title: '...'
});
_defineProperty(FEDataApi, "NEW_FILE_DATA", {
  type: _types.ItemTypes.CFO_NEW_FILE,
  title: 'Create new file'
});
_defineProperty(FEDataApi, "NEW_FOLDER_DATA", {
  type: _types.ItemTypes.CFO_NEW_FOLDER,
  title: 'Create new folder'
});
_defineProperty(FEDataApi, "STANDART_FOLDER_DATA", {
  type: _types.ItemTypes.STANDART_FOLDER,
  title: 'Sample folder title',
  children: []
});
_defineProperty(FEDataApi, "STANDART_FILE_DATA", {
  type: _types.ItemTypes.STANDART_FILE,
  title: 'Sample file title'
});
_defineProperty(FEDataApi, "typeMap", new Map([[_types.ItemTypes.INPUT_SLOT, _class.INPUT_SLOT_DATA], [_types.ItemTypes.CFO_NEW_FILE, _class.NEW_FILE_DATA], [_types.ItemTypes.CFO_NEW_FOLDER, _class.NEW_FOLDER_DATA], [_types.ItemTypes.STANDART_FOLDER, _class.STANDART_FOLDER_DATA], [_types.ItemTypes.STANDART_FILE, _class.STANDART_FILE_DATA]]));
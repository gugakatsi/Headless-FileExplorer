"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _TreeStateOptions = require("../data/TreeStateOptions");
var _TreeItemOptions = require("../data/TreeItemOptions");
var _data = require("../data");
var _types = require("../types");
var _class;
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } // TRACK, TRANSITION EACH ITEM COMPONENT_STATE
// 1. Provide model for each state
// 2. Provide transitions
// 3. Getters like grabPayload
// 4.
var FEStateApi = exports["default"] = /*#__PURE__*/function () {
  function FEStateApi(rootApi) {
    _classCallCheck(this, FEStateApi);
    this.rootApi = rootApi;
  }
  _createClass(FEStateApi, [{
    key: "initState",
    value: function initState(item) {
      var typeMappedData = FEStateApi.treeItemMap.get(item.type);
      if (!typeMappedData) throw Error("Error no data for item type");
      return typeMappedData.initialState;
    }
  }, {
    key: "transition",
    value: function transition(item, command) {
      if (!item.fstate || !item.cstate) throw Error("Error no required state attributes (cstate, fstate) in item");
      var mappedTransitionData = FEStateApi.treeItemMap.get(item.type);
      if (!mappedTransitionData) throw Error("Error, transtiion data not found for item");
      var commandFn = mappedTransitionData.commands.get(command);
      if (!commandFn) throw Error('Error no required transition in <commands> for item');
      return commandFn(item);
    }
  }]);
  return FEStateApi;
}();
_class = FEStateApi;
_defineProperty(FEStateApi, "FOLDER_STATES", {
  commands: new Map([[_types.DirItemCommand.GO_F_IDLE, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'fstate': _TreeStateOptions.FOLDER_STATE_IDLE
    });
  }], [_types.DirItemCommand.GO_F_RENAME, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'fstate': _TreeStateOptions.FOLDER_STATE_RENAME
    });
  }], [_types.DirItemCommand.GO_C_IDLE, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'cstate': _TreeStateOptions.FOLDER_C_STATE_IDLE
    });
  }], [_types.DirItemCommand.GO_C_EXPAND, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'cstate': _TreeStateOptions.FOLDER_C_STATE_EXPANDED
    });
  }], [_types.DirItemCommand.GO_FC_DELETED, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'cstate': _TreeStateOptions.FOLDER_C_STATE_DELETED,
      'fstate': _TreeStateOptions.FOLDER_STATE_DELETED
    });
  }]]),
  initialState: {
    fstate: _TreeStateOptions.FOLDER_STATE_IDLE,
    cstate: _TreeStateOptions.FOLDER_C_STATE_IDLE
  },
  fstate: {
    'idle': 'IDLE',
    'renaming': 'RENAMING'
  },
  cstate: {
    'idle': 'IDLE',
    'expanded': 'EXPANDED'
  }
});
_defineProperty(FEStateApi, "FILE_STATES", {
  commands: new Map([[_types.ItemCommand.GO_F_IDLE, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'fstate': _TreeStateOptions.FILE_STATE_IDLE
    });
  }], [_types.ItemCommand.GO_F_RENAME, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'fstate': _TreeStateOptions.FILE_STATE_RENAME
    });
  }], [_types.ItemCommand.GO_C_IDLE, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'cstate': _TreeStateOptions.FILE_C_STATE_IDLE
    });
  }], [_types.ItemCommand.GO_C_ACTIVE, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'cstate': _TreeStateOptions.FILE_C_STATE_ACTIVE
    });
  }], [_types.ItemCommand.GO_FC_DELETED, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'cstate': _TreeStateOptions.FILE_C_STATE_DELETED,
      'fstate': _TreeStateOptions.FILE_STATE_DELETED
    });
  }]]),
  initialState: {
    fstate: _TreeStateOptions.FILE_STATE_IDLE,
    cstate: _TreeStateOptions.FILE_C_STATE_IDLE
  },
  fstate: {
    'idle': 'IDLE',
    'renaming': 'RENAMING'
  },
  cstate: {
    'idle': 'IDLE',
    'active': 'ACTIVE'
  }
});
_defineProperty(FEStateApi, "INPUT_STATES", {
  commands: new Map([[_types.InputItemCommand.GO_F_IDLE, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'fstate': _TreeStateOptions.INPUT_STATE_IDLE
    });
  }], [_types.InputItemCommand.GO_F_VALID, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'fstate': _TreeStateOptions.INPUT_STATE_VALID
    });
  }], [_types.InputItemCommand.GO_F_INVALID, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'fstate': _TreeStateOptions.INPUT_STATE_INVALID
    });
  }], [_types.InputItemCommand.GO_C_IDLE, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'cstate': _TreeStateOptions.INPUT_C_STATE_IDLE
    });
  }], [_types.InputItemCommand.GO_C_TYPING, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'cstate': _TreeStateOptions.INPUT_C_STATE_TYPING
    });
  }], [_types.InputItemCommand.GO_FC_IDLE, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'cstate': _TreeStateOptions.INPUT_C_STATE_IDLE,
      'fstate': _TreeStateOptions.INPUT_STATE_IDLE
    });
  }], [_types.InputItemCommand.GO_FC_HIDDEN, function (item) {
    return _objectSpread(_objectSpread({}, item), {}, {
      'cstate': _TreeStateOptions.INPUT_C_STATE_HIDDEN,
      'fstate': _TreeStateOptions.INPUT_STATE_HIDDEN
    });
  }]]),
  initialState: {
    fstate: _TreeStateOptions.INPUT_STATE_IDLE,
    cstate: _TreeStateOptions.INPUT_C_STATE_IDLE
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
});
_defineProperty(FEStateApi, "treeItemMap", new Map([[_types.ItemTypes.INPUT_SLOT, _class.INPUT_STATES], [_types.ItemTypes.STANDART_FOLDER, _class.FOLDER_STATES], [_types.ItemTypes.STANDART_FILE, _class.FILE_STATES], [_types.ItemTypes.CFO_NEW_FILE, _class.INPUT_STATES], [_types.ItemTypes.CFO_NEW_FOLDER, _class.INPUT_STATES]]));
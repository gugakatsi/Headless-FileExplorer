"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _FEFilesApi = _interopRequireDefault(require("./FEFilesApi"));
var _FETreeApi = _interopRequireDefault(require("./FETreeApi"));
var _FEStateApi = _interopRequireDefault(require("./FEStateApi"));
var _TreeEvents = require("../data/TreeEvents");
var _FEObjUtils = require("../utils/FEObjUtils");
var _FEEventsApi = _interopRequireDefault(require("./FEEventsApi"));
var _FEFiles = require("../types/FEFiles");
var _FEEvents = require("../types/FEEvents");
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
var FileExploreApi = /*#__PURE__*/function () {
  function FileExploreApi(options) {
    _classCallCheck(this, FileExploreApi);
    _defineProperty(this, "injectedProps", {});
    this.eventsApi = new _FEEventsApi["default"](this);
    this.fileApi = new _FEFilesApi["default"](this);
    this.treeApi = new _FETreeApi["default"](this);
    this.stateApi = new _FEStateApi["default"](this);
    var tree = options.initialData.tree,
      props = options.props;
    this.spreadProps(props || {});
    this.treeApi.setTree(tree || []);
  }
  _createClass(FileExploreApi, [{
    key: "spreadProps",
    value: function spreadProps(props) {
      var _this = this;
      Object.keys(props).forEach(function (propKey) {
        if (FileExploreApi.propsToMerge.indexOf(propKey) !== -1) {
          _this.injectedProps[propKey] = (0, _FEObjUtils.mergeMaps)(FileExploreApi.defaultProps[propKey], props[propKey]);
          return;
        }
        _this.injectedProps[propKey] = props[propKey];
      });
    }
  }]);
  return FileExploreApi;
}();
_defineProperty(FileExploreApi, "propsToMerge", ['eventHandler']);
_defineProperty(FileExploreApi, "defaultProps", {
  inputValidators: new Map([[_FEFiles.InputValidationEvents.TE_ITEM_CREATED, {
    "default": function _default(event, eventData) {}
  }], [_FEFiles.InputValidationEvents.TE_ITEM_RENAMED, {
    "default": function _default(event, eventData) {}
  }]]),
  eventHandler: new Map([[_FEEvents.TreeToggleEvents.TE_ITEM_TOGGLED, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }], [_FEEvents.TreeCreateEvents.TE_ITEM_CREATED, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }], [_FEEvents.TreeDeleteEvents.TE_ITEM_DELETED, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }], [_FEEvents.TreeRenameEvents.TE_ITEM_RENAMED, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }], [_FEEvents.TreeCopyEvents.TE_ITEM_COPIED, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }], [_FEEvents.TreePasteEvent.TE_ITEM_PASTED, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }], [_FEEvents.TreePasteEvent.TE_ITEM_PASTED_WITHOUT_KEYBOARD, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }],
  // Tree events
  [_FEEvents.TreeEvents.TE_TREE_UPDATED, {
    "default": function _default(event, eventData) {
      console.log('Tree updated', 'event', event, 'data', eventData);
    }
  }], [_FEEvents.TreeEvents.TE_TREE_FORCE_UPDATED, {
    "default": function _default(event, eventData) {
      console.log('Tree FORCE updated', 'event', event, 'data', eventData);
    }
  }], [_FEEvents.TreeEvents.TE_ACTIVE_TREE_UPDATED, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }], [_FEEvents.TreeEvents.TE_TREES_UPDATED, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }], [_FEEvents.TreeEvents.TE_TREE_ITEM_SET, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }], [_FEEvents.TreeEvents.TE_TREE_ITEM_DELETE, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }], [_FEEvents.TreeEvents.TE_TREE_ITEM_SORT, {
    "default": function _default(event, eventData) {
      console.log('event', event, 'data', eventData);
    }
  }]])
});
var _default2 = exports["default"] = FileExploreApi;
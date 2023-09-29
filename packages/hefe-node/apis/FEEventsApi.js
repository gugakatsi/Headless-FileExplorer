"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _utils = require("@domql/utils");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
var FEEventsApi = exports["default"] = /*#__PURE__*/function () {
  function FEEventsApi(rootApi) {
    _classCallCheck(this, FEEventsApi);
    _defineProperty(this, "eventLog", []);
    this.rootApi = rootApi;
  }
  _createClass(FEEventsApi, [{
    key: "triggerEvent",
    value: function triggerEvent(ev, evData) {
      var eventName = ev.eventName;
      if (!this.rootApi.injectedProps.eventHandler) {
        throw Error('Missing eventHandler prop in ROOT');
      }
      if (!this.rootApi.injectedProps.eventHandler.get(eventName)) {
        throw Error('FEEvents Error no such event');
      }

      // $FlowIgnore
      this.rootApi.injectedProps.eventHandler.get(eventName)["default"](_objectSpread({
        lastEventName: this.rootApi.eventsApi.getLastEvent(),
        tree: this.rootApi.treeApi.tree,
        activeTree: this.rootApi.treeApi.activeTree
      }, ev), _objectSpread({}, evData));
      this.pushEvent(eventName || 'TE_UNREC_EVENT');
    }
  }, {
    key: "pushEvent",
    value: function pushEvent(event) {
      // pushEventInHistoryStack
      this.eventLog.push(event);
    }
  }, {
    key: "popEvent",
    value: function popEvent() {
      this.eventLog.pop();
    }
  }, {
    key: "getLastEvent",
    value: function getLastEvent() {
      var log = (0, _utils.deepClone)(this.eventLog);
      return log[log.length - 1];
    }
  }]);
  return FEEventsApi;
}();
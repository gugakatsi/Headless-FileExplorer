"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.setItemByPath = exports.mergeObjects = exports.mergeMaps = exports.findItemByPath = exports.deleteItemByPath = exports.MultiKeyValue = exports.MultiKeyMapValue = void 0;
var _utils = require("@domql/utils");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
var MultiKeyValue = exports.MultiKeyValue = function MultiKeyValue(keys, value) {
  var obj = {};
  keys.forEach(function (key, i) {
    obj[key] = value;
  });
  return obj;
};
var MultiKeyMapValue = exports.MultiKeyMapValue = function MultiKeyMapValue(keys, value) {
  var map = new Map([]);
  keys.forEach(function (key, i) {
    map.set(key, value);
  });
  return map;
};
var mergeMaps = exports.mergeMaps = function mergeMaps(map1, map2) {
  var mergedMap = new Map(map1); // Create a copy of map1
  var _iterator = _createForOfIteratorHelper(map2),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _slicedToArray(_step.value, 2),
        key = _step$value[0],
        value = _step$value[1];
      mergedMap.set(key, value); // Add key-value pairs from map2 to the mergedMap
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return mergedMap;
};
var mergeObjects = exports.mergeObjects = function mergeObjects(obj1, obj2) {
  if (!obj2) return obj1;

  // TODO extract
  var output = _objectSpread({}, obj1);
  for (var key in obj2) {
    if (obj2.hasOwnProperty(key)) {
      if (Array.isArray(obj2[key])) {
        if (Array.isArray(obj1[key])) {
          output[key] = [].concat(_toConsumableArray(obj1[key]), _toConsumableArray(obj2[key]));
        } else {
          output[key] = obj2[key];
        }
      } else if (_typeof(obj2[key]) === 'object' && obj2[key] !== null) {
        if (_typeof(obj1[key]) === 'object' && obj1[key] !== null) {
          output[key] = (0, _utils.deepMerge)(obj1[key], obj2[key]);
        } else {
          output[key] = obj2[key];
        }
      } else {
        output[key] = obj2[key];
      }
    }
  }
  return output;
};
var deleteItemByPath = exports.deleteItemByPath = function deleteItemByPath(path, obj) {
  var lastIndex = path.length - 1;
  path.reduce(function (acc, key, idx) {
    if (Number.isInteger(parseInt(key)) && parseInt(key) == key) {
      key = parseInt(key);
    }
    if (idx === lastIndex) {
      if (Array.isArray(acc) && typeof key === 'number') {
        acc.splice(key, 1); // Remove the element at the specified index
      } else {
        delete acc[key]; // Delete the property from the object
      }
    }

    return acc[key];
  }, obj);
};
var findItemByPath = exports.findItemByPath = function findItemByPath(path, obj) {
  var currentObj = (0, _utils.deepClone)(obj);
  var _iterator2 = _createForOfIteratorHelper(path),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var key = _step2.value;
      // Check if the currentObj is an object or array and key exists in currentObj
      if ((_typeof(currentObj) === 'object' || Array.isArray(currentObj)) && key in currentObj) {
        currentObj = currentObj[key];
      } else {
        return undefined;
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return currentObj;
};
var setItemByPath = exports.setItemByPath = function setItemByPath(path, value, obj) {
  var lastIndex = path.length - 1;
  path.reduce(function (acc, key, idx) {
    // If current key points to an array element
    if (Number.isInteger(parseInt(key)) && parseInt(key) == key) {
      key = parseInt(key);
    }

    // If it's the last key in the path
    if (idx === lastIndex) {
      if (Array.isArray(acc[key])) {
        acc[key].unshift(value);
      } else {
        acc[key] = value;
      }
    } else {
      if (acc[key] === undefined) {
        // Check next key to determine whether to create an array or an object
        var nextKey = path[idx + 1];
        if (Number.isInteger(parseInt(nextKey)) && parseInt(nextKey) == nextKey) {
          acc[key] = [];
        } else {
          acc[key] = {};
        }
      }
    }
    return acc[key];
  }, obj);
};
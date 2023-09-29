"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _data = require("../data");
var _FEObjUtils = require("../utils/FEObjUtils");
var _FEEvents = require("../types/FEEvents");
var _FETree = require("../types/FETree");
var _types = require("../types");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
var FETreeApi = exports["default"] = /*#__PURE__*/function () {
  function FETreeApi(rootApi) {
    _classCallCheck(this, FETreeApi);
    _defineProperty(this, "tree", []);
    _defineProperty(this, "treeIdMap", {});
    // Get's updated on: setFileTree, itemCreate, itemDelete
    // activeFolders: [ {}, {}, {} ], activeFiles: [ {}, {}, {} ]
    // Update on each tree change - Linear function which filters/remarks active items
    // - Optimized function XYZ
    _defineProperty(this, "activeTree", new Map([]));
    _defineProperty(this, "activeIndexTree", new Map([[_FETree.ActiveTreeComponents.ActiveDirItems, {}], [_FETree.ActiveTreeComponents.ActiveItems, {}]]));
    this.rootApi = rootApi;
  }
  _createClass(FETreeApi, [{
    key: "setTree",
    value: function setTree(tree) {
      this.tree = (0, _data.withItemPaths)(tree, [], {
        generateIds: false
      });
      this.updateTreeIdMap();
      this.rootApi.eventsApi.triggerEvent({
        eventName: _FEEvents.TreeEvents.TE_TREE_UPDATED,
        subEventName: _FEEvents.TreeEvents.TE_TREE_UPDATED
      }, {
        tree: tree,
        activeFileTree: this.activeTree
      });
    }
  }, {
    key: "updateTreeIdMap",
    value: function updateTreeIdMap() {
      var _this = this;
      var tree = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.tree;
      tree.forEach(function (item, i) {
        _this.treeIdMap[item.id] = item;
        if (item.children) {
          _this.updateTreeIdMap(item.children);
        }
      });
    }
  }, {
    key: "insertTreeIdMap",
    value: function insertTreeIdMap(item) {
      this.treeIdMap[item.id] = item;
    }
  }, {
    key: "removeTreeIdMap",
    value: function removeTreeIdMap(item) {
      delete this.treeIdMap[item.id];
    }

    // TODO sort DirItems ? Rename func , refactor as said
  }, {
    key: "updateActiveTree",
    value: function updateActiveTree() {
      var _this2 = this;
      this.activeTree = this.collectActiveItems(this.tree);
      var sortActiveItems = function sortActiveItems(itemType) {
        var items = _this2.activeTree.get(itemType);
        if (!items) throw "Error during sorting, no such type of items in ActiveTree";
        return items.sort(function (a, b) {
          var itemCategory = _this2.activeIndexTree.get(itemType);
          if (!itemCategory) throw Error("No such item category in ActiveIndexTree");
          var itemA = itemCategory[a.id];
          var itemB = itemCategory[b.id];
          if (!itemA) throw Error("Error in sort, Item with id ".concat(a.id, " not found"));
          if (!itemB) throw Error("Error in sort, Item with id ".concat(b.id, " not found"));
          if (itemA.globalActiveIndex > itemB.globalActiveIndex) {
            return 1;
          } else if (itemA.globalActiveIndex < itemB.globalActiveIndex) {
            return -1;
          }
          return 0;
        });
      };
      this.activeTree.set(_FETree.ActiveTreeComponents.ActiveItems, sortActiveItems(_FETree.ActiveTreeComponents.ActiveItems));
    }
  }, {
    key: "collectActiveItems",
    value: function collectActiveItems(tree) {
      var _this3 = this;
      var activeDirItems = [];
      var activeItems = [];
      tree.forEach(function (treeItem, i) {
        if (treeItem.type === _types.ItemTypes.STANDART_FOLDER) {
          if (treeItem.cstate === _data.FOLDER_C_STATE_EXPANDED) {
            activeDirItems.push(_objectSpread(_objectSpread({}, treeItem), {}, {
              children: []
            }));
          }
          if (!treeItem.children) return;
          if (treeItem.children.length > 0) {
            var collectedActiveItems = _this3.collectActiveItems(treeItem.children);
            activeDirItems = [].concat(_toConsumableArray(activeDirItems), _toConsumableArray(collectedActiveItems.get(_FETree.ActiveTreeComponents.ActiveDirItems) || []));
            activeItems = [].concat(_toConsumableArray(activeItems), _toConsumableArray(collectedActiveItems.get(_FETree.ActiveTreeComponents.ActiveItems) || []));
          }
        } else if (treeItem.type === _types.ItemTypes.STANDART_FILE && treeItem.cstate === _data.FILE_C_STATE_ACTIVE) {
          activeItems.push(treeItem);
        }
      });
      return new Map([[_FETree.ActiveTreeComponents.ActiveDirItems, activeDirItems], [_FETree.ActiveTreeComponents.ActiveItems, activeItems]]);
    }
  }, {
    key: "updateActiveIndexTreeItem",
    value: function updateActiveIndexTreeItem(item, type, isActive) {
      var itemCategory = this.activeIndexTree.get(type);
      if (!itemCategory) {
        console.warn('Error during updating single index tree item, no such category', item.type);
        throw "Error during updating single index tree item, no such category, check logs";
      }
      if (isActive) {
        itemCategory[item.id] = {
          globalActiveIndex: Object.keys(itemCategory).length + 1
        };
        return;
      }

      // isNotActive
      delete itemCategory[item.id];
      // reindex after delete
      Object.keys(itemCategory).forEach(function (k, i) {
        itemCategory[k] = _objectSpread(_objectSpread({}, itemCategory[k]), {}, {
          globalActiveIndex: itemCategory[k].globalActiveIndex - 1
        });
      });
    }

    // FIXME: probably deepclone pretty slow +
  }, {
    key: "findItem",
    value: function findItem(id) {
      return this.treeIdMap[id];
    }
  }, {
    key: "findItemByPath",
    value: function findItemByPath(path) {
      return (0, _FEObjUtils.findItemByPath)(path, this.tree);
    }

    // For optimized way ??
    // getFirstLockedItemInTree(folderItemInPath) {
  }, {
    key: "setItem",
    value: function setItem(id, item) {
      var itemToUpdate = this.treeIdMap[id];

      // FIXME handle key deletion ?
      Object.keys(item).forEach(function (vKey, i) {
        // $FlowIgnore
        itemToUpdate[vKey] = item[vKey];
      });
      this.updateActiveTree();
      this.rootApi.eventsApi.triggerEvent({
        eventName: _FEEvents.TreeEvents.TE_TREE_ITEM_SET,
        subEventName: _FEEvents.TreeEvents.TE_TREE_ITEM_SET
      }, {
        item: itemToUpdate
      });
    }
  }, {
    key: "createItem",
    value: function createItem(itemPath, item) {
      (0, _FEObjUtils.setItemByPath)(itemPath, item, this.tree);
    }
  }, {
    key: "deleteItem",
    value: function deleteItem(id) {
      // Will this work ? FIXME
      var item = this.findItem(id);
      if (!item) {
        this.removeTreeIdMap(item);
        return;
      }

      // delete from tree
      (0, _FEObjUtils.deleteItemByPath)(item.itemPath, this.tree);
      // remove from id map
      this.removeTreeIdMap(item);
      this.rootApi.eventsApi.triggerEvent({
        eventName: _FEEvents.TreeEvents.TE_TREE_ITEM_DELETE,
        subEventName: _FEEvents.TreeEvents.TE_TREE_ITEM_DELETE
      }, {
        itemPath: item.itemPath
      });
    }
  }, {
    key: "sortItem",
    value: function sortItem(id) {
      // 1. Find item
      // 2. If item is folder -> sort it -> set it
      // 3. If item is file -> find parent item -> sort and set it
      var sortingFunc = function sortingFunc(a, b) {
        if (a.title < b.title) {
          return -1;
        }
        if (a.title > b.title) {
          return 1;
        }
        return 0;
      };
      var deepClone = function deepClone(item) {
        return item;
      };
      var item = this.findItem(id);
      if (!item) return;
      if (item.type === _types.ItemTypes.STANDART_FOLDER && item.children) {
        item.children = item.children.sort(sortingFunc);
        this.setItem(id, item);
        return;
      }
      var parentFolderPath = deepClone(item.itemPath);
      parentFolderPath.pop();
      parentFolderPath.pop();
      var parentItem = this.findItemByPath(parentFolderPath);
      if (parentItem && parentItem.children) {
        parentItem.children = parentItem.children.sort(sortingFunc);
        this.setItem(parentItem.id, parentItem);
      }

      // Because sorting let's array item lose refs FIXME add option forceupdated?
      this.setTree(this.tree);
      this.rootApi.eventsApi.triggerEvent({
        eventName: _FEEvents.TreeEvents.TE_TREE_ITEM_SORT,
        subEventName: _FEEvents.TreeEvents.TE_TREE_ITEM_SORT
      }, {
        itemPath: item.itemPath
      });
    }
  }]);
  return FETreeApi;
}();
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _data = require("../data");
var _FEDataApi = _interopRequireDefault(require("./FEDataApi"));
var _utils = require("@domql/utils");
var _FEState = require("../types/FEState");
var _FEEvents = require("../types/FEEvents");
var _FEFiles = require("../types/FEFiles");
var _FETree = require("../types/FETree");
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }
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
var FEFilesApi = exports["default"] = /*#__PURE__*/function () {
  function FEFilesApi(rootApi) {
    var _this = this;
    _classCallCheck(this, FEFilesApi);
    _defineProperty(this, "CALLBACKS", {
      'RENAME': {
        finishTyping: function finishTyping(item) {
          var id = item.id;
          var itemToUpdate = _this.rootApi.treeApi.findItem(id);
          itemToUpdate.title = item.title.length > 1 ? item.title : itemToUpdate.title; // clean this up

          var command = item.type === _FEFiles.ItemTypes.STANDART_FOLDER ? _FEState.DirItemCommand.GO_F_IDLE : _FEState.ItemCommand.GO_F_IDLE;
          itemToUpdate = _this.rootApi.stateApi.transition(itemToUpdate, command);
          _this.rootApi.treeApi.setItem(id, itemToUpdate);

          // Sort item
          _this.rootApi.treeApi.sortItem(id);
          _this.rootApi.eventsApi.triggerEvent({
            eventName: _FEEvents.TreeRenameEvents.TE_ITEM_RENAMED,
            subEventName: item.type === _FEFiles.ItemTypes.STANDART_FOLDER ? _FEEvents.TreeRenameEvents.TE_FOLDER_RENAMED : _FEEvents.TreeRenameEvents.TE_FILE_RENAMED
          }, {
            // itemBefore: { ? }
            itemRenamed: itemToUpdate
          });
        }
      },
      'CREATE': {
        typing: function typing(item) {
          // TODO validate input
        },
        finishTyping: function finishTyping(item) {
          var id = item.id;

          // INPUT VALIDATION if name is less than 1 characters delete it
          if (!item.title) {
            _this.rootApi.treeApi.deleteItem(id);
            return;
          }
          if (item.title.length < 1) {
            _this.rootApi.treeApi.deleteItem(id);
            return;
          }
          var creationType = item.type === _FEFiles.ItemTypes.CFO_NEW_FILE ? _FEFiles.ItemTypes.STANDART_FILE : _FEFiles.ItemTypes.STANDART_FOLDER;
          var createdItem = _FEDataApi["default"].getDataForItem(creationType, _objectSpread(_objectSpread({}, _this.rootApi.stateApi.initState({
            type: creationType
          })), {}, {
            title: item.title
          }));
          createdItem = _objectSpread(_objectSpread({}, createdItem), {}, {
            id: id
          });

          // this.rootApi.treeApi.deleteItem(itemPath);
          _this.rootApi.treeApi.setItem(id, createdItem);
          _this.rootApi.treeApi.sortItem(id);
          _this.rootApi.eventsApi.triggerEvent({
            eventName: _FEEvents.TreeCreateEvents.TE_ITEM_CREATED,
            subEventName: item.type === _FEFiles.ItemTypes.STANDART_FOLDER ? _FEEvents.TreeCreateEvents.TE_FOLDER_CREATED : _FEEvents.TreeCreateEvents.TE_FILE_CREATED
          }, {
            // itemBefore: { ? }
            itemCreated: createdItem
          });
        }
      },
      'DELETE': {},
      'COPY': {},
      'PASTE': {}
    });
    this.rootApi = rootApi;
  }

  // What id ?
  _createClass(FEFilesApi, [{
    key: "toggleItem",
    value: function toggleItem(id, options) {
      // itemPath will look like: key1 - key2 - key3
      // 1. Find item
      // 2. Folder - expand File - make active
      // 3. Update tree
      var item = this.rootApi.treeApi.findItem(id);
      var command;
      if (item.type === _FEFiles.ItemTypes.STANDART_FOLDER) {
        command = item.cstate === _data.FOLDER_C_STATE_EXPANDED ? _FEState.DirItemCommand.GO_C_IDLE : _FEState.DirItemCommand.GO_C_EXPAND;
        this.rootApi.treeApi.updateActiveIndexTreeItem(item, _FETree.ActiveTreeComponents.ActiveDirItems, command === _FEState.DirItemCommand.GO_C_EXPAND);
      } else if (item.type === _FEFiles.ItemTypes.STANDART_FILE) {
        command = item.cstate === _data.FILE_C_STATE_ACTIVE ? _FEState.ItemCommand.GO_C_IDLE : _FEState.ItemCommand.GO_C_ACTIVE;
        this.rootApi.treeApi.updateActiveIndexTreeItem(item, _FETree.ActiveTreeComponents.ActiveItems, command === _FEState.ItemCommand.GO_C_ACTIVE);
      }
      if (!command) {
        throw Error('No toggle() command found for');
      }
      var updatedItem = this.rootApi.stateApi.transition(item, command);
      this.rootApi.treeApi.setItem(id, _objectSpread(_objectSpread({}, item), updatedItem));
      this.rootApi.eventsApi.triggerEvent({
        eventName: _FEEvents.TreeToggleEvents.TE_ITEM_TOGGLED,
        subEventName: item.type === _FEFiles.ItemTypes.STANDART_FOLDER ? _FEEvents.TreeToggleEvents.TE_FOLDER_TOGGLED : _FEEvents.TreeToggleEvents.TE_FILE_TOGGLED
      }, {
        itemCreated: updatedItem
      });
    }
  }, {
    key: "create",
    value: function create(createType, id) {
      var opts = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      var newItemPathOverride = opts.newItemPathOverride;
      var item;
      var newItemPath = [];
      if (id) {
        item = this.rootApi.treeApi.findItem(id);
        newItemPath = newItemPathOverride ||
        // $FlowIgnore
        Array.isArray(item) ? item.itemPath : [].concat(_toConsumableArray(item.itemPath), ["".concat(new Date())]);
      }
      if (newItemPathOverride) {
        newItemPath = newItemPathOverride;
      }
      var inputFieldItem = _objectSpread(_objectSpread({}, _FEDataApi["default"].getDataForItem(createType, this.rootApi.stateApi.initState({
        type: createType
      }))), {}, {
        itemPath: newItemPath,
        //
        id: (0, _data.generateId)()
      });

      // Expand folder if it's not FIXME
      var hasParent = newItemPath.length > 1;
      if (hasParent) {
        // is not top
        var parentItemPath = (0, _utils.deepClone)(newItemPath);
        parentItemPath.pop();
        var parentItem = this.rootApi.treeApi.findItemByPath(parentItemPath);
        if (parentItem !== null && parentItem !== undefined && parentItem.cstate !== _data.FOLDER_C_STATE_EXPANDED) {
          this.toggleItem(parentItem.id, {
            treeRootUpdate: true
          });
        }
      }
      this.rootApi.treeApi.createItem(newItemPath, inputFieldItem);
      this.rootApi.treeApi.insertTreeIdMap(inputFieldItem);
      this.rootApi.treeApi.setTree(this.rootApi.treeApi.tree);
      this.rootApi.eventsApi.triggerEvent({
        eventName: _FEEvents.TreeCreateEvents.TE_ITEM_CREATED,
        subEventName: createType === _FEFiles.ItemTypes.CFO_NEW_FOLDER ? _FEEvents.TreeCreateEvents.TE_CFO_INPUT_CREATED : _FEEvents.TreeCreateEvents.TE_CF_INPUT_CREATED
      }, {
        itemCreated: inputFieldItem
      });
      // 1. Create input field ( with placeholder for file or folder 'type XYZ' )
      // 2. Insert meta_data in componentItem: creationType, parentKey
      // 3. Generate callback which will be sticked to component
      // 4. Callback: if valid entry appends in Tree, if not-valid skips, -> delete input field from tree
      // 5. Callback: Sort Folder/Subfiles which it will be
    }
  }, {
    key: "delete",
    value: function _delete(id) {
      // 1. Delete Folder/File with It's children from Tree
      // 2. Sort Folders or Files
      // 3. Update tree

      // this.rootApi.treeApi.deleteItem(itemPath); // maybe not ?
      var updatedItem = this.rootApi.treeApi.findItem(id);
      if (!updatedItem) {
        throw Error("No item for id " + id);
      }
      var command = function command() {
        switch (updatedItem.type) {
          case _FEFiles.ItemTypes.STANDART_FOLDER:
            return _FEState.ItemCommand.GO_FC_DELETED;
          case _FEFiles.ItemTypes.STANDART_FILE:
            return _FEState.DirItemCommand.GO_FC_DELETED;
          default:
            throw Error('No such type in system to find command for - <type> <id>');
        }
      };
      updatedItem = this.rootApi.stateApi.transition(updatedItem, command());
      this.rootApi.treeApi.setItem(id, updatedItem);
      this.rootApi.treeApi.removeTreeIdMap(updatedItem);
      this.rootApi.eventsApi.triggerEvent({
        eventName: _FEEvents.TreeDeleteEvents.TE_ITEM_DELETED,
        subEventName: updatedItem.type === _FEFiles.ItemTypes.STANDART_FOLDER ? _FEEvents.TreeDeleteEvents.TE_FOLDER_DELETED : _FEEvents.TreeDeleteEvents.TE_FILE_DELETED
      }, {
        itemDeleted: updatedItem
      });
    }
  }, {
    key: "rename",
    value: function rename(id) {
      var itemToUpdate = this.rootApi.treeApi.findItem(id);

      // FIXME map for such kind of things to be flowy
      var command = itemToUpdate.type === _FEFiles.ItemTypes.STANDART_FOLDER ? _FEState.DirItemCommand.GO_F_RENAME : _FEState.ItemCommand.GO_F_RENAME;
      itemToUpdate = this.rootApi.stateApi.transition(itemToUpdate, command);
      this.rootApi.treeApi.setItem(id, itemToUpdate);

      //
      this.rootApi.eventsApi.triggerEvent({
        eventName: _FEEvents.TreeRenameEvents.TE_ITEM_RENAMED,
        subEventName: _FEEvents.TreeRenameEvents.TE_INPUT_RENAMED // FIXME
      }, {
        itemToRename: itemToUpdate
      });

      // 1. Find item
      // 2. Change item's state to RENAME
      // 3. Generate callback sticked to component
      // 4. Callback: invalid: callback for error valid: update in tree
      // 5. Callback: sort Folder/Files
    }
  }, {
    key: "copy",
    value: function copy(id) {
      var _this2 = this;
      var callback = function callback(item, eventData) {
        _this2.rootApi.eventsApi.triggerEvent({
          eventName: _FEEvents.TreeCopyEvents.TE_ITEM_COPIED,
          subEventName: _FEEvents.TreeCopyEvents.TE_FILE_COPIED
        }, _objectSpread({
          itemToCopy: item
        }, eventData));
      };
      var item = this.rootApi.treeApi.findItem(id);
      if (!item.payload) {
        callback(item, {
          error: 'No payload!'
        });
        return;
      }
      var clipboardProvider = this.rootApi.injectedProps.clipboardProvider;
      if (!clipboardProvider) {
        throw Error('Unable to copy, no clipboardProvider provided');
      }
      clipboardProvider.writeText(item.payload).then(function () {
        callback(item, {
          error: null
        });
      })["catch"](function (error) {
        callback(item, {
          error: error
        });
      });

      // 1. Find item
      // 2. Copy item's payload to clipboard
      // 3. If callback provided do callback ( maybe alert )
    }
  }, {
    key: "paste",
    value: function paste(id, payload, options) {
      var _this3 = this;
      // 1. Find item
      // 2. Update item's payload in Tree
      // 3. Callback ( maybe updating code in separate codemirror )
      var callback = function callback(item, eventData) {
        _this3.rootApi.eventsApi.triggerEvent({
          eventName: _FEEvents.TreePasteEvent.TE_ITEM_PASTED,
          subEventName: payload ? _FEEvents.TreePasteEvent.TE_ITEM_PASTED : _FEEvents.TreePasteEvent.TE_ITEM_PASTED_WITHOUT_KEYBOARD
        }, _objectSpread({
          itemToPaste: item
        }, eventData));
      };
      var updatedPayload;
      var item = this.rootApi.treeApi.findItem(id);
      if (payload) {
        item.payload = payload;
        this.rootApi.treeApi.setItem(id, item);
        callback(item, {
          error: null,
          text: payload
        });
        return;
      }
      var clipboardProvider = this.rootApi.injectedProps.clipboardProvider;
      if (!clipboardProvider) {
        throw Error('Unable to paste, no clipboardProvider provided');
      }
      clipboardProvider.readText().then(function (clipboardText) {
        item.payload = clipboardText;
        updatedPayload = clipboardText;
        _this3.rootApi.treeApi.setItem(id, item);
        callback(item, {
          error: null,
          text: clipboardText
        });
      })["catch"](function (error) {
        callback(item, {
          error: error
        });
      });
    }
  }]);
  return FEFilesApi;
}();
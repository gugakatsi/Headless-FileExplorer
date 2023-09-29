"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.TreeToggleEvents = exports.TreeRenameEvents = exports.TreePasteEvent = exports.TreeEvents = exports.TreeDeleteEvents = exports.TreeCreateEvents = exports.TreeCopyEvents = void 0;
var TreeToggleEvents = exports.TreeToggleEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_TOGGLED", "TE_FILE_TOGGLED", "TE_FOLDER_TOGGLED"]);
var TreeCreateEvents = exports.TreeCreateEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_CREATED", "TE_FILE_CREATED", "TE_FOLDER_CREATED", "TE_INPUT_CREATED", "TE_CF_INPUT_CREATED", "TE_CFO_INPUT_CREATED"]);
var TreeDeleteEvents = exports.TreeDeleteEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_DELETED", "TE_FILE_DELETED", "TE_FOLDER_DELETED", "TE_INPUT_DELETED"]);
var TreeRenameEvents = exports.TreeRenameEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_RENAMED", "TE_FILE_RENAMED", "TE_FOLDER_RENAMED", "TE_INPUT_RENAMED"]);
var TreeCopyEvents = exports.TreeCopyEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_COPIED", "TE_FILE_COPIED"]);
var TreePasteEvent = exports.TreePasteEvent = require("flow-enums-runtime").Mirrored(["TE_ITEM_PASTED", "TE_ITEM_PASTED_WITHOUT_KEYBOARD", "TE_FILE_PASTED"]);
var TreeEvents = exports.TreeEvents = require("flow-enums-runtime").Mirrored(["TE_TREE_UPDATED", "TE_TREE_FORCE_UPDATED", "TE_ACTIVE_TREE_UPDATED", "TE_TREES_UPDATED", "TE_TREE_ITEM_SET", "TE_TREE_ITEM_DELETE", "TE_TREE_ITEM_SORT"]);
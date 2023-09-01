import { TE_ITEM_TOGGLED } from "../data";
export const TreeToggleEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_TOGGLED", "TE_FILE_TOGGLED", "TE_FOLDER_TOGGLED"]);
export const TreeCreateEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_CREATED", "TE_FILE_CREATED", "TE_FOLDER_CREATED", "TE_INPUT_CREATED", "TE_CF_INPUT_CREATED", "TE_CFO_INPUT_CREATED"]);
export const TreeDeleteEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_DELETED", "TE_FILE_DELETED", "TE_FOLDER_DELETED", "TE_INPUT_DELETED"]);
export const TreeRenameEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_RENAMED", "TE_FILE_RENAMED", "TE_FOLDER_RENAMED", "TE_INPUT_RENAMED"]);
export const TreeCopyEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_COPIED", "TE_FILE_COPIED"]);
export const TreePasteEvent = require("flow-enums-runtime").Mirrored(["TE_ITEM_PASTED", "TE_ITEM_PASTED_WITHOUT_KEYBOARD", "TE_FILE_PASTED"]);
export const TreeEvents = require("flow-enums-runtime").Mirrored(["TE_TREE_UPDATED", "TE_TREE_FORCE_UPDATED", "TE_ACTIVE_TREE_UPDATED", "TE_TREES_UPDATED", "TE_TREE_ITEM_SET", "TE_TREE_ITEM_DELETE", "TE_TREE_ITEM_SORT"]);
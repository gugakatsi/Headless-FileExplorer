"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ItemTypes = exports.InputValidationEvents = exports.FileItemTypes = exports.CreateItemTypes = void 0;
// type - toggleItem() --> opts { treeRootStateUpdate }
// type - create() --> opts { treeRootUpdate, newItemPathOverride }
// type - paste() --> payload, options = { treeRootState }
var ItemTypes = exports.ItemTypes = require("flow-enums-runtime").Mirrored(["STANDART_FOLDER", "STANDART_FILE", "INPUT_SLOT", "CFO_NEW_FILE", "CFO_NEW_FOLDER"]);
var FileItemTypes = exports.FileItemTypes = require("flow-enums-runtime").Mirrored(["STANDART_FOLDER", "STANDART_FILE", "INPUT_SLOT"]);
var CreateItemTypes = exports.CreateItemTypes = require("flow-enums-runtime").Mirrored(["CFO_NEW_FILE", "CFO_NEW_FOLDER"]);
var InputValidationEvents = exports.InputValidationEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_CREATED", "TE_ITEM_RENAMED"]);
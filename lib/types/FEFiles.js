import { CFO_NEW_FILE, CFO_NEW_FOLDER } from "../data";

// type - toggleItem() --> opts { treeRootStateUpdate }
// type - create() --> opts { treeRootUpdate, newItemPathOverride }
// type - paste() --> payload, options = { treeRootState }

export const ItemTypes = require("flow-enums-runtime").Mirrored(["STANDART_FOLDER", "STANDART_FILE", "INPUT_SLOT", "CFO_NEW_FILE", "CFO_NEW_FOLDER"]);
export const FileItemTypes = require("flow-enums-runtime").Mirrored(["STANDART_FOLDER", "STANDART_FILE", "INPUT_SLOT"]);
export const CreateItemTypes = require("flow-enums-runtime").Mirrored(["CFO_NEW_FILE", "CFO_NEW_FOLDER"]);
export const InputValidationEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_CREATED", "TE_ITEM_RENAMED"]);
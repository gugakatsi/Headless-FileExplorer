// type - toggleItem() --> opts { treeRootStateUpdate }
// type - create() --> opts { treeRootUpdate, newItemPathOverride }
// type - paste() --> payload, options = { treeRootState }
export const InputValidationEvents = require("flow-enums-runtime").Mirrored(["TE_ITEM_CREATED", "TE_ITEM_RENAMED"]);

// TODO enums ?
// TODO maybe postOperationCallbacks ?
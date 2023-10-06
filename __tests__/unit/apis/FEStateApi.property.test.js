// 1. rootApi {}
// 2. XYZ_STATES {}
// 3. treeItemMap Map<ItemType, XYZ_STATE>
// 4. initState ( item: treeItemSkeleton )
// 5. transition ( item: basicTreeItem, command: TreeItemCommand )

// 1. None
// 2. FC test each states 'commands' with FC generated array of basicTreeItem
// 3. Same as #2 and with FC generated ItemTypes
// 4. FC generated treeItemSkeleton versions
// 5. 1) FC generated basicTreeItem versions  2) FC generated TreeItemCommands ( existing, nonexisting ) 3) re-combine these 2 args

// FC tasks: array of TreeIteCommands, array of treeItemSkeleton, ?ItemTypes

// INTEGRATED
// 1. After/Before Creating item
// 2. After/Before Renaming item
// 3. After/Before Deleting item

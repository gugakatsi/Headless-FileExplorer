// 1. rootApi {}
// 2. CALLBACKS {} args - RENAME, CREATE, DELETE, COPY, PASTE
// 3. toggleItem (id: treeItemId, options?: toggleItemOptions)
// 4. create (createType: ItemTypes, id: treeItemId, opts?: createItemOptions)
// 5. delete (id: treeItemId)
// 6. rename (id: treeItemId)
// 7. copy (id: treeItemId)
// 8. paste (id: treeItemId, payload: pasteItemPayload, options?: pasteItemOptions)

// 1. none
// 2. FC generate array of RENAME,CREATE,DELETE etc... arbs... --> Throws error non-existing callback parent name? -->  returns func list on existing
// 2.1 CALLBACKS.RENAME.finishTyping ( item: basicTreeItem ) - FC generate possible input basicTreeItem(s, some with empty title etc ARBS)
// 2.2 CALLBACKS.CREATE.finishTyping ( item: basicTreeItem ) - same as #2.1
// 3. Based on exsisting generated arbs tree , gather existing and non-existing ID-s ? // INTEGRATED
// 4. ( createType: FC generete create item types (non-existing also), id: same way as #3 ?, opts: FC generate possible createOpts )
// 5. Same as #3
// 6. Same as #3
// 7. Same as #3
// 8. ( id: same as #3, payload: FC generate all types of payload, not only string!)

// FC Arbs Tasks: CALLBACKS toplevel array ( including corrupted ones), basicTreeItem ( in different states etc ), createType ( corrupted ones  ), createOpts, payloads
// FC func arbs tasks: genearting tree -> and generating ids from here ( existing and nonexisting )

// INTEGRATED
// 1. preCallback -> CALLBACKS cycle -> anotherPreCallback

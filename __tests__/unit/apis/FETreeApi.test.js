// Things to test how to test
// We have 4 data structs , all of them dynamic
// So Let's test like this:
// Check initial data structs
// They sync correctly ?
// What about edge cases ?
// Possible pitfalls ? ( js specific like with objs )
// Is it ready for such feats ? ( undo / redo )


/*
                More static
*/
// 1. Contains valid root api instance
// 2. Contains empty tree[]
// 3. Contains empty treeIdMap{}
// 4. Contains empty activeTree
// 5. Contains empty activeIndexTree
// 6. Each func triggers correct EVENT

//        Let's simple facade interfaces
// 1. setTree() changes tree
// 1.1 setTree() sets tree with each item correct shape - ID, itemPath, basicData??
// 2. setTree() updates treeIdMap
// 3. setTree() tree and treeIdMap are in sync
// 4. setTree() calls correct EVENT with args!

// 5. updateTreeIdMap() sets up hashmap{}
// 6. updateTreeIdMap() hashmap is synced with initial Tree[]
// 7. updateTreeIdMap() what if tree[] is empty
// 8. updateTreeIdMap() tree is not object , how it mutated ?

// 9. insertsTreeIdMap() inserts item in hash map
// 9.1 insertsTreeIdMap() throws error if item has no ID
// 9.2 insertsTreeIdMap() warns if item has missing data ? no valid shapesish
// 9.3 insertsTreeIdMap()

// 10. removeTreeIdMap() throws error if no ID
// 10.1 removeTreeIdMap()

// IDEA: recodring callstacks[] so we can get and get flows to test ?
// 11. updateActiveTree() throws error if activeTree/activeIndexTree is undefined/null
// 12. updateActiveTree() throws error during sorting if unknown type of activeIndexTree component received
// 13. updateActiveTree() throws error during sorting if any of activeIndexTree item is undefined or not mapped
// 14. updateActiveTree() updates activeTree correctly ordered

// 15. collectActiveItems() throws error if tree is undefined or not array
// 16. collectActiveItems() in tree loop if any of item is not right shape / misses identifcators throws error
// 17. collectActiveItems() returns correct map if correct args!
// 18. collectActiveItems()

// 19. updateActiveIndexTreeItem() throws error if item is missing shape/IDs
// 20. updateActiveIndexTreeItem() throws error if no such category
// 21. updateActiveIndexTreeItem() throws errorISH if item isActive and already in itemCategory
// 22. updateActiveIndexTreeItem() throws error if item isNotActive and not in itemCategory
// 23. updateActiveIndexTreeItem() if item isActive set's correctly in itemCategory with globalActiveIndex
// 24. updateActiveIndexTreeItem() if item isNotActive deletes record in itemCategory and re-indexes correctly whole category

// 25. findItem() - throws error if item has no ID
// 26. findItem() - return item correctly if good args!
// 27. findItem() - throws error if hashMap is undefined or not {}
// 28. findItem() - throws error if tree is not valid

// 29. findItemByPath() - same test cases as findItem()
// 30. findItemByPath() - throws error if path is not [].length > 0 and contains only nums

// 31. setItem() - throws error if no item with id
// 32. setItem() - throws error if updated item is not correct shape
// 33. setItem() - throws error if tree not valid
// 34. setItem() - updates item correctly if valid args!
// 35. setItem() - triggers correct event with args!

// 36. createItem() - throws error if args not valid
// 37. createItem() - throws error if tree not valid

// 38. deleteItem() - throws error if ID not valid or no item with such ID
// 39. deleteItem() - throws error if tree/hashmap not valid
// 40. deleteItem() - throws error if throws error if item no in hashmap
// 41. deleteItem() - if correct args removes from Tree/Hash
// 42. deleteItem() - calls correct event with args!

// 43. sortItem() - throws error if no such item ID
// 44. sortItem() - tree validation
// 45. sortItem() - stops func after going up 2x times
// 46. sortItem() - throws error if detects strange relationship ( parent of item is file )
// 47. sortItem() - sorts current or parent item
// 48. sortItem() - correct EVENt trigger with args!


/*

*/
// 1. Any dynamic feat added to api(s) affects tree
// 2. Mostly adding tree item types
// 3. Tracking tree/hash mutations across places
// 4. Undo/Redo how can it be tested ? saving recording of each action ... .. .

/*
Skeleton is valid at a glance
  Contains valid root API instance

  Contains valid props and funcs

Each func triggers a correct event
  XYZ triggers when

setTree() works correctly at a glance
  changes tree

  updates treeIdMap{} correctly

  tree and treeIdMap{} are in sync

updateTreeIdMap() works correctly at a glance
  sets up hashmap{} correctly

  is synced with initial tree[]

  what if tree[] gets emptied

insertsTreeIdMap() works correctly at a glance
  inserts item in hashmap{}

  throws error if item has no id

  warns if item has missing required data

removeTreeIdMap() works correctly at a glance
  throws error if no ID

updateActiveTree() works correctly at a glance
  throws error if activeTree/activeIndexTree is undefined/null

  throws error during sorting if unknown type of activeIndexTree component received

  throws error during sorting if any of activeIndexTree item is undefined or not mapped

  updates activeTree correctly ordered

collectActiveItems() works correctly at a glance
  throws error if tree is undefined or not array

  in tree loop if any of item is not right shape / misses identifications throws error

  returns correct map if correct args!

updateActiveIndexTreeItem() works correctly at a glance
  throws error if item is missing shape/IDs

  throws error if no such category

  throws errorISH if item isActive and already in itemCategory

  throws error if item isNotActive and not in itemCategory

  if item isActive set's correctly in itemCategory with globalActiveIndex

  if item isNotActive deletes record in itemCategory and re-indexes correctly whole category

findItem() works correctly at a glance
  throws error if item has no ID

  return item correctly if good args!

  throws error if hashMap is undefined or not {}

  throws error if tree is not valid

findItemByPath() works correctly at a glance
  same test cases as findItem

  throws error if path is not [].length > 0 and contains only nums

setItem() works correctly at a glance
  throws error if no item with id

  throws error if updated item is not correct shape

  throws error if tree not valid

  updates item correctly if valid args!

createItem() works correctly at a glance
  throws error if args not valid

  throws error if tree not valid

deleteItem() works correctly at a glance
  throws error if ID not valid or no item with such ID

  throws error if tree/hashmap not valid

  throws error if item no in hashmap

  if correct args removes from Tree/Hash

sortItem() works correctly at a glance
  throws error if no such item ID

  stops func after going up 2x times

  throws error if detects strange relationship ( parent of item is file )

  sorts current or parent item

*/

describe('Skeleton is valid at a glance', () => {
  test('Contains valid root API instance', () => {
    //
  });

  test('Contains valid props and funcs', () => {
    //
  });
});

describe('Each func triggers a correct event', () => {
  test('XYZ triggers when', () => {
    //
  });
});

describe('setTree() works correctly at a glance', () => {
  test('changes tree', () => {
    //
  });

  test('updates treeIdMap{} correctly', () => {
    //
  });

  test('tree and treeIdMap{} are in sync', () => {
    //
  });
});

describe('updateTreeIdMap() works correctly at a glance', () => {
  test('sets up hashmap{} correctly', () => {
    //
  });

  test('is synced with initial tree[]', () => {
    //
  });

  test('what if tree[] gets emptied', () => {
    //
  });
});

describe('insertsTreeIdMap() works correctly at a glance', () => {
  test('inserts item in hashmap{}', () => {
    //
  });

  test('throws error if item has no id', () => {
    //
  });

  test('warns if item has missing required data', () => {
    //
  });
});

describe('removeTreeIdMap() works correctly at a glance', () => {
  test('throws error if no ID', () => {
    //
  });
});

describe('updateActiveTree() works correctly at a glance', () => {
  test('throws error if activeTree/activeIndexTree is undefined/null', () => {
    //
  });

  test('throws error during sorting if unknown type of activeIndexTree component received', () => {
    //
  });

  test('throws error during sorting if any of activeIndexTree item is undefined or not mapped', () => {
    //
  });

  test('updates activeTree correctly ordered', () => {
    //
  });
});

describe('collectActiveItems() works correctly at a glance', () => {
  test('throws error if tree is undefined or not array', () => {
    //
  });

  test('in tree loop if any of item is not right shape / misses identifications throws error', () => {
    //
  });

  test('returns correct map if correct args!', () => {
    //
  });
});

describe('updateActiveIndexTreeItem() works correctly at a glance', () => {
  test('throws error if item is missing shape/IDs', () => {
    //
  });

  test('throws error if no such category', () => {
    //
  });

  test('throws errorISH if item isActive and already in itemCategory', () => {
    //
  });

  test('throws error if item isNotActive and not in itemCategory', () => {
    //
  });

  test("if item isActive set's correctly in itemCategory with globalActiveIndex", () => {
    //
  });

  test('if item isNotActive deletes record in itemCategory and re-indexes correctly whole category', () => {
    //
  });
});

describe('findItem() works correctly at a glance', () => {
  test('throws error if item has no ID', () => {
    //
  });

  test('return item correctly if good args!', () => {
    //
  });

  test('throws error if hashMap is undefined or not {}', () => {
    //
  });

  test('throws error if tree is not valid', () => {
    //
  });
});

describe('findItemByPath() works correctly at a glance', () => {
  test('same test cases as findItem', () => {
    //
  });

  test('throws error if path is not [].length > 0 and contains only nums', () => {
    //
  });
});

describe('setItem() works correctly at a glance', () => {
  test('throws error if no item with id', () => {
    //
  });

  test('throws error if updated item is not correct shape', () => {
    //
  });

  test('throws error if tree not valid', () => {
    //
  });

  test('updates item correctly if valid args!', () => {
    //
  });
});

describe('createItem() works correctly at a glance', () => {
  test('throws error if args not valid', () => {
    //
  });

  test('throws error if tree not valid', () => {
    //
  });
});

describe('deleteItem() works correctly at a glance', () => {
  test('throws error if ID not valid or no item with such ID', () => {
    //
  });

  test('throws error if tree/hashmap not valid', () => {
    //
  });

  test('throws error if item no in hashmap', () => {
    //
  });

  test('if correct args removes from Tree/Hash', () => {
    //
  });
});

describe('sortItem() works correctly at a glance', () => {
  test('throws error if no such item ID', () => {
    //
  });

  test('stops func after going up 2x times', () => {
    //
  });

  test('throws error if detects strange relationship ( parent of item is file )', () => {
    //
  });

  test('sorts current or parent item', () => {
    //
  });
});


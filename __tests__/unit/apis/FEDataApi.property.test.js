// 1. rootApi
// 2. INPUT_SLOT_DATA and other data(s)
// 3. typeMap<treeItemType, treeItemBasicData>
// 4. getDataForItem(type: treeItemType, prefilledData: Object)

// 1. None
// 2. Make arbs for XYZ_DATA - considering types and titles ( title empty ? )
// 3. typeMap - test with Array<Arbs XYZ_DATA> ?
// 3.5
// 4. getDataForItem - battle test args 1. FC generate array of <TreeItemType> 2. FC generate array of different <PreffiledData>

// FC tasks: 1. arbs for: BASIC_XYZ_DATA, TREE_ITEM_TYPE, PREFILLED_BASIC_DATA

// ! INTEGRATION TEST
// 4.5 Integration test after battle testing getDataForItem -> in flow will pop errors for which specific prefilledBasicData it can't handle

describe('getDataItem bombed with args', () => {
  
})

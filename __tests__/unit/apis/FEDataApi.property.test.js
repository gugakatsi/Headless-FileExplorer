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
const { test, fc } = require('@fast-check/jest');

const FEExploreApi = require("../../../packages/hefe-node/apis/FileExploreApi").default;
const FEDataApi = require("../../../packages/hefe-node/apis/FEDataApi").default;
const {
  randomTreeItemTypeArbs,
  randomTreeCreateItemTypeArbs,
} = require('../__arbitraries__/Tree');


describe('getDataItem bombed with args', () => {
  // const feExploreApi = new FEExploreApi({
  //   initialData: {},
  //   props: {
  //     eventHandler: new Map(),
  //   }
  // })
  // const feDataApi = new FEDataApi(feExploreApi);

  test.prop(
    [
      fc.oneof(randomTreeItemTypeArbs(), randomTreeCreateItemTypeArbs()),
      fc.object(),
    ],
    {
      verbose: 2,
      // seed is needed for replay
      // path is for directly hopping on failed case
      // endOnFailure is immediately stop on failure and do not attempt to shrink the case
    }
  )(
    'Just bombs args',
    (itemType, randomPrefilledData) => {
      const dataForItemType = FEDataApi.getDataForItem(itemType, randomPrefilledData);
      expect(dataForItemType).toEqual(expect.objectContaining({
        ...FEDataApi.typeMap.get(itemType),
        ...randomPrefilledData
      }))
    }
  )
})

// TODO Features setDataItemForType --> then bomb test it , in flow as well
describe('In flow getDataItem tests', () => {

  test.prop(
    [
      fc.oneof(randomTreeItemTypeArbs(), randomTreeCreateItemTypeArbs()),
      fc.object(),
    ],
    {
      verbose: 2,
      // seed is needed for replay
      // path is for directly hopping on failed case
      // endOnFailure is immediately stop on failure and do not attempt to shrink the case
    }
  )(
    'CFO_NEW_FILE --()--> getDataForItem --()--> CHECK INPUT SLOT DATA',
    (itemType, randomPrefilledData) => {
      const dataForItemType = FEDataApi.getDataForItem(itemType, randomPrefilledData);
      expect(dataForItemType).toEqual(expect.objectContaining({
        ...FEDataApi.typeMap.get(itemType),
        ...randomPrefilledData
      }))
    }
  );


})

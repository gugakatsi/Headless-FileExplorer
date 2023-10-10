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

/*
Bombing transitions with variations of BasicTreeItem
 bombing transitions and state checking

Bombing TreeItemMap{} with random ItemTypes
 bombing TreeIteMap.get

Bombing initState() with various TreeItemSkeleton
 bombing initState args

Bombing transition() with args
 bombing args random basicTreeItem and random treeItemComands ( non-existing as well )

In flow
 transition to XYZ -> new transition
*/
const { test, fc } = require('@fast-check/jest');
const {randomTreeItemTypeArbs, basicTreeItemWithRandomStateAndData, randomTreeItemCommand} = require("../__arbitraries__/Tree");
const {STANDART_FOLDER} = require("../../../packages/hefe-node/data/TreeItemOptions");
const FEStateApi = require("../../../packages/hefe-node/apis/FEStateApi").default;
const FEExploreApi = require("../../../packages/hefe-node/apis/FileExploreApi").default;

const rootApi = new FEExploreApi({
  initialData: {},
  props: {
    eventHandler: new Map(),
  }
});
const feStateApi = new FEStateApi(rootApi);

describe('Bombing transitions{} with variations of BasicTreeItem', () => {

  // test.prop(
  //   [],
  //   {}
  // )
  // (
  //   'bombing transitions and state checking',
  //   () => {}
  // )

});

describe('Bombing TreeItemMap{} with random ItemTypes', () => {

  test.prop(
    [
      randomTreeItemTypeArbs()
    ],
    {}
  )
  (
    'bombing TreeItemMap.get',
    (randomExistingTreeType) => {
      const mappedStateData = FEStateApi.treeItemMap.get(randomExistingTreeType);
      expect(mappedStateData).toBeDefined();
    }
  )

});

describe('Bombing initState() with various TreeItemSkeleton', () => {
  // test('bombing initState args', () => {
  //   //
  // });

  test.prop(
    [
      fc.record({
        title: fc.string({ minLength: 3}),
        type: randomTreeItemTypeArbs(),
      })
    ],
    {}
  )
  (
    'bombing initState args',
    (treeItemSkeleton) => {
      const initStateFor = feStateApi.initState(treeItemSkeleton);
      expect(initStateFor).toBeDefined();
    }
  )

});

describe('Bombing transition() with args', () => {

  test.prop(
    [
      basicTreeItemWithRandomStateAndData(STANDART_FOLDER),
      randomTreeItemCommand(STANDART_FOLDER, 'all')
    ],
    {}
  )
  (
    'bombing args random basicTreeItem and random treeItemCommands: STANDART_FOLDER',
    (basicTreeItem, randomTreeItemCommand) => {
      const changeObj = FEStateApi.treeItemMap.get(basicTreeItem.type).commands.get(randomTreeItemCommand)({});

      const transitionTest = feStateApi.transition(basicTreeItem, randomTreeItemCommand);
      let mergedItem = { ...basicTreeItem, ...transitionTest };

      expect(mergedItem).toEqual(expect.objectContaining(changeObj));
    }
  )

});

describe('In flow', () => {

  test('transition to XYZ -> new transition', () => {
    //
  });

});


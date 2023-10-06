// 1. MultiKeyValue
// 2. MergeMaps
// 3. MergeObjects
// 4. deleteItemByPath
// 5. findItemByPath
// 6. setItemByPath

// Arbs for FC needed:
//    ~Map,Object with depth level and containsNestedArray params
//    Tree width depth levels
//    Path generator with type param <Number> <Mixed>

// 1. args: ( Keys: Array<Mix>, value: Mix ) - ( 1. FC should generate array of mixed possible Obj keyables 2. FC should generate random types of value ) -> test
// 2. Same test as #1 MultiKeyValue
// 3. args: ( map1: Map<Mix> map2: Map<Mix> ) - ( 1. FC should generate 2 different Map<Mix> ) -> test
// 3.5 Same as #3 MergeMaps, !But ( 1. FC should generate object which will contain array very often and can be nested )
// 4. args: ( path: Array<Number>, obj: Object ) - ( 1. FC should generate <Tree> 2. FC should generate Array<Number | Mix> so we can test ERROR cases as well
// 5. same as #4 !But = ( 1. FC should generate mixed type of obj ( string, object, boolean )
// 6. same as #5 !But = ( 1. FC should generate Mixed value in same manner as obj in #5 )
const { test, fc } = require('@fast-check/jest');

const { MultiKeyValue, MultiKeyMapValue, mergeObjects, deleteItemByPath, findItemByPath, setItemByPath} = require("../../../packages/hefe-node/utils/FEObjUtils");
const {withItemPaths} = require("../../../packages/hefe-node/data/WithItemPaths");
const {grabIdsAndItemPathsFromTree, FakeSmallTree} = require("../__arbitraries__/funcs/Tree");
const {treeGenArb, treeWithMaxDepth, binaryTreeWithMaxDepth} = require("../__arbitraries__/Tree");
const {getRandomIntBetween} = require("../../../packages/hefe-node/utils/BasicMath");
const {deepClone} = require("@domql/utils");

describe('MultiKeyValue() getting bombed by random possible Keys and random possible Values', () => {
  test.prop(
    [
      fc.uniqueArray(fc.string({ minLength: 1 }), { maxLength: 55, minLength: 1 }),
      fc.anything()
    ],
    {
      verbose: 2,
      // seed is needed for replay
      // path is for directly hopping on failed case
      // endOnFailure is immediately stop on failure and do not attempt to shrink the case
    }
  )(
    'Just bombs args',
    (KeysArray, RandomValue) => {
      const multiKeyedValueObj = MultiKeyValue(KeysArray, RandomValue);
      const objKeys = Object.keys(multiKeyedValueObj);

      expect(objKeys).toEqual(expect.arrayContaining(KeysArray));
    }
  )
});

describe('MultiKeyMapValue() getting bombed by random possible Keys and random possible Values', () => {
  test.prop(
    [
      fc.uniqueArray(fc.string({ minLength: 1 }), { maxLength: 55, minLength: 1 }),
      fc.anything()
    ],
    {
      verbose: 2,
      // seed is needed for replay
      // path is for directly hopping on failed case
      // endOnFailure is immediately stop on failure and do not attempt to shrink the case
    }
  )(
    'Just bombs args',
    (KeysArray, RandomValue) => {
      const multiKeyedValueMap = MultiKeyMapValue(KeysArray, RandomValue);
      const objKeys = Array.from(multiKeyedValueMap.keys());

      expect(objKeys).toEqual(expect.arrayContaining(KeysArray));
    }
  )
});

describe('MergeObjects() getting bombed by random possible Map1, Map2, testing on surface, depth lvl: 1', () => {
  test.prop(
    [
      fc.object({ maxDepth: 0 }),
      fc.object({ maxDepth: 0 }),
    ],
    {
      verbose: 2,
      // seed is needed for replay
      // path is for directly hopping on failed case
      // endOnFailure is immediately stop on failure and do not attempt to shrink the case
    }
  )(
    'Just bombs args',
    (obj1, obj2) => {
      const mergedObj = mergeObjects(obj1, obj2);

      expect(mergedObj).toEqual({ ...obj1, ...obj2 });
    }
  )
});

describe('deleteItemByPath() getting bombed by random possible path: Array<Number>, obj: Tree', () => {
  test.prop(
    [
      fc.array(treeWithMaxDepth(1), {  minLength: 1 })
    ],
    {
      verbose: 2,
      // seed is needed for replay
      // path is for directly hopping on failed case
      // endOnFailure is immediately stop on failure and do not attempt to shrink the case
    }
  )(
    'Just bombs args',
    (tree) => {
      let treeWrappedWithIds = withItemPaths(tree);
      const idsMarkedForDelete = [];

      for (let i = 0; i < getRandomIntBetween(1, tree.length); i++) {
        const { itemPathStorage, idStorage } = grabIdsAndItemPathsFromTree(treeWrappedWithIds);

        if (itemPathStorage.length > 0) {
          const randomPath = itemPathStorage[getRandomIntBetween(0, itemPathStorage.length - 1)];

          idsMarkedForDelete.push(randomPath.id);
          deleteItemByPath(randomPath.itemPath, treeWrappedWithIds);
        }
      }

      const mutatedTreePathsAndIds = grabIdsAndItemPathsFromTree(treeWrappedWithIds);
      expect(mutatedTreePathsAndIds.idStorage).not.toEqual(expect.arrayContaining(idsMarkedForDelete));
    }
  )
});

describe('findItemByPath() getting bombed by random possible Tree, path: Array<Number>', () => {
  test.prop(
    [
      fc.array(treeWithMaxDepth(1), { minLength: 1 })
    ],
    {
      verbose: 2,
      // seed is needed for replay
      // path is for directly hopping on failed case
      // endOnFailure is immediately stop on failure and do not attempt to shrink the case
    }
  )(
    'Just bombs args',
    (tree) => {
      const treeWrappedWithIds = withItemPaths(tree);
      const { itemPathStorage, idStorage } = grabIdsAndItemPathsFromTree(treeWrappedWithIds);

      itemPathStorage.forEach((path, i) => {
        const findItem = findItemByPath(path.itemPath, treeWrappedWithIds);
        expect(findItem).toBeDefined();
      });
    }
  )
});


// How to test this ?
// 1. Make hashmap and compare later
// 2. Compare with findByItemPath
// 3.
describe('setItemByPath() getting bombed by random possible Tree, path: Array<Number>, value: Anything', () => {
  test.prop(
    [
      fc.array(treeWithMaxDepth(3), { minLength: 1 }),
    ],
    {
      verbose: 2,
      // seed is needed for replay
      // path is for directly hopping on failed case
      // endOnFailure is immediately stop on failure and do not attempt to shrink the case
    }
  )(
    'Just bombs args',
    (tree) => {
      const treeWrappedWithIds = withItemPaths(tree);
      const { itemPathStorage, idStorage } = grabIdsAndItemPathsFromTree(treeWrappedWithIds);

      itemPathStorage.forEach((path, i) => {
        const setItem = setItemByPath(path.itemPath, { title: 'hello' }, treeWrappedWithIds);
        const findItem = findItemByPath(path.itemPath, treeWrappedWithIds);
        expect(findItem).toEqual({ title: 'hello' });
      });
    }
  )
});

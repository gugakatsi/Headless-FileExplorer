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

const { MultiKeyValue } = require("../../../packages/hefe-node/utils/FEObjUtils");

describe('MultiKeyValue() getting bombed by random possible Keys and random possible Values', () => {
  test.prop(
    [
      fc.uniqueArray(fc.string({ minLength: 1 }), { maxLength: 55, minLength: 1 }),
      fc.oneof(fc.string(), fc.integer(), fc.object(), fc.boolean(), fc.array())
    ],
    {}
  )(
    'Just bombs args',
    (KeysArray, RandomValues) => {
      const multiKeyedValueObj = MultiKeyValue(KeysArray, RandomValues);
      const objKeys = Object.keys(multiKeyedValueObj);

      expect(objKeys).toEqual(KeysArray);
    }
  )
});

describe('MultiKeyMapValue() getting bombed by random possible Keys and random possible Values', () => {

});

describe('MergeObjects() getting bombed by random possible Map1, Map2', () => {

});

describe('deleteItemByPath() getting bombed by random possible path: Array<Number>, obj: Tree', () => {

});

describe('findItemByPath() getting bombed by random possible Tree, path: Array<Number>', () => {

});

describe('setItemByPath() getting bombed by random possible Tree, path: Array<Number>, value: Anything', () => {

});

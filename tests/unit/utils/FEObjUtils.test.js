// 1. MultiKeyValue() return correct objs
// 2. MultiKeyValue() throws error if keys not array

// 3. MultiKeyMapValue() return correct objs
// 4. MultiKeyMapValue() throws error if keys not array

// 5. mergeMaps() merges 2 maps correctly ( from up )
// 6. mergeMaps() throws error any of arg is not js Map[[]]

// 7. mergeObjects() simply merges 2 objects
// 8. mergeObjects() stress test with some stress examples from internet ?

// 9. deleteItemByPath() - deletes casual item correctly
// 9.1 deleteItemByPath() - deletes array item from array
// 9.2 deleteItemByPath() - stress test examples from internet ? or chatgpt

// 10. findItemByPath() - find item(s) correctly
// 10.1 findItemByPath() - stress tests from chatgpt ?

// 11. setItemByPath() - stress tests from chatgpt ?

// MultiKeyValue() behaves correctly at a glance
// return correctly merged object
// throws error if args:keys not array
//
// MultiKeyMapValue() behaves correctly at a glance
// return correctly merged object
// throws error if args:keys not array
//
// mergeMaps() behaves correctly at a glance
// return merged 2 maps correctly ( from up )
// throws error any of arg is not js Map[[]]
//
// mergeObjects() behaves correctly at a glance
// simply merges 2 objects
//
// deleteItemByPath() behaves correctly at a glance
// deletes item correctly
// deletes array item from array
//
// findItemByPath() behaves correctly at a glance
// find item(s) correctly
// returns if item not found empty object{} containing error
//
// setItemByPath() behaves correctly at a glance
// sets item correctly
// if item can't be set throws error
const { deepClone, deepMerge } = require("@domql/utils");
const { objectToMap } = require("../helpers/data/ObjectAndMapTestUtils.js");
const {
  MultiKeyValue,
  MultiKeyMapValue,
  mergeMaps,
  mergeObjects,
  deleteItemByPath,
  findItemByPath,
  setItemByPath
} = require("../../../packages/hefe-node/utils/FEObjUtils.js");

const depth1LevelObject = {
  a: 'abc',
  b: 'efg'
};
const depth1LevelObject2 = {
  c: 'hjq',
  d: 'lmn',
  numbers: ['1', '2', '3']
};

// suppose we deleted one from depth1Obj2 '1'
const deletedArrayItem_depth1LevelObject2 = {
  c: 'hjq',
  d: 'lmn',
  numbers: ['2', '3']
};

// delete 'c': 'hjq'
const deletedItem_depth1LevelObject2 = {
  d: 'lmn',
  numbers: ['1', '2', '3']
};

const mergedLevel1andLevel2Objs = {
  a: 'abc',
  b: 'efg',
  c: 'hjq',
  d: 'lmn',
  numbers: ['1', '2', '3']
};

const depth3LevelObject1 = {
  a: {
    b: {
      c: 'd'
    }
  },
  e: {
    f: {
      g: 'h'
    }
  }
};

const depth3LevelObject2 = {
  i: {
    j: {
      k: {
        l: 'm'
      }
    }
  }
};

const depth1LevelMap1 = objectToMap(depth1LevelObject)
const depth1LevelMap12 = objectToMap(depth1LevelObject2)
const mergedDepthLevel1Maps = objectToMap(mergedLevel1andLevel2Objs);

const depth2LevelMap1 = objectToMap(depth3LevelObject1);
const depth2LevelMap12 = objectToMap(depth3LevelObject2);

describe('MultiKeyValue() behaves correctly at a glance', () => {
  test('return correctly key-valued object', () => {
    const multiKeyValueObj = MultiKeyValue(['a', 'b', 'c', 'd'], depth1LevelObject);
    expect(multiKeyValueObj).toEqual({
      'a': depth1LevelObject,
      'b': depth1LevelObject,
      'c': depth1LevelObject,
      'd': depth1LevelObject
    });
  });

  test('throws error if args:keys not array', () => {
    const multiKeyValueObj = MultiKeyValue('abcd', depth1LevelObject);
    expect(multiKeyValueObj).toThrow();
  });
});

describe('MultiKeyMapValue() behaves correctly at a glance', () => {
  test('return correctly key-valued map', () => {
    const multiKeyValueMap = MultiKeyMapValue(['a', 'b', 'c', 'd'], depth1LevelObject);
    expect(multiKeyValueMap).toEqual(new Map([
      [
        'a',
        depth1LevelObject
      ],
      [
        'b',
        depth1LevelObject
      ],
      [
        'c',
        depth1LevelObject,
      ],
      [
        'd',
        depth1LevelObject
      ]
    ]));
  });

  test('throws error if args:keys not array', () => {
    const multiKeyValueMap = MultiKeyMapValue('rainspringtime', depth1LevelObject);
    expect(multiKeyValueMap).toThrow();
  });
});

describe('mergeMaps() behaves correctly at a glance', () => {
  test('return merged 2 maps correctly ( from up )', () => {
    const merged2Maps = mergeMaps(depth1LevelMap1, depth2LevelMap1);
    expect(merged2Maps).toEqual(new Map(mergedDepthLevel1Maps))
  });

  test('throws error any of arg is not js Map[[]]', () => {
    const merged2Maps = mergeMaps(depth2LevelMap1, depth1LevelObject);
    expect(merged2Maps).toThrow();
  });
});

describe('mergeObjects() behaves correctly at a glance', () => {
  test('simply merges 2 objects', () => {
    const mergedObjs = mergeObjects(depth1LevelObject, depth1LevelObject2);
    expect(mergedObjs).toEqual(mergedLevel1andLevel2Objs);
  });

  test('throws error if any args not {}object', () => {
    const mergedObjs = mergeObjects(depth1LevelMap1, depth1LevelObject2);
    expect(mergedObjs).toThrow();
  });
});

describe('deleteItemByPath() behaves correctly at a glance', () => {
  test('deletes item correctly', () => {
    const obj = deepClone(depth1LevelObject2);
    deleteItemByPath(['c'], obj);
    expect(obj).toEqual(deletedItem_depth1LevelObject2);
  });

  test('deletes array item from array', () => {
    const obj = deepClone(depth1LevelObject2);
    deleteItemByPath(['numbers', '0'], obj);
    expect(obj).toEqual(deletedArrayItem_depth1LevelObject2);
  });

  test('throws error if array is not Array<Nums|str>', () => {
    const obj = deepClone(depth1LevelObject2);
    deleteItemByPath([{}], obj);
    expect(obj).toThrow();
  });
});

describe('findItemByPath() behaves correctly at a glance', () => {
  test('find item(s) correctly', () => {
    // could be another same value ?
    const itemValToFind = '1';
    const itemFound = findItemByPath(['numbers', 0], depth1LevelObject2);
    expect(itemFound).toBe(itemValToFind);
  });

  test('returns if item not found empty object{} containing error', () => {
    const itemPath = ['numbers', 5];
    const itemFound = findItemByPath(itemPath, depth1LevelObject2);
    expect(itemFound).toBe({error: 'ITEM NOT FOUND at ' + itemPath.join(' - ')});
  });
});

describe('setItemByPath() behaves correctly at a glance', () => {
  test('sets item correctly', () => {
    const itemPath = ['rain/sunny/stormy/sunny/rain'];
    const tree = deepClone(depth1LevelObject2);

    setItemByPath(itemPath, '4', tree);

    expect(tree).toEqual({
      ...depth1LevelObject2,
      ['rain/sunny/stormy/sunny/rain']: '4',
    })
  });

  test('sets item correctly in array', () => {
    const itemPath = ['numbers'];
    const tree = deepClone(depth1LevelObject2);

    setItemByPath(itemPath, '4', tree);

    expect(tree).toEqual({
      ...depth1LevelObject2,
      numbers: ['4', '1', '2', '3']
    })
  });

  test("if item can't be set throws error", () => {
    const itemPath = ['numbers', 'roses'];
    const tree = deepClone(depth1LevelObject2);

    setItemByPath(itemPath, '4', tree);

    expect(tree).toThrow();
  });
});

import { deepClone, deepMerge } from "@domql/utils";

export const MultiKeyValue = (
  keys,
  value
) => {
  const obj = {};
  keys.forEach((key, i) => {
    obj[key] = value;
  });
  return obj;
};

export const MultiKeyMapValue = (keys, value) => {
  const map = new Map([]);
  keys.forEach((key, i) => {
    map.set(key, value);
  });
  return map;
}

export const mergeMaps = (map1, map2) => {
  const mergedMap = new Map(map1); // Create a copy of map1

  for (const [key, value] of map2) {
    mergedMap.set(key, value); // Add key-value pairs from map2 to the mergedMap
  }

  return mergedMap;
}

export const mergeObjects = (obj1, obj2) => {
  if (!obj2) return obj1;

  // TODO extract
  const output = {...obj1};
  for (const key in obj2) {
    if (obj2.hasOwnProperty(key)) {
      if (Array.isArray(obj2[key])) {
        if (Array.isArray(obj1[key])) {
          output[key] = [...obj1[key], ...obj2[key]];
        } else {
          output[key] = obj2[key];
        }
      } else if (typeof obj2[key] === 'object' && obj2[key] !== null) {
        if (typeof obj1[key] === 'object' && obj1[key] !== null) {
          output[key] = deepMerge(obj1[key], obj2[key]);
        } else {
          output[key] = obj2[key];
        }
      } else {
        output[key] = obj2[key];
      }
    }
  }

  return output;
}

export const deleteItemByPath = (path, obj) => {
  let lastIndex = path.length - 1;

  path.reduce((acc, key, idx) => {
    if (Number.isInteger(parseInt(key)) && parseInt(key) == key) {
      key = parseInt(key);
    }

    if (idx === lastIndex) {
      if (Array.isArray(acc) && typeof key === 'number') {
        acc.splice(key, 1);  // Remove the element at the specified index
      } else {
        delete acc[key];  // Delete the property from the object
      }
    }

    return acc[key];
  }, obj);
}

export const findItemByPath = (path, obj) => {
  let currentObj = deepClone(obj);

  for (const key of path) {
    // Check if the currentObj is an object or array and key exists in currentObj
    if ((typeof currentObj === 'object' || Array.isArray(currentObj)) && key in currentObj) {
      currentObj = currentObj[key];
    } else {
      return undefined;
    }
  }

  return currentObj;
}

export const setItemByPath = (path, value, obj) => {
  let lastIndex = path.length - 1;

  path.reduce((acc, key, idx) => {
    // If current key points to an array element
    if (Number.isInteger(parseInt(key)) && parseInt(key) == key) {
      key = parseInt(key);
    }

    // If it's the last key in the path
    if (idx === lastIndex) {
      if (Array.isArray(acc[key])) {
        acc[key].unshift(value);
      } else {
        acc[key] = value;
      }
    } else {
      if (acc[key] === undefined) {
        // Check next key to determine whether to create an array or an object
        let nextKey = path[idx + 1];
        if (Number.isInteger(parseInt(nextKey)) && parseInt(nextKey) == nextKey) {
          acc[key] = [];
        } else {
          acc[key] = {};
        }
      }
    }

    return acc[key];
  }, obj);
}

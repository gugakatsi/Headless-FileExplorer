const objectToMap = obj => {
  if (typeof obj !== 'object' || obj === null) {
    return obj;
  }

  if (Array.isArray(obj)) {
    return obj.map(objectToMap);
  }

  const map = new Map();
  for (const [key, value] of Object.entries(obj)) {
    map.set(key, objectToMap(value));
  }

  return map;
}

module.exports = {
  objectToMap
}

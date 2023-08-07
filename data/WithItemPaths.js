import { STANDART_FOLDER } from "../data"

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
}

export const withItemPaths = (treeData, path = []) => {
  return treeData.map((item, i) => {
    const newPath = [ ...path, `${i}` ];

    const newItem = {
      ...item,
      id: generateId(),
      itemPath: newPath,
    };

    if (item.type === STANDART_FOLDER) {
      newItem.children = withItemPaths(item.children, [...newPath, 'children']);
    }

    return newItem;
  });
};

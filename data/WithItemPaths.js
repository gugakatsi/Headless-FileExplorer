import {STANDART_FOLDER} from "../data"

export const withItemPaths = (treeData, path = []) => {
  return treeData.map((item, i) => {
    const newPath = [...path, `${i}`];

    const newItem = {
      ...item,
      itemPath: newPath,
    };

    if (item.type === STANDART_FOLDER) {
      newItem.children = withItemPaths(item.children, [...newPath, 'children']);
    }

    return newItem;
  });
};

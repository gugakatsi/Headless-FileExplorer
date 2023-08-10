import { STANDART_FOLDER } from "../data"

const defaultWithItemsPathsOpts = {
  generateIds: true,
  generatePaths: true,
};

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
}

export const withItemPaths = (treeData, path = [], opts = {}) => {
  const options = { ...defaultWithItemsPathsOpts, ...opts };
  const {
    generateIds,
    generatePath,
  } = options;

  return treeData.map((item, i) => {
    const newPath = [ ...path, `${i}` ];

    const newItem = {
      ...item,
      id: (!generateIds && item.id) ? item.id :  generateId(),
      itemPath: (!generatePath && item.itemPath) ? item.itemPath : newPath,
    };

    if (item.type === STANDART_FOLDER) {
      newItem.children = withItemPaths(item.children, [...newPath, 'children'], opts);
    }

    return newItem;
  });
};

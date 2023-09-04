// @flow

import { STANDART_FOLDER } from "./index"
import type {tree, treeItemId, treeItemPath} from "../types/FETree";
import type {itemPathGeneratorOptions} from "../types/FEOptions";
import {FileItemTypes, ItemTypes} from "../types";

const defaultWithItemsPathsOpts = {
  generateIds: true,
  generatePaths: true,
};

  export const generateId = (): treeItemId => {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 5);
}

export const withItemPaths = (treeData: tree, path: treeItemPath = [], opts: itemPathGeneratorOptions = {}): tree => {
  const options = { ...defaultWithItemsPathsOpts, ...opts };
  const {
    generateIds,
    generatePaths,
  } = options;

  return treeData.map((item, i) => {
    const newPath = [ ...path, `${i}` ];

    const newItem = {
      ...item,
      id: (!generateIds && item.id) ? item.id :  generateId(),
      itemPath: (!generatePaths && item.itemPath) ? item.itemPath : newPath,
    };

    if (item.type === ItemTypes.STANDART_FOLDER && item.children) {
      newItem.children = withItemPaths(item.children, [...newPath, 'children'], options);
    }

    return newItem;
  });
};

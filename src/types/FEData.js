// @flow

// type feBasicData - type, title
// TODO EXPORT TO ANOTHER feItemType - ENUM folder, file, input...

import type {basicTreeItem, treeItemType} from "./FETree";

export type treeItemBasicData = {
  type: treeItemType,
  title: string,
  children?: Array<basicTreeItem>
}

export type treeItemTypeDataMap = {
  [key: string]: treeItemBasicData,
}


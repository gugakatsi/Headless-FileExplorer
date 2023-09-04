// @flow

// type feBasicData - type, title

import type {tree, basicTreeItem, treeItemType, treeItemState} from "./FETree";

export type treeItemBasicData = {
  type: treeItemType,
  title: string,
  children?: tree
}

export type treeItemBasicFilledData = {
  type: treeItemType,
  title: string,
  cstate: treeItemState,
  fstate: treeItemState,
  children?: tree
}

export type treeItemTypeDataMap = Map<treeItemType, treeItemBasicData>


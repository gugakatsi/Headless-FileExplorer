// @flow

import type { tree, activeTree, activeIndexTree } from './FETree'

// type - event { name, subname, tree, activeFileTree }
// TODO optional type - basicEventData { item? }
// TODO EVENT enums - CREATED ETC ?

export type eventLog = string;

export type eventLogs = Array<eventLog>;

export type eventData = Object;

export type event = {
  eventName: string,
  subEventName: string,
  tree: tree,
  activeFileTree: activeTree,
}


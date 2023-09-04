// @flow

import type { tree, activeTree } from './FETree';
import type {event, eventData, TreeEvent} from "./FEEvents";
import {InputValidationEvents} from "./FEFiles";

// type - options ( in constructor )
// type - exploreProps ( in spreadProps )
// type - exploreProp

export type propsToMerge = Array<string>;

export type inputValidators = Map<InputValidationEvents, { default: (event: event, eventData: eventData) => void }>

export type defaultProps = {
  inputValidators: inputValidators,
  eventHandler: eventHandler,
  clipboardProvider?: Object;
}

export type props = {
  [key: string]: eventHandler | clipboardProvider | Object,
}

export type clipboardProvider = Object;

export type eHandlerCallback = (event: event, eventData: eventData) => void;

export type eHandler = {
  default: eHandlerCallback,
}

export type eventHandler = Map<TreeEvent, eHandler>

export type initOptions = {
  initialData: {
    tree: tree,
    activeTree?: activeTree,
  },
  props?: props,
};



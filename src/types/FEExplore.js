// @flow

import type { tree, activeTree } from './FETree';

// type - options ( in constructor )
// type - exploreProps ( in spreadProps )
// type - exploreProp

// TODO eventHandler
export type eHandler = {
  default: Function,
}

export type eventHandler = {
  [key: string]: eHandler,
}

export type initOptions = {
  initialData?: {
    tree?: tree,
    activeTree?: activeTree,
  },
  props: {
    eventHandler?: eventHandler,
    clipboardProvider?: Object,
  },
};



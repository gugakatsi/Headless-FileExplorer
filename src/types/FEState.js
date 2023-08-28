// @flow

// type - ENUM of file cstate/fstate
// type - ENUM of folder cstate/fstate
// type - ENUM of input cstate/fstate
// type - COMMAND enum  ?

import type { treeItemState } from "./FETree";

export type itemStateMachine = {
  commands: {
    [key: string]: Function,
  },
  initialState: {
    fstate: treeItemState,
    cstate: treeItemState,
  },
  fstate: {
    [key: string]: treeItemState,
  },
  cstate: {
    [key: string]: treeItemState,
  },
}

export type itemInitialStates = {
  cstate: treeItemState,
  fstate: treeItemState,
}

export type treeItemStateMap = {
  [key: string]: itemStateMachine,
}


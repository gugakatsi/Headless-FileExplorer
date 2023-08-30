// @flow

import type { FEStateApiInterface } from "./FEStateApiInterface";
import type {FEDataApiInterface} from "./FEDataApiInterface";
import type {FEEventsApiInterface} from "./FEEventsApiInterface";
import type {FEFilesApiInterface} from "./FEFilesApiInterface";
import type {FETreeApiInterface} from "./FETreeApiInterface";

import type {eventHandler, inputValidators, props} from '../types/FEExplore'

export interface RootApiInterface {
  injectedProps: {
    inputValidators?: inputValidators,
    eventHandler?: eventHandler;
    clipboardProvider?: Object;
  };

  dataApi: FEDataApiInterface;
  eventsApi: FEEventsApiInterface;
  fileApi: FEFilesApiInterface;
  stateApi: FEStateApiInterface;
  treeApi: FETreeApiInterface;

  spreadProps(props: props): void;

}


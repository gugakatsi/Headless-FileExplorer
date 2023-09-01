// @flow

import type {treeItemType} from "../types/FETree";
import type {RootApiInterface} from "./RootApiInterface";

export interface FEDataApiInterface {
  rootApi: RootApiInterface;

  getDataForItem(type: treeItemType, prefilledData: Object): Object;

}

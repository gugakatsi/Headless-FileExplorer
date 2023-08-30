// @flow

import type {treeItemType} from "../types/FETree";

export interface FEDataApiInterface {

  getDataForItem(type: treeItemType, prefilledData: Object): Object;

}

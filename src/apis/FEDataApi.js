// @flow

// Get initial datas for treeItem(s)
import {
  CFO_NEW_FILE,
  CFO_NEW_FOLDER
} from "../data";
import {
  STANDART_FILE,
  STANDART_FOLDER
} from "../data";

import { mergeObjects } from "../utils/FEObjUtils";

import type {treeItemBasicData, treeItemTypeDataMap} from "../types/FEData";
import type {treeItemType} from "../types/FETree";
import type {RootApiInterface} from "../interfaces/RootApiInterface";

export default class FEDataApi {
  rootApi: RootApiInterface;

  static INPUT_SLOT_DATA: treeItemBasicData = {
    type: 'INPUT_SLOT',
    title: '...',
  };
  static NEW_FILE_DATA: treeItemBasicData = {
    type: CFO_NEW_FILE,
    title: 'Create new file',
  };
  static NEW_FOLDER_DATA: treeItemBasicData = {
    type: CFO_NEW_FOLDER,
    title: 'Create new folder',
  };
  static STANDART_FOLDER_DATA: treeItemBasicData = {
    type: STANDART_FOLDER,
    title: 'Sample folder title',
    children: []
  };
  static STANDART_FILE_DATA: treeItemBasicData = {
    type: STANDART_FILE,
    title: 'Sample file title',
  };

  static typeMap: treeItemTypeDataMap = {
    ['INPUT_SLOT']: FEDataApi.INPUT_SLOT_DATA,
    [CFO_NEW_FILE]: FEDataApi.NEW_FILE_DATA,
    [CFO_NEW_FOLDER]: FEDataApi.NEW_FOLDER_DATA,
    [STANDART_FOLDER]: FEDataApi.STANDART_FOLDER_DATA,
    [STANDART_FILE]: FEDataApi.STANDART_FILE_DATA,
  };

  constructor(rootApi: RootApiInterface) {
    this.rootApi = rootApi;
  }

  // TODO merging maybe not good idea ? -> treeItemBasicData
  static getDataForItem(type: treeItemType, prefilledData: Object): Object {
    if (!FEDataApi.typeMap[type]) {
      throw Error('Error no such type tree item data - ' + type)
    }
    return mergeObjects(FEDataApi.typeMap[type], prefilledData);
  }

}

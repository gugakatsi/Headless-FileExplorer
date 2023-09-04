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

import type {treeItemBasicData, treeItemBasicFilledData, treeItemTypeDataMap} from "../types/FEData";
import type {basicTreeItem, treeItemType} from "../types/FETree";
import type {RootApiInterface} from "../interfaces/RootApiInterface";
import {ItemTypes} from "../types";

export default class FEDataApi {
  rootApi: RootApiInterface;

  static INPUT_SLOT_DATA: treeItemBasicData = {
    type: ItemTypes.INPUT_SLOT,
    title: '...',
  };
  static NEW_FILE_DATA: treeItemBasicData = {
    type: ItemTypes.CFO_NEW_FILE,
    title: 'Create new file',
  };
  static NEW_FOLDER_DATA: treeItemBasicData = {
    type: ItemTypes.CFO_NEW_FOLDER,
    title: 'Create new folder',
  };
  static STANDART_FOLDER_DATA: treeItemBasicData = {
    type: ItemTypes.STANDART_FOLDER,
    title: 'Sample folder title',
    children: []
  };
  static STANDART_FILE_DATA: treeItemBasicData = {
    type: ItemTypes.STANDART_FILE,
    title: 'Sample file title',
  };

  static typeMap: treeItemTypeDataMap = new Map<treeItemType, treeItemBasicData>([
    [
      ItemTypes.INPUT_SLOT,
      FEDataApi.INPUT_SLOT_DATA,
    ],
    [
      ItemTypes.CFO_NEW_FILE,
      FEDataApi.NEW_FILE_DATA,
    ],
    [
      ItemTypes.CFO_NEW_FOLDER,
      FEDataApi.NEW_FOLDER_DATA
    ],
    [
      ItemTypes.STANDART_FOLDER,
      FEDataApi.STANDART_FOLDER_DATA,
    ],
    [
      ItemTypes.STANDART_FILE,
      FEDataApi.STANDART_FILE_DATA
    ]
  ]);

  constructor(rootApi: RootApiInterface) {
    this.rootApi = rootApi;
  }

  // TODO merging maybe not good idea ?
  static getDataForItem(type: treeItemType, prefilledData: Object): treeItemBasicFilledData {
    if (!FEDataApi.typeMap.get(type)) {
      throw Error('Error no such type tree item data' + prefilledData);
    }
    return mergeObjects(FEDataApi.typeMap.get(type), prefilledData);
  }

}

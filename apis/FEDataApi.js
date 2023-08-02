// Get initial datas for treeItem(s)
import {
  CFO_NEW_FILE,
  CFO_NEW_FOLDER
} from "../data";
import {
  STANDART_FILE,
  STANDART_FOLDER
} from "../data/TreeItemOptions";

import { mergeObjects } from "../utils/FEObjUtils";

export default class FEDataApi {
  static INPUT_SLOT_DATA = {
    type: 'INPUT_SLOT',
    title: '...',
  };
  static NEW_FILE_DATA = {
    type: CFO_NEW_FILE,
    title: 'Create new file',
  };
  static NEW_FOLDER_DATA = {
    type: CFO_NEW_FOLDER,
    title: 'Create new folder',
  };
  static STANDART_FOLDER_DATA = {
    type: STANDART_FOLDER,
    title: 'Sample folder title',
    children: []
  };
  static STANDART_FILE_DATA = {
    type: STANDART_FILE,
    title: 'Sample file title',
  };

  static typeMap = {
    ['INPUT_SLOT']: FEDataApi.INPUT_SLOT_DATA,
    [CFO_NEW_FILE]: FEDataApi.NEW_FILE_DATA,
    [CFO_NEW_FOLDER]: FEDataApi.NEW_FOLDER_DATA,
    [STANDART_FOLDER]: FEDataApi.STANDART_FOLDER_DATA,
    [STANDART_FILE]: FEDataApi.STANDART_FILE_DATA,
  };

  constructor(rootApi) {
    this.rootApi = rootApi;
  }

  static getDataForItem(type, prefilledData) {
    if (!FEDataApi.typeMap[type]) {
      console.log('Error no such type tree item data - ', type);
      return { error: 'error message' };
    }
    return mergeObjects(FEDataApi.typeMap[type], prefilledData);
  }

}

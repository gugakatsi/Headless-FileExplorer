// @flow
import { TREEI_MODE_READ_ONLY, TREEI_MODE_READ_WRITE } from "./TreeItemOptions";

export const CFO_NEW_FILE = 'CREATE_NEW_FILE';
export const CFO_NEW_FOLDER = 'CREATE_NEW_FOLDER';

export const CreateFileOptions: Object = {
  'modes': {
    [TREEI_MODE_READ_ONLY]: [],
    [TREEI_MODE_READ_WRITE]: [
      {
        title: 'New File',
      },
      {
        title: 'New Folder',
      }
    ],
  },
  'array': [
    {
      title: 'New File',
    },
    {
      title: 'New Folder',
    }
  ],
  'kv': {
    'New File': CFO_NEW_FILE,
    'New Folder': CFO_NEW_FOLDER,
  },
}

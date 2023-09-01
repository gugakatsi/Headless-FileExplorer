// @flow

import { TREEI_MODE_READ_ONLY, TREEI_MODE_READ_WRITE } from "./TreeItemOptions";

export const EFO_RENAME = 'RENAME_FILE';
export const EFO_DELETE = 'DELETE_FILE';
export const EFO_COPY = 'COPY_FILE';
export const EFO_PASTE = 'PASTE_IN_FILE';

export const EditFileOptions: Object = {
  'modes': {
    [TREEI_MODE_READ_WRITE]: [
      {
        title: 'Rename'
      },
      {
        title: 'Delete',
      },
      {
        title: 'Copy'
      },
      {
        title: 'Paste',
      }
    ],
    [TREEI_MODE_READ_ONLY]: [
      {
        title: 'Copy'
      },
    ]
  },
  'array': [
    {
      title: 'Rename'
    },
    {
      title: 'Delete',
    },
    {
      title: 'Copy'
    },
    {
      title: 'Paste',
    }
  ],
  'kv': {
    'Rename': EFO_RENAME,
    'Delete': EFO_DELETE,
    'Copy': EFO_COPY,
    'Paste': EFO_PASTE,
  },
}

export const EditFolderOptions: Object = {
  'modes': {
    [TREEI_MODE_READ_WRITE]: [
      {
        title: 'Rename'
      },
      {
        title: 'Delete',
      },
    ],
    [TREEI_MODE_READ_ONLY]: []
  },
  'array': [
    {
      title: 'Rename'
    },
    {
      title: 'Delete',
    },
  ],
  'kv': {
    'Rename': EFO_RENAME,
    'Delete': EFO_DELETE,
  },
}

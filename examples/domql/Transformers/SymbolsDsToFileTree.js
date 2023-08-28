import {
  STANDART_FILE,
  STANDART_FOLDER, TREEI_MODE_READ_ONLY, TREEI_MODE_READ_WRITE
} from "../../../src/data/TreeItemOptions";
import {
  FILE_C_STATE_IDLE,
  FILE_STATE_IDLE,
  FOLDER_C_STATE_IDLE,
  FOLDER_STATE_IDLE,
  INPUT_C_STATE_HIDDEN, INPUT_C_STATE_LOCKED,
  INPUT_STATE_HIDDEN,
  INPUT_STATE_IDLE, INPUT_STATE_LOCKED
} from "../../../src/data/TreeStateOptions";
import { deepClone, deepStringify, objectToString } from "@domql/utils";

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

export const symbolsDsToFileTree = (rootState) => {
  // COMPONENTS - has items -> with code -> domql string prop
  // PROJECT_COMPONENTS - PortfolioItem, EssayItem as objects
  // PROJECT_DESIGN_SYSTEM - CASES, COLOR, DEVICES, SPACING ... !not stringified
  // PROJECT_PAGES - /essays /portfolio /squad ....
  // PROJECT_SNIPPETS - router object for example ( callable not direct obj )
  // PROJECT_STATE - CMS State data raw json not stringified
  const ds = [
    'PROJECT_COMPONENTS',
    'PROJECT_DESIGN_SYSTEM',
    'PROJECT_PAGES',
    'PROJECT_SNIPPETS',
    'PROJECT_STATE'
  ];

  const {
    PROJECT_STATE,
    PROJECT_COMPONENTS,
    PROJECT_DESIGN_SYSTEM,
    PROJECT_SNIPPETS,
    PROJECT_PAGES
  } = rootState.__root

  // payloads ?

  return [
    {
      fileEditMode: TREEI_MODE_READ_WRITE,
      id: generateId(),
      cstate: FOLDER_C_STATE_IDLE,
      fstate: FOLDER_STATE_IDLE,
      type: STANDART_FOLDER,
      title: 'Design system',
      children: toTreeChildren(rootState['PROJECT_DESIGN_SYSTEM']),
    },
    {
      fileEditMode: TREEI_MODE_READ_WRITE,
      id: generateId(),
      cstate: FOLDER_C_STATE_IDLE,
      fstate: FOLDER_STATE_IDLE,
      type: STANDART_FOLDER,
      title: 'COMPONENTS',
      children: toTreeChildren(rootState['PROJECT_COMPONENTS']),
    },
    {
      fileEditMode: TREEI_MODE_READ_WRITE,
      id: generateId(),
      cstate: FOLDER_C_STATE_IDLE,
      fstate: FOLDER_STATE_IDLE,
      type: STANDART_FOLDER,
      title: 'PAGES',
      children: toTreeChildren(rootState['PROJECT_PAGES']),
    },
    {
      fileEditMode: TREEI_MODE_READ_WRITE,
      id: generateId(),
      cstate: FOLDER_C_STATE_IDLE,
      fstate: FOLDER_STATE_IDLE,
      type: STANDART_FOLDER,
      title: 'SNIPPETS',
      children: toTreeChildren(rootState['PROJECT_SNIPPETS']),
    },
    {
      fileEditMode: TREEI_MODE_READ_ONLY,
      id: generateId(),
      cstate: FOLDER_C_STATE_IDLE,
      fstate: FOLDER_STATE_IDLE,
      type: STANDART_FOLDER,
      title: 'STATE',
      children: toTreeChildren(rootState['PROJECT_STATE']),
    }
  ];
};

const toTreeChildren = (parent) => {
  let children = [];

  // FIXME move 0 input slot into api or smthing
  // children.push({
  //   id: generateId(),
  //   cstate: INPUT_C_STATE_HIDDEN,
  //   fstate: INPUT_STATE_HIDDEN,
  //   type: 'INPUT_SLOT',
  //   title: '',
  // });

  Object.keys(parent).map((k, i) => {
    let payload = {};
    if (parent[k]) {
      payload = typeof parent[k] === 'string' ? parent[k] : objectToString(parent[k]);
    }

    children.push({
      fileEditMode: k.startsWith('S') ? TREEI_MODE_READ_ONLY : TREEI_MODE_READ_WRITE, // FIXME testing
      id: generateId(),
      cstate: FILE_C_STATE_IDLE,
      fstate: FILE_STATE_IDLE,
      title: k,
      type: STANDART_FILE,
      payload,
    })
  });

  // push create input slot items
  // for (let i = 0; i < 50; i++) {
  //   children.push({
  //     id: generateId(),
  //     cstate: INPUT_C_STATE_LOCKED,
  //     fstate: INPUT_STATE_LOCKED,
  //     type: 'INPUT_SLOT',
  //     title: '',
  //   })
  // }

  return children;
}

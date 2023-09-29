const {
  data,
} = require("../../../../lib");

const {
  STANDART_FILE,
  STANDART_FOLDER,
  INPUT_SLOT,
} = data.TreeItemOptions

const {
  CFO_NEW_FILE,
  CFO_NEW_FOLDER,
} = data.CreateFileOptions

const {
  FILE_C_STATE_OPTIONS,
  FILE_F_STATE_OPTIONS,
  FOLDER_C_STATE_OPTIONS,
  FOLDER_F_STATE_OPTIONS,
  INPUT_C_STATE_OPTIONS,
  INPUT_F_STATE_OPTIONS,
  FILE_STATE_IDLE,
  FILE_C_STATE_IDLE,
  FOLDER_STATE_IDLE,
  FOLDER_C_STATE_IDLE
} = data.TreeStateOptions;

const {
  withItemPaths
} = data.WithItemPaths;

// Tree id, itemPath helper func
// How ?
// recursively iterate tree N - times
// and grab all id's and itemPaths as we can
const FakeSmallTree = [
  {
    title: 'SCRIPTS',
    type: STANDART_FOLDER,
    cstate: FOLDER_C_STATE_IDLE,
    fstate: FOLDER_STATE_IDLE,
    children: [
      {
        type: STANDART_FILE,
        title: 'index.js',
        fstate: FILE_STATE_IDLE,
        cstate: FILE_C_STATE_IDLE,
        payload: 'wind',
      },
      {
        type: STANDART_FILE,
        title: 'sample.js',
        fstate: FILE_STATE_IDLE,
        cstate: FILE_C_STATE_IDLE,
        payload: '',
      },
      {
        type: STANDART_FILE,
        title: 'index.html',
        fstate: FILE_STATE_IDLE,
        cstate: FILE_C_STATE_IDLE,
        payload: '',
      }
    ],
  },
  {
    type: STANDART_FOLDER,
    title: 'CODES?',
    cstate: FOLDER_C_STATE_IDLE,
    fstate: FOLDER_STATE_IDLE,
    children: [
      {
        type: STANDART_FILE,
        title: 'hello.js',
        fstate: FILE_STATE_IDLE,
        cstate: FILE_C_STATE_IDLE,
        payload: 'https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg',
        payloadType: 'image',
      },
      {
        type: STANDART_FILE,
        title: 'index.html',
        fstate: FILE_STATE_IDLE,
        cstate: FILE_C_STATE_IDLE,
        payload: '',
      }
    ],
  }
];


exports.grabIdsAndItemPathsFromTree = (
  tree,
  iterationNum = 0,
  idStorage = [],
  itemPathStorage = [],
  MAX_ITERATION = 100
) => {
  if (iterationNum >= MAX_ITERATION) {
    return {
      idStorage,
      itemPathStorage,
    }
  }

  for (const item in tree) {
    const node = tree[item];
    console.log('node', node);
    idStorage.push(node.id);
    itemPathStorage.push(node.itemPath);

    if (node.type === STANDART_FOLDER && node.children) {
      if (node.children.length > 0) {
        const storages = exports.grabIdsAndItemPathsFromTree(node.children, iterationNum, idStorage, itemPathStorage);
        idStorage = [ ...idStorage, ...storages.idStorage ];
        itemPathStorage = [...itemPathStorage, ...storages.itemPathStorage ];
      }
    }
  }

  iterationNum++;

  return {
    idStorage,
    itemPathStorage
  }
}

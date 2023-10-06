// Tree id, itemPath helper func
// How ?
// recursively iterate tree N - times
// and grab all id's and itemPaths as we can
const {
  STANDART_FOLDER,
  STANDART_FILE,
  INPUT_SLOT,
} = require("../../../../packages/hefe-node/data/TreeItemOptions");

const {
  FOLDER_C_STATE_IDLE,
  FOLDER_STATE_IDLE,
  FILE_STATE_IDLE,
  FILE_C_STATE_IDLE,
} = require("../../../../packages/hefe-node/data/TreeStateOptions");
const {deleteItemByPath} = require("../../../../packages/hefe-node/utils/FEObjUtils");

exports.FakeSmallTree = [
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

    idStorage.push(node.id);
    itemPathStorage.push({
      id: node.id,
      itemPath: node.itemPath,
    });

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

// const treeToDel = [
//   {
//     type: 'INPUT_SLOT',
//     title: '',
//     id: 'lnde8j5jbj0',
//     itemPath: [ '0' ]
//   }
// ];
//
// deleteItemByPath([ 0 ])
//
// console.log(
//   'TREE',
//   treeToDel
// )

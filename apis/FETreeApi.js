import {STANDART_FILE, STANDART_FOLDER} from "../data/TreeItemOptions";
import {FILE_C_STATE_ACTIVE, FOLDER_C_STATE_EXPANDED, INPUT_C_STATE_LOCKED} from "../data/TreeStateOptions";

import {deleteItemByPath, findItemByPath, setItemByPath} from "../utils/FEObjUtils";

import {deepClone} from "@domql/utils";
import {TE_TREE_ITEM_DELETE, TE_TREE_UPDATED} from "../data/TreeEvents";
import {generateId, withItemPaths} from "../data/WithItemPaths";

export default class FETreeApi {
  fileTree = []
  fileTreeIdMap = {} // Get's updated on: setFileTree, itemCreate, itemDelete

  // activeFolders: [ {}, {}, {} ], activeFiles: [ {}, {}, {} ]
  // Update on each tree change - Linear function which filters/remarks active items
  // - Optimized function XYZ
  activeFileTree = {
    activeFolders: [],
    activeFiles: [],
  };
  activeFileIndexTree = {
    activeFolders: {},
    activeFiles: {}
  };

  constructor(rootApi) {
    this.rootApi = rootApi;
  }

  setFileTree(tree) {
    this.fileTree = withItemPaths(tree, [], { generateIds: false });
    this.updateFileTreeIdMap();

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TE_TREE_UPDATED,
      },
      {
        tree,
        activeFileTree: this.activeFileTree,
      }
    )
  }

  updateFileTreeIdMap(tree = this.fileTree) {
    tree.forEach((item, i) => {
      this.fileTreeIdMap[item.id] = item;
      if (item.children) {
        this.updateFileTreeIdMap(item.children);
      }
    })
  }

  insertFileTreeIdMap(item) {
    this.fileTreeIdMap[item.id] = item;
  }

  removeFileTreeIdMap(item) {
    delete this.fileTreeIdMap[item.id];
  }

  updateActiveFileTree() {
    this.activeFileTree = this.collectActiveItems(this.fileTree);

    console.log('caftree', this.activeFileTree,'index tree', this.activeFileIndexTree);

    this.activeFileTree.activeFiles = this.activeFileTree.activeFiles.sort((a, b) => {
      if (
        !this.activeFileIndexTree['activeFiles'][a.id] ||
        !this.activeFileIndexTree['activeFiles'][b.id]
      ) {
        console.log('A', a, 'B', b, 'aitree', this.rootApi.treeApi.activeFileTree);
      }

      if (
        this.activeFileIndexTree['activeFiles'][a.id].globalActiveIndex >
        this.activeFileIndexTree['activeFiles'][b.id].globalActiveIndex
      ) {
        return 1;
      }

      if (
        this.activeFileIndexTree['activeFiles'][a.id].globalActiveIndex <
        this.activeFileIndexTree['activeFiles'][b.id].globalActiveIndex
      ) {
        return -1;
      }

      return 0;
    });
  }

  collectActiveItems(tree) {
    let activeFolders = [];
    let activeFiles = [];

    tree.forEach((treeItem, i) => {
      if (treeItem.type === STANDART_FOLDER) {

        if (treeItem.cstate === FOLDER_C_STATE_EXPANDED) {
          activeFolders.push({
            ...treeItem,
            children: [],
          });
        }

        if (treeItem.children.length > 0) {
          const collectedActiveItems = this.collectActiveItems(treeItem.children);
          activeFolders = [...activeFolders, ...collectedActiveItems.activeFolders];
          activeFiles = [...activeFiles, ...collectedActiveItems.activeFiles];
        }

      } else if (treeItem.type === STANDART_FILE && treeItem.cstate === FILE_C_STATE_ACTIVE) {
        activeFiles.push({
          ...treeItem,
          fileTab: {
            code: treeItem.payload,
            language: 'javascript',
            fileTabKey: 'unique-key'
          },
        });
      }
    });

    return {
      activeFolders,
      activeFiles
    }
  }

  updateActiveFileIndexTreeItem(item, type, wentActive) {
    if (wentActive) {
      this.activeFileIndexTree[type][item.id] = {
        globalActiveIndex: Object.keys(this.activeFileIndexTree[type]).length + 1,
      };
      return;
    }

    delete this.activeFileIndexTree[type][item.id];
    // reindex after delete!
    Object.keys(this.activeFileIndexTree[type]).forEach((k, i) => {
      this.activeFileIndexTree[type][k] = {
        ...this.activeFileTree[type][k],
        globalActiveIndex: this.activeFileIndexTree[type][k].globalActiveIndex - 1,
      }
    });
  }

  // FIXME: probably deepclone pretty slow +
  findItem(id) {
    console.log('id map', this.fileTreeIdMap);
    return this.fileTreeIdMap[id];
  }

  findItemByPath(path) {
    return findItemByPath(path, this.fileTree);
  }

  // For optimized way ??
  // getFirstLockedItemInTree(folderItemInPath) {

  setItem(id, value) {
    const itemToUpdate = this.fileTreeIdMap[id];

    // FIXME handle key deletion ?
    Object.keys(value).forEach((vKey, i) => {
      itemToUpdate[vKey] = value[vKey];
    });

    this.updateActiveFileTree();

    // this.rootApi.eventsApi.triggerEvent(
    //   {
    //     eventName: TE_TREE_UPDATED,
    //   },
    //   {
    //     itemPath: itemPath,
    //     item: value,
    //   }
    // )
  }

  createItem(itemPath, value) {
    setItemByPath(itemPath, value, this.fileTree);
  }

  deleteItem(id) {
    // Will this work ?
    const item = this.findItem(id);
    if (!item) {
      this.removeFileTreeIdMap(id);
      return;
    }

    // delete from tree
    deleteItemByPath(item.itemPath, this.fileTree);
    // remove from id map
    this.removeFileTreeIdMap(id);

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TE_TREE_ITEM_DELETE,
      },
      {
        itemPath: item.itemPath,
      }
    )
  }

  sortItem(id) {
    // 1. Find item
    // 2. If item is folder -> sort it -> set it
    // 3. If item is file -> find parent item -> sort and set it
    const sortingFunc = (a, b) => {
      if (a.title < b.title) { return -1; }
      if (a.title > b.title) { return 1; }
      return 0;
    };

    const item = this.findItem(id);
    if (!item) return;

    if (item.type === STANDART_FOLDER) {
      const itemToSort = deepClone(item);
      itemToSort.children = itemToSort.children.sort(sortingFunc);
      this.setItem(id, itemToSort);
      return;
    }

    const parentFolderPath = deepClone(item.itemPath);
    parentFolderPath.pop();
    parentFolderPath.pop();

    const parentItem = findItemByPath(parentFolderPath, this.fileTree);

    if (parentItem && parentItem.children) {
      const itemToSort = deepClone(parentItem);
      itemToSort.children = deepClone(itemToSort.children).sort(sortingFunc);
      this.setItem(parentItem.id, itemToSort);
    }
  }
}

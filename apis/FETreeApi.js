import {
  STANDART_FILE,
  STANDART_FOLDER
} from "../data/TreeItemOptions";
import {
  FILE_C_STATE_ACTIVE,
  FOLDER_C_STATE_EXPANDED,
  INPUT_C_STATE_LOCKED
} from "../data/TreeStateOptions";

import { deleteItemByPath, findItemByPath, setItemByPath } from "../utils/FEObjUtils";

import { deepClone } from "@domql/utils";
import {
  TE_FILE_TOGGLED,
  TE_FOLDER_TOGGLED,
  TE_ITEM_TOGGLED, TE_TREE_ITEM_DELETE,
  TE_TREE_ITEM_SET,
  TE_TREE_UPDATED
} from "../data/TreeEvents";
import {withItemPaths} from "../data/WithItemPaths";

export default class FETreeApi {
  fileTree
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

  syncActiveFileTree(item) {
    // Check If item's id matches any of activeFiles ones
    // If Matches sync states
    console.log('SYNC', item, 'with', this.activeFileTree.activeFiles);

    this.activeFileTree.activeFiles.forEach((aTreeItem, i) => {
      if (item.id === aTreeItem.id) {
        this.activeFileTree.activeFiles[i] = {
          ...this.activeFileTree.activeFiles[i],
          ...aTreeItem,
        }
      }
    })
  }

  setFileTree(tree) {
    this.fileTree = withItemPaths(tree);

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

  // FIXME: probably deepclone pretty slow+
  findItem(path) {
    return findItemByPath(path, this.fileTree)
  }

  // Cleanup ??
  getFirstLockedItemInTree(folderItemInPath) {
    const folder = this.findItem(folderItemInPath);

    console.log('looking in folder', folder);

    let lockedItemPath;
    for (let i = 0; i < folder.children.length; i++) {
      const item = folder.children[i];
      if (item.cstate === INPUT_C_STATE_LOCKED) {
        lockedItemPath = [...folderItemInPath, ...['children', `${i}`]];
        break;
      }
    }

    return lockedItemPath;
  }

  setItem(itemPath, value) {
    // itemPath [ 0, children, 0]
    // value { title: 'xyz' }
    // Get keys of fileTree
    // Walk through keys
    // If key[val] is object
    //

    // Check if itemPath is array
    // if it is array do not append new key to item's path
    setItemByPath(itemPath, value, this.fileTree);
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

  deleteItem(itemPath) {
    deleteItemByPath(itemPath, this.fileTree);

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TE_TREE_ITEM_DELETE,
      },
      {
        itemPath: itemPath,
      }
    )
  }

  sortItem(itemPath) {
    // 1. Find item
    // 2. If item is folder -> sort it -> set it
    // 3. If item is file -> find parent item -> sort and set it
    const sortingFunc = (a, b) => {
      if (a.title < b.title) { return -1; }
      if (a.title > b.title) { return 1; }
      return 0;
    };

    const item = this.findItem(itemPath);
    if (!item) return;

    if (item.type === STANDART_FOLDER) {
      const itemToSort = deepClone(item);
      itemToSort.children = itemToSort.children.sort(sortingFunc);
      this.setItem(itemPath, itemToSort);
      return;
    }

    const parentFolderPath = deepClone(itemPath);
    parentFolderPath.pop();
    parentFolderPath.pop();

    const parentItem = this.findItem(parentFolderPath);

    if (parentItem && parentItem.children) {
      const itemToSort = deepClone(parentItem);

      const sortedItem = deepClone(itemToSort.children).sort(sortingFunc);
      itemToSort.children = sortedItem;
      this.setItem(parentFolderPath, itemToSort);
    }
  }

}

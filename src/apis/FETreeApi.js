// @flow

import {
  STANDART_FILE,
  STANDART_FOLDER
} from "../data/TreeItemOptions";
import {
  FILE_C_STATE_ACTIVE,
  FOLDER_C_STATE_EXPANDED,
  INPUT_C_STATE_LOCKED
} from "../data/TreeStateOptions";

import {
  deleteItemByPath,
  findItemByPath,
  setItemByPath
} from "../utils/FEObjUtils";

import {
  TE_TREE_ITEM_DELETE,
  TE_TREE_UPDATED
} from "../data/TreeEvents";
import {
  generateId,
  withItemPaths
} from "../data/WithItemPaths";

import type {
  activeIndexTree,
  activeTreeItems,
  activeTree,
  basicTreeItem,
  tree,
  treeIdMap,
  treeItemId,
  treeItemPath,
  treeItemType
} from "../types/FETree";

export default class FETreeApi {
  rootApi: Object

  tree: tree = []
  treeIdMap: treeIdMap = {} // Get's updated on: setFileTree, itemCreate, itemDelete

  // activeFolders: [ {}, {}, {} ], activeFiles: [ {}, {}, {} ]
  // Update on each tree change - Linear function which filters/remarks active items
  // - Optimized function XYZ
  activeTree: activeTree = {
    activeDirItems: [],
    activeItems: [],
  };
  activeIndexTree: activeIndexTree = {
    activeDirItems: {},
    activeItems: {}
  };

  constructor(rootApi: Object) {
    // $FlowIgnore
    this.rootApi = rootApi;
  }

  setFileTree(tree: tree) {
    this.tree = withItemPaths(tree, [], { generateIds: false });
    this.updateFileTreeIdMap();

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TE_TREE_UPDATED,
      },
      {
        tree,
        activeFileTree: this.activeTree,
      }
    )
  }

  updateFileTreeIdMap(tree: tree = this.tree) {
    tree.forEach((item: basicTreeItem, i) => {
      this.treeIdMap[item.id] = item;
      if (item.children) {
        this.updateFileTreeIdMap(item.children);
      }
    })
  }

  insertFileTreeIdMap(item: basicTreeItem) {
    this.treeIdMap[item.id] = item;
  }

  removeFileTreeIdMap(item: basicTreeItem) {
    delete this.treeIdMap[item.id];
  }

  updateActiveFileTree() {
    this.activeTree = this.collectActiveItems(this.tree);

    console.log('caftree', this.activeTree,'index tree', this.activeIndexTree);

    this.activeTree.activeItems = this.activeTree.activeItems.sort((a, b) => {
      if (
        this.activeIndexTree['activeItems'][a.id].globalActiveIndex >
        this.activeIndexTree['activeItems'][b.id].globalActiveIndex
      ) {
        return 1;
      }

      if (
        this.activeIndexTree['activeItems'][a.id].globalActiveIndex <
        this.activeIndexTree['activeItems'][b.id].globalActiveIndex
      ) {
        return -1;
      }

      return 0;
    });
  }

  collectActiveItems(tree: tree): activeTree {
    let activeDirItems: activeTreeItems = [];
    let activeItems: activeTreeItems = [];

    tree.forEach((treeItem: basicTreeItem, i) => {
      if (treeItem.type === STANDART_FOLDER) {

        if (treeItem.cstate === FOLDER_C_STATE_EXPANDED) {
          activeDirItems.push({
            ...treeItem,
            children: [],
          });
        }

        if (!treeItem.children) return;

        if (treeItem.children.length > 0) {
          const collectedActiveItems = this.collectActiveItems(treeItem.children);
          activeDirItems = [...activeDirItems, ...collectedActiveItems.activeDirItems];
          activeItems = [...activeItems, ...collectedActiveItems.activeItems];
        }

      } else if (treeItem.type === STANDART_FILE && treeItem.cstate === FILE_C_STATE_ACTIVE) {
        activeItems.push(treeItem);
      }
    });

    return {
      activeDirItems,
      activeItems,
    }
  }

  updateActiveFileIndexTreeItem(item: basicTreeItem, type: treeItemType, wentActive: boolean) {
    if (wentActive) {
      this.activeIndexTree[type][item.id] = {
        globalActiveIndex: Object.keys(this.activeIndexTree[type]).length + 1,
      };
      return;
    }

    delete this.activeIndexTree[type][item.id];
    // reindex after delete!
    Object.keys(this.activeIndexTree[type]).forEach((k, i) => {
      this.activeIndexTree[type][k] = {
        ...this.activeTree[type][k],
        globalActiveIndex: this.activeIndexTree[type][k].globalActiveIndex - 1,
      }
    });
  }

  // FIXME: probably deepclone pretty slow +
  findItem(id: treeItemId): basicTreeItem {
    console.log('id map', this.treeIdMap);
    return this.treeIdMap[id];
  }

  findItemByPath(path: treeItemPath): basicTreeItem {
    return findItemByPath(path, this.tree);
  }

  // For optimized way ??
  // getFirstLockedItemInTree(folderItemInPath) {

  setItem(id: treeItemId, item: basicTreeItem) {
    const itemToUpdate: basicTreeItem = this.treeIdMap[id];

    // FIXME handle key deletion ?
    Object.keys(item).forEach((vKey, i) => {
      // $FlowIgnore
      itemToUpdate[vKey] = item[vKey];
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

  createItem(itemPath: treeItemPath, item: basicTreeItem) {
    setItemByPath(itemPath, item, this.tree);
  }

  deleteItem(id: treeItemId) {
    // Will this work ?
    const item = this.findItem(id);
    if (!item) {
      this.removeFileTreeIdMap(item);
      return;
    }

    // delete from tree
    deleteItemByPath(item.itemPath, this.tree);
    // remove from id map
    this.removeFileTreeIdMap(item);

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TE_TREE_ITEM_DELETE,
      },
      {
        itemPath: item.itemPath,
      }
    )
  }

  sortItem(id: treeItemId) {
    // 1. Find item
    // 2. If item is folder -> sort it -> set it
    // 3. If item is file -> find parent item -> sort and set it
    const sortingFunc = (a: basicTreeItem, b: basicTreeItem) => {
      if (a.title < b.title) { return -1; }
      if (a.title > b.title) { return 1; }
      return 0;
    };

    const deepClone = (item: treeItemPath) => item;

    const item: basicTreeItem = this.findItem(id);
    if (!item) return;

    if (item.type === STANDART_FOLDER && item.children) {
      item.children = item.children.sort(sortingFunc);
      this.setItem(id, item);
      return;
    }

    const parentFolderPath: treeItemPath = deepClone(item.itemPath);
    parentFolderPath.pop();
    parentFolderPath.pop();

    const parentItem = this.findItemByPath(parentFolderPath);

    if (parentItem && parentItem.children) {
      parentItem.children = parentItem.children.sort(sortingFunc);
      this.setItem(parentItem.id, parentItem);
    }

    // Because sorting let's array item lose refs
    this.setFileTree(this.tree);

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: 'FORCE_UPDATE_TREE',
        tree: this.tree,
      },
      {
        itemPath: item.itemPath,
      }
    );
  }
}

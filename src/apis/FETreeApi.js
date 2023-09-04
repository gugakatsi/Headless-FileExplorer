// @flow

import {
  STANDART_FILE,
  STANDART_FOLDER
} from "../data";
import {
  FILE_C_STATE_ACTIVE,
  FOLDER_C_STATE_EXPANDED,
  INPUT_C_STATE_LOCKED
} from "../data";

import {
  deleteItemByPath,
  findItemByPath,
  setItemByPath
} from "../utils/FEObjUtils";

import {
  TE_TREE_ITEM_DELETE,
  TE_TREE_UPDATED
} from "../data";
import {
  generateId,
  withItemPaths
} from "../data";

import type {
  activeIndexTree,
  activeTreeItems,
  activeTree,
  basicTreeItem,
  tree,
  treeIdMap,
  treeItemId,
  treeItemPath,
  treeItemType, treeItemSkeleton, activeIndexTreeItems
} from "../types/FETree";
import type {RootApiInterface} from "../interfaces/RootApiInterface";
import {TreeEvents} from "../types/FEEvents";
import {ActiveTreeComponents} from "../types/FETree";
import { ItemTypes } from "../types";

export default class FETreeApi {
  rootApi: RootApiInterface

  tree: tree = []
  treeIdMap: treeIdMap = {} // Get's updated on: setFileTree, itemCreate, itemDelete

  // activeFolders: [ {}, {}, {} ], activeFiles: [ {}, {}, {} ]
  // Update on each tree change - Linear function which filters/remarks active items
  // - Optimized function XYZ
  activeTree: activeTree = new Map([]);
  activeIndexTree: activeIndexTree = new Map([
    [
      ActiveTreeComponents.ActiveDirItems,
      {}
    ],
    [
      ActiveTreeComponents.ActiveItems,
      {}
    ]
  ]);

  constructor(rootApi: RootApiInterface) {
    this.rootApi = rootApi;
  }

  setTree(tree: tree) {
    this.tree = withItemPaths(tree, [], { generateIds: false });
    this.updateTreeIdMap();

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TreeEvents.TE_TREE_UPDATED,
        subEventName: TreeEvents.TE_TREE_UPDATED,
      },
      {
        tree,
        activeFileTree: this.activeTree,
      }
    )
  }

  updateTreeIdMap(tree: tree = this.tree) {
    tree.forEach((item: basicTreeItem, i) => {
      this.treeIdMap[item.id] = item;
      if (item.children) {
        this.updateTreeIdMap(item.children);
      }
    })
  }

  insertTreeIdMap(item: basicTreeItem) {
    this.treeIdMap[item.id] = item;
  }

  removeTreeIdMap(item: basicTreeItem) {
    delete this.treeIdMap[item.id];
  }

  // TODO sort DirItems ? Rename func , refactor as said
  updateActiveTree() {
    this.activeTree = this.collectActiveItems(this.tree);

    const sortActiveItems = (itemType: ActiveTreeComponents) => {
      const items = this.activeTree.get(itemType);
      if (!items) throw("Error during sorting, no such type of items in ActiveTree");

      return items.sort((a, b) => {
        const itemCategory = this.activeIndexTree.get(itemType);

        if (!itemCategory) throw Error("No such item category in ActiveIndexTree");

        const itemA = itemCategory[a.id];
        const itemB = itemCategory[b.id];

        if (!itemA) throw Error(`Error in sort, Item with id ${a.id} not found`)
        if (!itemB) throw Error(`Error in sort, Item with id ${b.id} not found`)

        if (itemA.globalActiveIndex > itemB.globalActiveIndex) {
          return 1;
        } else if (itemA.globalActiveIndex < itemB.globalActiveIndex) {
          return -1;
        }

        return 0;
      })
    };

    this.activeTree.set(
      ActiveTreeComponents.ActiveItems,
      sortActiveItems(ActiveTreeComponents.ActiveItems)
    );
  }

  collectActiveItems(tree: tree): activeTree {
    let activeDirItems: activeTreeItems = [];
    let activeItems: activeTreeItems = [];

    tree.forEach((treeItem: basicTreeItem, i) => {
      if (treeItem.type === ItemTypes.STANDART_FOLDER) {

        if (treeItem.cstate === FOLDER_C_STATE_EXPANDED) {
          activeDirItems.push({
            ...treeItem,
            children: [],
          });
        }

        if (!treeItem.children) return;

        if (treeItem.children.length > 0) {
          const collectedActiveItems = this.collectActiveItems(treeItem.children);
          activeDirItems = [...activeDirItems, ...collectedActiveItems.get(ActiveTreeComponents.ActiveDirItems) || []];
          activeItems = [...activeItems, ...collectedActiveItems.get(ActiveTreeComponents.ActiveItems) || []];
        }

      } else if (treeItem.type === ItemTypes.STANDART_FILE && treeItem.cstate === FILE_C_STATE_ACTIVE) {
        activeItems.push(treeItem);
      }
    });

    return new Map([
      [
        ActiveTreeComponents.ActiveDirItems,
        activeDirItems,
      ],
      [
        ActiveTreeComponents.ActiveItems,
        activeItems,
      ]
    ])
  }

  updateActiveIndexTreeItem(item: basicTreeItem, type: ActiveTreeComponents, isActive: boolean): void {
    const itemCategory = this.activeIndexTree.get(type);

    if (!itemCategory) {
      console.warn('Error during updating single index tree item, no such category', item.type);
      throw("Error during updating single index tree item, no such category, check logs");
    }

    if (isActive) {
      itemCategory[item.id] = {
        globalActiveIndex: Object.keys(itemCategory).length + 1,
      };
      return;
    }

    // isNotActive
    delete itemCategory[item.id];
    // reindex after delete
    Object.keys(itemCategory).forEach((k, i) => {
      itemCategory[k] = {
        ...itemCategory[k],
        globalActiveIndex: itemCategory[k].globalActiveIndex - 1,
      }
    });
  }

  // FIXME: probably deepclone pretty slow +
  findItem(id: treeItemId): basicTreeItem {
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

    this.updateActiveTree();

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TreeEvents.TE_TREE_ITEM_SET,
        subEventName: TreeEvents.TE_TREE_ITEM_SET
      },
      {
        item: itemToUpdate,
      }
    )
  }

  createItem(itemPath: treeItemPath, item: basicTreeItem | treeItemSkeleton) {
    setItemByPath(itemPath, item, this.tree);
  }

  deleteItem(id: treeItemId) {
    // Will this work ? FIXME
    const item = this.findItem(id);
    if (!item) {
      this.removeTreeIdMap(item);
      return;
    }

    // delete from tree
    deleteItemByPath(item.itemPath, this.tree);
    // remove from id map
    this.removeTreeIdMap(item);

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TreeEvents.TE_TREE_ITEM_DELETE,
        subEventName: TreeEvents.TE_TREE_ITEM_DELETE,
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

    if (item.type === ItemTypes.STANDART_FOLDER && item.children) {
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

    // Because sorting let's array item lose refs FIXME add option forceupdated?
    this.setTree(this.tree);

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TreeEvents.TE_TREE_ITEM_SORT,
        subEventName: TreeEvents.TE_TREE_ITEM_SORT,
      },
      {
        itemPath: item.itemPath,
      }
    );
  }
}

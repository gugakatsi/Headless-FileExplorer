// @flow

import {
  CFO_NEW_FILE,
  CFO_NEW_FOLDER,
  generateId,
  withItemPaths
} from "../data";

import {
  STANDART_FILE,
  STANDART_FOLDER
} from "../data";
import {
  FILE_C_STATE_ACTIVE,
  FOLDER_C_STATE_EXPANDED,
  INPUT_C_STATE_IDLE,
  INPUT_STATE_IDLE
} from "../data";

import {
  TE_CF_INPUT_CREATED,
  TE_CFO_INPUT_CREATED,
  TE_FILE_COPIED,
  TE_FILE_CREATED,
  TE_FILE_DELETED,
  TE_FILE_PASTED,
  TE_FILE_RENAMED,
  TE_FILE_TOGGLED,
  TE_FOLDER_CREATED,
  TE_FOLDER_DELETED,
  TE_FOLDER_RENAMED,
  TE_FOLDER_TOGGLED,
  TE_INPUT_CREATED,
  TE_INPUT_RENAMED,
  TE_ITEM_COPIED,
  TE_ITEM_CREATED,
  TE_ITEM_DELETED,
  TE_ITEM_PASTED,
  TE_ITEM_PASTED_WITHOUT_KEYBOARD,
  TE_ITEM_RENAMED,
  TE_ITEM_TOGGLED
} from "../data";

import FEDataApi from "./FEDataApi";
import { deepClone } from "@domql/utils";

import type {
  basicTreeItem,
  treeItemId,
  treeItemPath
} from "../types/FETree";
import type {
  createItemOptions, createTreeItem,
  operationCallbacks,
  pasteItemOptions,
  pasteItemPayload,
  toggleItemOptions
} from "../types/FEFiles";
import type {
  event,
  eventData,
} from "../types/FEEvents";

export default class FEFilesApi {
  rootApi: Object // TODO intro flow interfaces ?

  CALLBACKS: operationCallbacks = {
    'RENAME': {
      finishTyping: (item: basicTreeItem) => {
        const { id } = item;

        let itemToUpdate = this.rootApi.treeApi.findItem(id)
        itemToUpdate.title = item.title.length > 1 ? item.title : itemToUpdate.title; // clean this up
        itemToUpdate = this.rootApi.stateApi.transition(itemToUpdate, 'GO_FILE_IDLE');
        this.rootApi.treeApi.setItem(id, itemToUpdate);

        // Sort item
        this.rootApi.treeApi.sortItem(id);

        this.rootApi.eventHandler[TE_ITEM_RENAMED].default(
          {
            eventName: TE_ITEM_RENAMED,
            subEventName: item.type === STANDART_FOLDER ? TE_FOLDER_RENAMED : TE_FILE_RENAMED,
            tree: this.rootApi.treeApi.tree,
            activeFileTree: this.rootApi.treeApi.activeTree,
          },
          {
            // itemBefore: { ? }
            itemRenamed: itemToUpdate,
          }
        );
      },
    },
    'CREATE': {
      typing: (item: basicTreeItem) => {
        // TODO validate input
      },
      finishTyping: (item: basicTreeItem) => {
        const { id } = item;

        // INPUT VALIDATION if name is less than 1 characters delete it
        if (!item.title) {
          this.rootApi.treeApi.deleteItem(id);
          return;
        }

        if (item.title.length < 1) {
          this.rootApi.treeApi.deleteItem(id);
          return;
        }

        const creationType = item.type === CFO_NEW_FILE ? STANDART_FILE : STANDART_FOLDER;
        let createdItem = FEDataApi.getDataForItem(
          creationType,
          {
            ...this.rootApi.stateApi.initState({
              type: creationType
            }),
            title: item.title,
          }
        );

        // this.rootApi.treeApi.deleteItem(itemPath);
        this.rootApi.treeApi.setItem(id, createdItem);
        this.rootApi.treeApi.sortItem(id);

        this.rootApi.eventHandler[TE_ITEM_CREATED].default(
          {
            eventName: TE_ITEM_CREATED,
            subEventName: item.type === STANDART_FOLDER ? TE_FOLDER_CREATED : TE_FILE_CREATED,
            tree: this.rootApi.treeApi.tree,
            activeFileTree: this.rootApi.treeApi.activeTree,
          },
          {
            // itemBefore: { ? }
            itemCreated: createdItem,
          }
        );
      },
    },
    'DELETE': {},
    'COPY': {},
    'PASTE': {},
  };

  constructor(rootApi: Object) {
    this.rootApi = rootApi;
  }

  // What id ?
  toggleItem(id: treeItemId, options?: toggleItemOptions) {
    // itemPath will look like: key1 - key2 - key3
    // 1. Find item
    // 2. Folder - expand File - make active
    // 3. Update tree
    const item = this.rootApi.treeApi.findItem(id);

    console.log('FEITEM', item);

    let command;
    if (item.type === STANDART_FOLDER) {
      command = item.cstate === FOLDER_C_STATE_EXPANDED ? 'GO_COMP_IDLE' : 'GO_COMP_EXPAND';
      this.rootApi.treeApi.updateActiveFileIndexTreeItem(
        item,
        'activeFolders',
        command === "GO_COMP_EXPAND",
      );
    } else if (item.type === STANDART_FILE) {
      command = item.cstate === FILE_C_STATE_ACTIVE ? 'GO_COMP_IDLE' : 'GO_COMP_ACTIVE';
      this.rootApi.treeApi.updateActiveFileIndexTreeItem(
        item,
        'activeFiles',
        command === "GO_COMP_ACTIVE",
      );
    }

    const updatedItem = this.rootApi.stateApi.transition(item, command);
    this.rootApi.treeApi.setItem(id, {
      ...item,
      ...updatedItem,
      // itemPath,
    });

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TE_ITEM_TOGGLED,
        subEventName: item.type === STANDART_FOLDER ? TE_FOLDER_TOGGLED : TE_FILE_TOGGLED,
      },
      {
        itemCreated: updatedItem,
      }
    );
  }

  // TODO export createType
  create(createType: createTreeItem, id: treeItemId, opts?: createItemOptions = {}) {
    const {
      newItemPathOverride
    } = opts;

    let item: basicTreeItem;
    let newItemPath: treeItemPath = [];

    if (id) {
      item = this.rootApi.treeApi.findItem(id);
      newItemPath = newItemPathOverride ||
        // $FlowIgnore
        Array.isArray(item) ? item.itemPath : [ ...item.itemPath, ...[ `${new Date()}` ] ];
    }

    if (newItemPathOverride) {
      newItemPath = newItemPathOverride;
    }

    const inputFieldItem = {
      ...FEDataApi.getDataForItem(
        createType,
        this.rootApi.stateApi.initState({
          type: createType,
        })
      ),
      itemPath: newItemPath,

      //
      id: generateId(),
    }

    // Expand folder if it's not FIXME
    const hasParent = newItemPath.length > 1;
    if (hasParent) { // is not top
      const parentItemPath = deepClone(newItemPath);
      parentItemPath.pop();
      const parentItem = this.rootApi.treeApi.findItemByPath(parentItemPath);

      if (
        parentItem !== null &&
        parentItem !== undefined &&
        parentItem.cstate !== FOLDER_C_STATE_EXPANDED
      ) {
        this.toggleItem(parentItem.id, { treeRootUpdate: true });
      }
    }

    this.rootApi.treeApi.createItem(newItemPath, inputFieldItem);
    this.rootApi.treeApi.insertFileTreeIdMap(inputFieldItem);

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TE_INPUT_CREATED,
        subEventName: createType === CFO_NEW_FOLDER ? TE_CFO_INPUT_CREATED : TE_CF_INPUT_CREATED,
      },
      {
        itemCreated: inputFieldItem,
      }
    );
    // 1. Create input field ( with placeholder for file or folder 'type XYZ' )
    // 2. Insert meta_data in componentItem: creationType, parentKey
    // 3. Generate callback which will be sticked to component
    // 4. Callback: if valid entry appends in Tree, if not-valid skips, -> delete input field from tree
    // 5. Callback: Sort Folder/Subfiles which it will be
  }

  delete(id: treeItemId) {
    // 1. Delete Folder/File with It's children from Tree
    // 2. Sort Folders or Files
    // 3. Update tree

    // this.rootApi.treeApi.deleteItem(itemPath); // maybe not ?
    let updatedItem = this.rootApi.treeApi.findItem(id);
    updatedItem = this.rootApi.stateApi.transition(updatedItem, 'GO_DELETED');

    this.rootApi.treeApi.setItem(id, updatedItem);
    this.rootApi.treeApi.removeFileTreeIdMap(updatedItem);

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TE_ITEM_DELETED,
        subEventName: updatedItem.type === STANDART_FOLDER ? TE_FOLDER_DELETED : TE_FILE_DELETED,
      },
      {
        itemDeleted: updatedItem,
      }
    )
  }

  rename(id: treeItemId) {
    let itemToUpdate = this.rootApi.treeApi.findItem(id);

    let command = 'GO_FILE_RENAME';
    itemToUpdate = this.rootApi.stateApi.transition(itemToUpdate, command);

    this.rootApi.treeApi.setItem(id, itemToUpdate);

    //
    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TE_ITEM_CREATED,
        subEventName: TE_INPUT_RENAMED,
      },
      {
        itemToRename: itemToUpdate,
      }
    )

    // 1. Find item
    // 2. Change item's state to RENAME
    // 3. Generate callback sticked to component
    // 4. Callback: invalid: callback for error valid: update in tree
    // 5. Callback: sort Folder/Files
  }

  async copy(id: treeItemId) {
    const callback = (item: basicTreeItem, eventData: eventData) => {
      this.rootApi.eventsApi.triggerEvent(
        {
          eventName: TE_ITEM_COPIED,
          subEventName: TE_FILE_COPIED,
        },
        {
          itemToCopy: item,
          ...eventData,
        }
      )
    };

    const item = this.rootApi.treeApi.findItem(id);

    if (!item.payload) {
      callback(item, { error: 'No payload!' })
      return;
    }

    this.rootApi.clipboardProvider.writeText(item.payload)
      .then(() => {
        callback(item, { error: null });
      })
      .catch((error) => {
        callback(item, { error });
      })

    // 1. Find item
    // 2. Copy item's payload to clipboard
    // 3. If callback provided do callback ( maybe alert )
  }

  paste(id: treeItemId, payload: pasteItemPayload, options?: pasteItemOptions) {
    // 1. Find item
    // 2. Update item's payload in Tree
    // 3. Callback ( maybe updating code in separate codemirror )
    const callback = (item: basicTreeItem, eventData: eventData) => {
      this.rootApi.eventsApi.triggerEvent(
        {
          eventName: payload ? TE_ITEM_PASTED : TE_ITEM_PASTED_WITHOUT_KEYBOARD,
          subEventName: payload ? TE_FILE_PASTED : TE_ITEM_PASTED_WITHOUT_KEYBOARD,
        },
        {
          itemToPaste: item,
          ...eventData,
        }
      )
    };

    let updatedPayload;
    const item = this.rootApi.treeApi.findItem(id);

    if (payload) {
      item.payload = payload

      this.rootApi.treeApi.setItem(id, item);
      callback(item, { error: null, text: payload })

      return;
    }

    this.rootApi.clipboardProvider.readText()
      .then((clipboardText) => {
        item.payload = clipboardText;
        updatedPayload = clipboardText;

        this.rootApi.treeApi.setItem(id, item);
        callback(item, { error: null, text: clipboardText })
      })
      .catch((error) => {
        callback(item, { error })
      })
  }

}

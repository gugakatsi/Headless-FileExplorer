import { CFO_NEW_FILE, CFO_NEW_FOLDER, withItemPaths } from "../data";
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

export default class FEFilesApi {
  CALLBACKS = {
    'RENAME': {
      finishTyping: (item) => {
        const { itemPath } = item;

        let itemToUpdate = this.rootApi.treeApi.findItem(itemPath)
        itemToUpdate.title = item.title.length > 1 ? item.title : itemToUpdate.title; // clean this up
        itemToUpdate = this.rootApi.stateApi.transition(itemToUpdate, 'GO_FILE_IDLE');
        this.rootApi.treeApi.setItem(itemPath, itemToUpdate);

        // Sort item
        // this.rootApi.treeApi.sortItem(itemPath);

        // force reiterate
        console.log('rename tree', this.rootApi.treeApi.fileTree);
        // this.rootApi.treeApi.setFileTree(withItemPaths(this.rootApi.treeApi.fileTree, [], { generateIds: false }));
        // this.rootApi.treeApi.updateActiveFileTree();

        this.rootApi.eventHandler[TE_ITEM_RENAMED].default(
          {
            eventName: TE_ITEM_RENAMED,
            subEventName: item.type === STANDART_FOLDER ? TE_FOLDER_RENAMED : TE_FILE_RENAMED,
            tree: this.rootApi.treeApi.fileTree,
            activeFileTree: this.rootApi.treeApi.activeFileTree,
          },
          {
            // itemBefore: { ? }
            itemRenamed: itemToUpdate,
          }
        );
      },
    },
    'CREATE': {
      typing: (item) => {
        // TODO validate input
      },
      finishTyping: (item) => {
        const { itemPath } = item;

        // INPUT VALIDATION if name is less than 1 characters delete it
        if (!item.title) {
          this.rootApi.treeApi.deleteItem(itemPath);
          return;
        }

        if (item.title.length < 1) {
          this.rootApi.treeApi.deleteItem(itemPath);
          return;
        }
        //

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
        this.rootApi.treeApi.setItem(itemPath, createdItem);
        // this.rootApi.treeApi.sortItem(itemPath);

        this.rootApi.eventHandler[TE_ITEM_CREATED].default(
          {
            eventName: TE_ITEM_CREATED,
            subEventName: item.type === STANDART_FOLDER ? TE_FOLDER_CREATED : TE_FILE_CREATED,
            tree: this.rootApi.treeApi.fileTree,
            activeFileTree: this.rootApi.treeApi.activeFileTree,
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

  constructor(rootApi) {
    this.rootApi = rootApi;
  }

  toggleItem(itemPath, options = { treeRootStateUpdate: true }) {
    console.log('def opts', options);
    // itemPath will look like: key1 - key2 - key3
    // 1. Find item
    // 2. Folder - expand File - make active
    // 3. Update tree
    const item = this.rootApi.treeApi.findItem(itemPath);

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
    this.rootApi.treeApi.setItem(itemPath, {
      ...updatedItem,
      itemPath,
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

  create(createType, itemPath, opts = {}) {
    const {
      newItemPathOverride
    } = opts;

    const item = this.rootApi.treeApi.findItem(itemPath);
    const newItemPath = newItemPathOverride || Array.isArray(item) ? itemPath : [ ...itemPath, ...[ `${new Date()}` ] ];

    const inputFieldItem = {
      ...FEDataApi.getDataForItem(
        createType,
        this.rootApi.stateApi.initState({
          type: createType,
        })
      ),
      itemPath: [...itemPath, ...[ `${new Date()}`] ]
    }

    // Expand folder if it's not FIXME
    if (newItemPath.length > 1) { // is not top
      const parentItemPath = [ ...itemPath ];
      parentItemPath.pop();
      const parentItem = this.rootApi.treeApi.findItem(parentItemPath);
      if (parentItem && parentItem.cstate !== FOLDER_C_STATE_EXPANDED) {
        this.toggleItem(parentItemPath, { treeRootStateUpdate: true });
      }
    }

    this.rootApi.treeApi.setItem(newItemPathOverride || newItemPath, inputFieldItem);
    // this.rootApi.treeApi.sortItem(itemPath);

    this.rootApi.eventsApi.triggerEvent(
      {
        eventName: TE_INPUT_CREATED,
        subEventName: item.type === CFO_NEW_FOLDER ? TE_CFO_INPUT_CREATED : TE_CF_INPUT_CREATED,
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

  delete(itemPath) {
    // 1. Delete Folder/File with It's children from Tree
    // 2. Sort Folders or Files
    // 3. Update tree

    // this.rootApi.treeApi.deleteItem(itemPath); // maybe not ?
    let updatedItem = this.rootApi.treeApi.findItem(itemPath);
    updatedItem = this.rootApi.stateApi.transition(updatedItem, 'GO_DELETED');

    this.rootApi.treeApi.setItem(itemPath, updatedItem);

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

  rename(itemPath) {
    let itemToUpdate = this.rootApi.treeApi.findItem(itemPath);

    let command = 'GO_FILE_RENAME';
    itemToUpdate = this.rootApi.stateApi.transition(itemToUpdate, command);

    this.rootApi.treeApi.setItem(itemPath, itemToUpdate);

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

  async copy(itemPath) {
    const callback = (item, eventData) => {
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

    const item = this.rootApi.treeApi.findItem(itemPath);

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

  paste(itemPath, payload, options = { treeRootStateUpdate: true }) {
    // 1. Find item
    // 2. Update item's payload in Tree
    // 3. Callback ( maybe updating code in separate codemirror )
    const callback = (item, eventData) => {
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
    const item = this.rootApi.treeApi.findItem(itemPath);

    if (payload) {
      item.payload = payload

      this.rootApi.treeApi.setItem(itemPath, item);
      callback(item, { error: null, text: payload })

      return;
    }

    this.rootApi.clipboardProvider.readText()
      .then((clipboardText) => {
        item.payload = clipboardText;
        updatedPayload = clipboardText;

        this.rootApi.treeApi.setItem(itemPath, item);
        callback(item, { error: null, text: clipboardText })
      })
      .catch((error) => {
        callback(item, { error })
      })
  }

}

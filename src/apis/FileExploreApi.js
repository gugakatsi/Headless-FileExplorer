/*
  - Create, Delete, Rename, Copy/Paste files/folders --most of this will handle callbacks
*/

/*
  - Toggle items toggle-expand, mark-as-active ( tree navigation )
*/

/*
  -
*/

import FEFilesApi from "./FEFilesApi";
import FETreeApi from "./FETreeApi";
import FEStateApi from "./FEStateApi";

import {
  TE_ACTIVE_TREE_UPDATED,
  TE_ITEM_COPIED,
  TE_ITEM_CREATED,
  TE_ITEM_DELETED,
  TE_ITEM_PASTED, TE_ITEM_PASTED_WITHOUT_KEYBOARD,
  TE_ITEM_RENAMED,
  TE_ITEM_TOGGLED,
  TE_TREE_ITEM_DELETE,
  TE_TREE_ITEM_SET,
  TE_TREE_ITEM_SORT,
  TE_TREE_UPDATED,
  TE_TREES_UPDATED
} from "../data/TreeEvents";

import { mergeObjects } from "../utils/FEObjUtils";
import FEEventsApi from "./FEEventsApi";

class FileExploreApi {
  static propsToMerge = [
    'eventHandler',
  ];

  static defaultProps = {
    inputValidators: {
      [TE_ITEM_CREATED]: {
        default: (rootApi, event, eventData) => {},
      },
      [TE_ITEM_RENAMED]: {
        default: (rootApi, event, eventData) => {},
      },
    },
    eventHandler: {
      // File layer
      ['FORCE_UPDATE_TREE']: {
        default: (event, eventData) => {
          console.log('FORCE UPDATED TREE', event.tree);
        }
      },
      [TE_ITEM_TOGGLED]: {
        default: (event, eventData) => {
          console.log('event', event, 'data', eventData);
        },
      },
      [TE_ITEM_CREATED]: {
        default: (event, eventData) => {
          // event: { name: 'eventname', tree: [], activeTree: [] }
          // eventData: { createdItem: {}, mutatedItem: {} }
          console.log('event', event, 'data', eventData);
        },
      }, // Can be input creation as well ( input creation can be rename trigger )
      [TE_ITEM_DELETED]: {
        default: (event, eventData) => {
          console.log('event', event, 'data', eventData);
        },
      },
      [TE_ITEM_RENAMED]: {
        default: (event, eventData) => {
          console.log('event', event, 'data', eventData);
        },
      }, // already named
      [TE_ITEM_COPIED]: {
        default: (event, eventData) => {
          console.log('event', event, 'data', eventData);
        },
      },
      [TE_ITEM_PASTED]: {
        default: (event, eventData) => {
          console.log('event', event, 'data', eventData);
        },
      },
      [TE_ITEM_PASTED_WITHOUT_KEYBOARD]: {
        default: (event, eventData) =>  {},
      },

      // Tree layer
      [TE_TREE_UPDATED]: {
        default: () => {
          console.log('Tree updated');
        },
      },
      [TE_ACTIVE_TREE_UPDATED]: {
        default: () => {
          console.log('Active Tree updated');
        },
      },
      [TE_TREES_UPDATED]: {
        default: () => {
          console.log('Trees updated');
        },
      },
      [TE_TREE_ITEM_SET]: {
        default: () => {
          console.log('Tree item updated');
        },
      },
      [TE_TREE_ITEM_DELETE]: {
        default: () => {
          console.log('Tree item deleted');
        },
      },
      [TE_TREE_ITEM_SORT]: {
        default: () => {
          console.log('Tree item sorted');
        },
      },
    }
  };

  constructor(rootState, options) {
    this.eventsApi = new FEEventsApi(this);
    this.fileApi = new FEFilesApi(this);
    this.treeApi = new FETreeApi(this);
    this.stateApi = new FEStateApi(this);

    const {
      initialData: { fileTree },
      props, // k, v
    } = options;
    this.spreadProps(props);

    this.treeApi.setFileTree(fileTree);
    console.log('THIS', this);
  }

  spreadProps(props) {
    Object.keys(props).forEach((propKey) => {
      if (this[propKey] === undefined || FileExploreApi.propsToMerge.indexOf(propKey) !== -1) {
        if (FileExploreApi.propsToMerge.indexOf(propKey) !== -1) {
          this[propKey] = mergeObjects(props[propKey], FileExploreApi.defaultProps[propKey]);
          console.log('merged', this[propKey])
          return;
        }
        this[propKey] = props[propKey];
      } else {
        console.error(`Error: Tried to overwrite property ${propKey}`);
      }
    });
  }

  updateTreeInState() {
    // this.treeApi.updateActiveFileTree();
    //
    // console.log('AITree', this.treeApi.activeFileIndexTree);
    //
    // this.treeRootState.update({
    //   activeFileTree: this.treeApi.activeFileTree,
    //   fileTree: this.treeApi.fileTree,
    // }, {
    //   overwrite: 'shallow',
    //   preventUpdate: true
    // })
  }

}

export default FileExploreApi

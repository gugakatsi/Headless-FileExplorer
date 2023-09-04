import FEFilesApi from "./FEFilesApi";
import FETreeApi from "./FETreeApi";
import FEStateApi from "./FEStateApi";
import { TE_ACTIVE_TREE_UPDATED, TE_ITEM_COPIED, TE_ITEM_CREATED, TE_ITEM_DELETED, TE_ITEM_PASTED, TE_ITEM_PASTED_WITHOUT_KEYBOARD, TE_ITEM_RENAMED, TE_ITEM_TOGGLED, TE_TREE_ITEM_DELETE, TE_TREE_ITEM_SET, TE_TREE_ITEM_SORT, TE_TREE_UPDATED, TE_TREES_UPDATED } from "../data/TreeEvents";
import { mergeMaps, mergeObjects } from "../utils/FEObjUtils";
import FEEventsApi from "./FEEventsApi";
import { InputValidationEvents } from "../types/FEFiles";
import { TreeCopyEvents, TreeCreateEvents, TreeDeleteEvents, TreeEvents, TreePasteEvent, TreeRenameEvents, TreeToggleEvents } from "../types/FEEvents";
class FileExploreApi {
  injectedProps = {};
  static propsToMerge = ['eventHandler'];
  static defaultProps = {
    inputValidators: new Map([[InputValidationEvents.TE_ITEM_CREATED, {
      default: (event, eventData) => {}
    }], [InputValidationEvents.TE_ITEM_RENAMED, {
      default: (event, eventData) => {}
    }]]),
    eventHandler: new Map([[TreeToggleEvents.TE_ITEM_TOGGLED, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }], [TreeCreateEvents.TE_ITEM_CREATED, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }], [TreeDeleteEvents.TE_ITEM_DELETED, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }], [TreeRenameEvents.TE_ITEM_RENAMED, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }], [TreeCopyEvents.TE_ITEM_COPIED, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }], [TreePasteEvent.TE_ITEM_PASTED, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }], [TreePasteEvent.TE_ITEM_PASTED_WITHOUT_KEYBOARD, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }],
    // Tree events
    [TreeEvents.TE_TREE_UPDATED, {
      default: (event, eventData) => {
        console.log('Tree updated', 'event', event, 'data', eventData);
      }
    }], [TreeEvents.TE_TREE_FORCE_UPDATED, {
      default: (event, eventData) => {
        console.log('Tree FORCE updated', 'event', event, 'data', eventData);
      }
    }], [TreeEvents.TE_ACTIVE_TREE_UPDATED, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }], [TreeEvents.TE_TREES_UPDATED, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }], [TreeEvents.TE_TREE_ITEM_SET, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }], [TreeEvents.TE_TREE_ITEM_DELETE, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }], [TreeEvents.TE_TREE_ITEM_SORT, {
      default: (event, eventData) => {
        console.log('event', event, 'data', eventData);
      }
    }]])
  };
  constructor(options) {
    this.eventsApi = new FEEventsApi(this);
    this.fileApi = new FEFilesApi(this);
    this.treeApi = new FETreeApi(this);
    this.stateApi = new FEStateApi(this);
    const {
      initialData: {
        tree
      },
      props // k, v
    } = options;
    this.spreadProps(props || {});
    this.treeApi.setTree(tree || []);
  }
  spreadProps(props) {
    Object.keys(props).forEach(propKey => {
      if (FileExploreApi.propsToMerge.indexOf(propKey) !== -1) {
        this.injectedProps[propKey] = mergeMaps(FileExploreApi.defaultProps[propKey], props[propKey]);
        return;
      }
      this.injectedProps[propKey] = props[propKey];
    });
  }
}
export default FileExploreApi;
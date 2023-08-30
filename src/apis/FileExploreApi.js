// @flow

import FEFilesApi from "./FEFilesApi";
import FETreeApi from "./FETreeApi";
import FEStateApi from "./FEStateApi";

import {
  TE_ACTIVE_TREE_UPDATED,
  TE_ITEM_COPIED,
  TE_ITEM_CREATED,
  TE_ITEM_DELETED,
  TE_ITEM_PASTED,
  TE_ITEM_PASTED_WITHOUT_KEYBOARD,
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

import type {defaultProps, initOptions, props, propsToMerge} from "../types/FEExplore";
import type {FEStateApiInterface} from "../interfaces/FEStateApiInterface";
import type {FETreeApiInterface} from "../interfaces/FETreeApiInterface";
import type {FEFilesApiInterface} from "../interfaces/FEFilesApiInterface";
import type {FEEventsApiInterface} from "../interfaces/FEEventsApiInterface";
import type {FEDataApiInterface} from "../interfaces/FEDataApiInterface";
import {InputValidationEvents} from "../types/FEFiles";
import type { event, eventData} from "../types/FEEvents";
import {
  TreeCopyEvents,
  TreeCreateEvents,
  TreeDeleteEvents,
  TreeEvents,
  TreePasteEvent,
  TreeRenameEvents,
  TreeToggleEvents
} from "../types/FEEvents";
import {File} from "@babel/core";

class FileExploreApi {
  stateApi: FEStateApiInterface;
  treeApi: FETreeApiInterface;
  fileApi: FEFilesApiInterface;
  eventsApi: FEEventsApiInterface;
  dataApi: FEDataApiInterface;

  injectedProps: Object = {}

  static propsToMerge: propsToMerge = [
    'eventHandler',
  ];

  static defaultProps: defaultProps = {
    inputValidators: new Map([
      [
        InputValidationEvents.TE_ITEM_CREATED,
        {
          default: (event: event, eventData: eventData) => {},
        }
      ],
      [
        InputValidationEvents.TE_ITEM_RENAMED,
        {
          default: (event: event, eventData: eventData) => {},
        }
      ]
    ]),
    eventHandler: new Map([
      [
        TreeToggleEvents.TE_ITEM_TOGGLED,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
      [
        TreeCreateEvents.TE_ITEM_CREATED,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
      [
        TreeDeleteEvents.TE_ITEM_DELETED,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
      [
        TreeRenameEvents.TE_ITEM_RENAMED,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
      [
        TreeCopyEvents.TE_ITEM_COPIED,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
      [
        TreePasteEvent.TE_ITEM_PASTED,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
      [
        TreePasteEvent.TE_ITEM_PASTED_WITHOUT_KEYBOARD,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
      // Tree events
      [
        TreeEvents.TE_TREE_UPDATED,
        {
          default: (event: event, eventData: eventData) => {
            console.log('Tree updated', 'event', event, 'data', eventData);
          },
        }
      ],
      [
        TreeEvents.TE_TREE_FORCE_UPDATED,
        {
          default: (event: event, eventData: eventData) => {
            console.log('Tree FORCE updated', 'event', event, 'data', eventData);
          },
        }
      ],
      [
        TreeEvents.TE_ACTIVE_TREE_UPDATED,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
      [
        TreeEvents.TE_TREES_UPDATED,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
      [
        TreeEvents.TE_TREE_ITEM_SET,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
      [
        TreeEvents.TE_TREE_ITEM_DELETE,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
      [
        TreeEvents.TE_TREE_ITEM_SORT,
        {
          default: (event: event, eventData: eventData) => {
            console.log('event', event, 'data', eventData);
          },
        }
      ],
    ])
  };

  constructor(options: initOptions) {
    this.eventsApi = new FEEventsApi(this);
    this.fileApi = new FEFilesApi(this);
    this.treeApi = new FETreeApi(this);
    this.stateApi = new FEStateApi(this);

    const {
      initialData: { tree },
      props, // k, v
    } = options;

    this.spreadProps(props || {});
    this.treeApi.setTree(tree || []);
  }


  spreadProps(props: props) {
    Object.keys(props).forEach((propKey: string) => {
      if (FileExploreApi.propsToMerge.indexOf(propKey) !== -1) {
        this.injectedProps[propKey] = mergeObjects(FileExploreApi.defaultProps[propKey], props[propKey]);
      }
      this.injectedProps[propKey] = props[propKey];
    });
  }

}

export default FileExploreApi

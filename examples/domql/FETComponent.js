// 1. Render Tree
// 2. Init FET api
// 3. Another layer of callbacks: onTreeInitUpdate, onTreeRender, onTreeUpdate, onTreeUpdateWithoutRender // maybe eventHandler ? to be merged later
import { Flex }from '@symbo.ls/uikit';

import { renderFETree } from "./FETRenderer";
import FileExploreApi from "../../apis/FileExploreApi";
import {
  TE_INPUT_CREATED,
  TE_ITEM_COPIED,
  TE_ITEM_CREATED,
  TE_ITEM_DELETED,
  TE_ITEM_PASTED,
  TE_ITEM_PASTED_WITHOUT_KEYBOARD,
  TE_ITEM_RENAMED,
  TE_ITEM_TOGGLED,
  TE_TREE_ITEM_DELETE,
  TE_TREE_UPDATED
} from "../../data/TreeEvents";

// TODO prob move to Utils, Renderer
const MultiKeyValue = (
  keys,
  value
) => {
  const obj = {};
  keys.forEach((key, i) => {
    obj[key] = value;
  });
  return obj;
};

const eventHandler = (el, state) => ({
  [TE_TREE_UPDATED]: {
    default: (event, eventData) => {
      const { tree, activeFileTree } = event;
      console.log('Tree update event', event, 'Data', eventData);

      state.update({
        fileTree: tree,
        activeFileTree: activeFileTree,
      }, {
        overwrite: 'shallow',
        preventUpdate: true,
      });

      const treeContent = renderFETree(tree);
      el.set(treeContent);

      if (el.props.onTreeUpdateWithoutRender) {
        el.props.onTreeUpdateWithoutRender(event, eventData);
      }
    }
  },
  [TE_ITEM_PASTED]: {
    default: (event, eventData) => {
      if (el.props.onTreeUpdateWithoutRender) {
        el.props.onTreeUpdateWithoutRender(event, eventData);
      }
    },
  },
  ...MultiKeyValue(
    [
      TE_ITEM_COPIED,
      TE_ITEM_CREATED,
      TE_INPUT_CREATED,
      TE_ITEM_DELETED,
      TE_TREE_ITEM_DELETE,
      TE_ITEM_TOGGLED,
      TE_ITEM_RENAMED,
      TE_ITEM_PASTED_WITHOUT_KEYBOARD
    ],
    {
      default: (event, eventData) => {
        const { tree } = event;

        const treeContent = renderFETree(tree);
        el.set(treeContent);

        if (el.props.onTreeUpdate) {
          el.props.onTreeUpdate(event, eventData);
        }
      }
    },
  )
})

//
const initFileExplorerApi = (el, state) => {
  let componentKey = el.props.componentKey || 'default';

  el.context[`fileExplorerApi-${componentKey}`] = new FileExploreApi(
    el.__ref.__root.state,
    {
      initialData: {
        fileTree: state.fileTree || [],
        activeFileTree: state.activeFileTree || { activeFiles: [], activeFolders: [] },
      },
      props: {
        clipboardProvider: navigator.clipboard,
        eventHandler: eventHandler(el, state),
      }
    }
  );
}

const Tree = {
  extend: Flex,
  props: {
    flexDirection: 'column',
  },
};

export const FETComponent = {
  extend: Tree,
  props: {
    componentKey: 'default',

    style: {
      overflowX: 'visible',
      overflowY: 'auto',
    },

    padding: 'Z',

    // width: '25%',
    minWidth: '15%',
    maxWidth: '25%',

    zIndex: '2000',
    position: 'sticky',
    left: '0',
    top: '0',

    borderRight: '1px solid #141416',
  },
  on: {
    render: (el, state) => {
      initFileExplorerApi(el, state);
      if (el.props.onTreeRender) el.props.onTreeRender(el, state);
    },
    initUpdate: (changes, el, state) => {
      if (el.props.onTreeInitUpdate) el.props.onTreeInitUpdate(changes, el, state);
    }
  },
}


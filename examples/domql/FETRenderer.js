/*
   - Render tree in domql
   - Manage state ( Local/Global State based ) ( How it's gonna handle sort ? local state wise )
*/

import {
  STANDART_FILE,
  STANDART_FILE_DEPRECATED,
  STANDART_FOLDER,
  STANDART_FOLDER_DEPRECATED
} from "../../data/TreeItemOptions";
import {
  CFO_NEW_FILE,
  CFO_NEW_FOLDER,
  EFO_COPY,
  EFO_DELETE,
  EFO_PASTE,
  EFO_RENAME
} from "../../data";
import {
  FileExplorerExpandableItem,
  FileExplorerFileItem,
  FileExplorerInputItem
} from "../../components";
import {
  FILE_STATE_RENAME,
  FOLDER_C_STATE_EXPANDED,
  FOLDER_STATE_RENAME
} from "../../data/TreeStateOptions";

export const renderFETree = (treeData, path = []) => {
  const fileDomqlTree = [];

  treeData.forEach((treeItem, i) => {
    const itemToConvert = {
      ...treeItem,
      itemPath: [...path, i.toString()],
    };

    if (
      treeItem.type === STANDART_FOLDER_DEPRECATED ||
      treeItem.type === STANDART_FOLDER
    ) {
      itemToConvert['contentAsArray'] = renderFETree(treeItem.children, [...path, i.toString(), 'children']);
    } else if (
      treeItem.type === STANDART_FILE_DEPRECATED ||
      treeItem.type === STANDART_FILE
    ) {
      itemToConvert['contentAsArray'] = [];
    } else if (
      treeItem.type === CFO_NEW_FILE ||
      treeItem.type === CFO_NEW_FOLDER ||
      treeItem.type === 'INPUT_SLOT'
    ) {
      itemToConvert['contentAsArray'] = [];
    }

    fileDomqlTree.push(treeItemToDOMQL(itemToConvert));
  });

  return fileDomqlTree;
}

// FIXME
export const treeItemToDOMQL = (item) => {
  if (item.type === STANDART_FOLDER_DEPRECATED || item.type === STANDART_FOLDER) {
    return treeItemToFileExplorerExpandable(item)
  } else if (item.type === STANDART_FILE_DEPRECATED || item.type === STANDART_FILE) {
    return treeItemToFileExplorerItem(item)
  } else if (
    item.type === CFO_NEW_FILE ||
    item.type === CFO_NEW_FOLDER ||
    item.type === 'INPUT_SLOT'
  ) {
    return treeItemToInput(item);
  }
}

const treeItemToInput = (item) => {
  // file
  // folder
  // rename
  const {
    componentState
  } = item;

  return {
    extend: FileExplorerInputItem,
    state: {
      componentKey: 'randomKeyToSaveInState',
      componentState: componentState || {},
      type: item.type,
      itemPath: item.itemPath,
      cstate: item.cstate,
      fstate: item.fstate,
    },
    props: (el) => {
      const { state, __ref } = el;
      const fileExplorerKey = `fileExplorerApi-${el.props.componentKey || 'default'}`;

      return {
        placeholder: 'type filename',
        onTitleChange: () => {
          // if (state.componentState.cstate === 'TYPING') return;
          // TODO
        },
        onFinishTyping: () => {
          __ref.__root.context[fileExplorerKey].fileApi.CALLBACKS['CREATE'].finishTyping(
            {
              itemPath: state.itemPath,
              title: state['title-secondary'],
              type: state.type,
            },
            el.parent.parent,
            el.parent.parent.parent.parent.content,
          );
        },
      }
    },
  }
}

const treeItemToFileExplorerExpandable = (item) => {
  const {
    componentState,
    type,
    title,
    contentAsArray,
    fileEditMode,
  } = item;

  return {
    extend: 'Flex',
    props: {
      flexDirection: 'column',
    },
    state: {
      componentState: componentState || {},
      itemPath: item.itemPath,
      type,
      title,
      ['title-secondary']: title,
      fstate: item.fstate,
      cstate: item.cstate,
      fileEditMode,
    },
    header: {
      extend: FileExplorerExpandableItem,
      props: (el, state) => {
        const fileExplorerKey = `fileExplorerApi-${el.props.componentKey || 'default'}`;

        return {
          onCreateClick: (key) => {
            console.log('Clicked on expanded', key);
            el.__ref.__root.context[fileExplorerKey].fileApi.create(
              key,
              [ ...state.itemPath, ...['children'] ],
              el.parent,
            );
          },
          onEditClick: (key) => {
            const __ref = el.__ref;
            if (key === EFO_RENAME) {
              __ref.__root.context[fileExplorerKey].fileApi.rename(state.itemPath, el);
            } else if (key === EFO_DELETE) {
              __ref.__root.context[fileExplorerKey].fileApi.delete(state.itemPath, el);
            }
          },
          onExpandClick: () => {
            // TODO expandable toggle
            const __ref = el.__ref;
            __ref.__root.context[fileExplorerKey].fileApi.toggleItem(
              state.itemPath,
              {
                treeRootStateUpdate: true,
              },
              el
            )
          },
          onTitleClick: () => {
            // TODO expandable toggle
          },
          onFinishTyping: () => {
            const __ref = el.__ref;
            if (state.fstate === FOLDER_STATE_RENAME) {
              console.log('finished renaming');
              __ref.__root.context[fileExplorerKey].fileApi.CALLBACKS['RENAME']['finishTyping'](
                { title: state['title-secondary'], itemPath: state.itemPath },
                el
              );
            }
          },
        }
      },
    },
    cnt: {
      props: ({ state }) => {
        return {
          flexDirection: 'column',

          display: state.cstate === FOLDER_C_STATE_EXPANDED ? 'block' : 'none'
        }
      },
      ...contentAsArray
    },
  }
}

const treeItemToFileExplorerItem = (item) => {
  const {
    componentState,
    cstate,
    fstate,
    type,
    title,
    payload,
    itemPath,
    contentAsArray,
    callback,
    fileEditMode,
  } = item;

  return {
    extend: [FileExplorerFileItem],
    state: {
      componentState: componentState || {},
      cstate,
      fstate,
      type,
      title,
      ['title-secondary']: title,
      payload,
      itemPath: item.itemPath,
      fileEditMode,
      // finishTypingCallback: item.finishTypingCallback || null,
    },
    props: (el) => {
      const { state, __ref } = el;
      const fileExplorerKey = `fileExplorerApi-${el.props.componentKey || 'default'}`;

      return {
        onEditClick: (key) => {
          if (key === EFO_RENAME) {
            __ref.__root.context[fileExplorerKey].fileApi.rename(state.itemPath, el);
          } else if (key === EFO_COPY) {
            __ref.__root.context[fileExplorerKey].fileApi.copy(
              state.itemPath,
              (meta) => {
                if (!meta.error) {
                  alert('Copied to clipboard')
                }
              }
            );
          } else if (key === EFO_PASTE) {
            __ref.__root.context[fileExplorerKey].fileApi.paste(
              state.itemPath,
              null,
              null,
            )
          } else if (key === EFO_DELETE) {
            __ref.__root.context[fileExplorerKey].fileApi.delete(state.itemPath, el);
          }
        },
        onTitleClick: () => {
          // TODO toggle fileExplorer
          console.log('Hello', state.itemPath);
          __ref.__root.context[fileExplorerKey].fileApi.toggleItem(
            state.itemPath,
            {
              treeRootStateUpdate: true,
            },
            el
          )
        },
        onFinishTyping: () => {
          if (state.fstate === FILE_STATE_RENAME) {
            console.log('finished renaming file', state);
            __ref.__root.context[fileExplorerKey].fileApi.CALLBACKS['RENAME']['finishTyping'](
              { title: state['title-secondary'], itemPath: state.itemPath },
              el
            );
          }
        },
      }
    },
    // cnt: {
    //   props: {},
    //   ...contentAsArray,
    // },
  }
}

/* Utils */
export const findElementByItemPath = (rootElement, itemPath) => {
  let element;
  let searchBase = rootElement;

  itemPath.forEach((path, i) => {
    if (path === 'children') path = 'cnt';
    element = searchBase[path];
    searchBase = searchBase[path];
  });

  return element;
};

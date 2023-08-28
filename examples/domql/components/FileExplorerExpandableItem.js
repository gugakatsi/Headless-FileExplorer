import { WiderButton } from "@symbo.ls/ui";
import { FileExplorerCreatePrompt } from "./FileExplorerCreatePrompt";
import { FileExplorerEditPrompt } from "./FileExplorerEditPrompt";
import { EditableTitle } from "./FileExplorerFileItem";
import { FOLDER_C_STATE_DELETED, FOLDER_C_STATE_EXPANDED } from "../../../src/data/TreeStateOptions";
import { PlaygroundWiderButton } from "../../components/PlaygroundWiderButton";
import { TREEI_MODE_READ_ONLY } from "../../../src/data/TreeItemOptions";

export const FileExplorerExpandableItem = {
  extend: 'Flex',
  props: ({ state }) => {
    return {
      flexDirection: 'column',

      style: {
        display: state.cstate === FOLDER_C_STATE_DELETED ? 'none' : 'flex',

        position: 'relative',
        zIndex: 1000,

        'button': {
          display: 'none',
        },
        '&:hover button': {
          display: 'block',
        },
        '&:focus-within': {
          zIndex: 1200,
          '> article': {
            // transform: 'translate3d(0, 0, 0)',
            opacity: '1',
            visibility: 'visible',
            display: 'block',
          }
        },
      },
    }
  },

  heading: {
    extend: 'Flex',
    props: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',

      width: '100%',
      height: 'B2',

      // ':hover': {
      //   display: 'none',
      // },
    },

    createButton: {
      extend: FileExplorerCreatePrompt,
      props: (el, state) => {
        console.log('fmode', state.fileEditMode);
        return {
          onCreateClick: el.parent.parent.props.onCreateClick,

          style: {
            display: state.fileEditMode === TREEI_MODE_READ_ONLY ? 'none !important' : 'block',
          },

          icon: 'plus',

          width: 'B2',
          height: 'B2',

          zIndex: '999',

          color: '#818187',
          backgroundColor: 'transparent',
        }
      },
    },
    title: {
      extend: EditableTitle,
      props: ({ state }) => {
        return {
          color: state.cstate === FOLDER_C_STATE_EXPANDED ?  '#D7D7DA' : '#57575C',
        }
      }
    },
    divider: {
      props: {
        flex: '1',
      },
    },
    editDotsButton: {
      extend: FileExplorerEditPrompt,
      props: (el, state) => {
        return {
          onEditClick: el.parent.parent.props.onEditClick,

          display: state.fileEditMode === TREEI_MODE_READ_ONLY ? 'none !important' : 'block',

          width: 'B2',
          height: 'B2',

          zIndex: '999',

          color: '#57575C',
          backgroundColor: 'inherit',
        }
      },
    },
    expandArrowButton: {
      extend: PlaygroundWiderButton,
      props: ({ state, parent }) => {
        return {
          icon: state.cstate === FOLDER_C_STATE_EXPANDED ? 'arrowAngleUp' : 'arrowAngleDown',

          width: 'B2',
          height: 'B2',

          zIndex: '1300',

          color: '#57575C',
          backgroundColor: 'inherit',
        }
      },
      on: {
        click: (ev, el, state) => {
          const parent = el.parent.parent;
          if (parent.props.onExpandClick) parent.props.onExpandClick();
        }
      },
    },
  },

  virtualDiv: {
    props: {
      background: 'transparent',
      color: 'red',
      round: 'Z2',

      display: 'none',

      position: 'absolute',
      top: '0',
      left: '0',
      right: '0',
      bottom: '0',
      // transform: 'translate3d(0, -10px, 1px)',
      minWidth: 'F',
      maxHeight: 'H',
      transition: 'C',
      transitionProperty: 'visibility, transform, opacity',
      opacity: '0',
      overflow: 'hidden auto',
      visibility: 'hidden',
      boxSizing: 'border-box',
      cursor: 'default',
      zIndex: 888,

      height: '200px',
      width: '100%',

      style: {
        // backdropFilter: 'blur(3px)',
      },

      '@dark': { boxShadow: 'black .65, 0 10px 50px -10px' },
      '@light': { boxShadow: 'gray10, 0 10px 50px -10px' },
    },

    tag: 'article'
  },
};

// components

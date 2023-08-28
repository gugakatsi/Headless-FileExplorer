import { WiderButton } from "@symbo.ls/ui";
import { FileExplorerEditPrompt } from "./FileExplorerEditPrompt";
import {
  FILE_C_STATE_ACTIVE, FILE_C_STATE_DELETED,
  FILE_C_STATE_IDLE,
  FILE_STATE_IDLE,
  FILE_STATE_RENAME,
  FOLDER_STATE_RENAME
} from "../../../src/data/TreeStateOptions";
import {
  STANDART_FILE,
  STANDART_FOLDER
} from "../../../src/data/TreeItemOptions";

export const EditableTitle = {
  props: ({ state, props }) => {
    if (state.fstate === FILE_STATE_RENAME || state.fstate === FOLDER_STATE_RENAME) {
      return {
        ":empty::before": {
          "content": `"${props.placeholder || 'DEFAULT_PLACEHOLDER'}"`,
          "color": "gray10"
        },

        outline: "none",
        borderColor: 'white',
        borderStyle: 'solid',
        borderWidth: '0 0 1px',
        maxWidth: '100%',
        width: '100%',
        round: '0',

        // height: 'B',
        // padding: 'Z1 Z1 Z1 0',
        paddingTop: '12px',
        padding: '12px 0 0 0',

        fontSize: 'Y',
      }
    }

    return {
      color: '#57575C',

      fontSize: 'Y',

      alignSelf: state.cstate === FILE_C_STATE_ACTIVE ? 'flex-end' : 'center', // TODO change with states
    }
  },
    attr: ({ state }) => {
    return {
      contentEditable: state.fstate === FILE_STATE_RENAME || state.fstate === FOLDER_STATE_RENAME,
    }
  },
    text: ({ state }) => state.title,

    on: {
      click: (ev, el, state) => {
        if (
          state.type === STANDART_FILE &&
          state.fstate !== FILE_STATE_IDLE &&
          state.cstate !== FILE_C_STATE_IDLE
        ) return;

        const parent = el.parent.parent;
        if (parent.props.onTitleClick) parent.props.onTitleClick()
      },
      input: (ev, el, state) => {
        const parent = el.parent.parent;
        if (parent.props.onTitleChange) {
          parent.props.onTitleChange(ev, el, state);
          return;
        }
        state.update({ ['title-secondary']: ev.target.innerText })
      },
      blur: (ev, el, state) => {
        // TODO maybe
        const parent = el.parent.parent;
        if (!parent.props.onFinishTyping) return;
        parent.props.onFinishTyping();
      },
      keydown: (ev, el, state) => {
        // TODO maybe
        const parent = el.parent.parent;
        if (!parent.props.onFinishTyping) return;
        if (ev.key === 'Enter' || ev.keyCode === 13) {
          parent.props.onFinishTyping();
        }
      },
  }
}

export const FileExplorerFileItem = {
  props: ({ state }) => {
    return {
      style: {
        display: state.cstate === FILE_C_STATE_DELETED ? 'none' : 'block',
      }
    }
  },

  wrapper: {
    extend: 'Flex',
    props: {
      flexDirection: 'row',
      // alignItems: 'center',
      // justifyContent: 'center',

      width: '100%',
      height: 'B2',

      // ':hover': {
      //   display: 'none',
      // },

      style: {
        position: 'relative',

        'button': {
          display: 'none',
        },
        '&:hover button': {
          display: 'block'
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
    },
    activeIndicator: {
      props: ({ state }) => {
        return {
          backgroundColor: '#141416',

          height: 'B',
          width: 'W',

          margin: '0 Z1 0 0',

          display: state.cstate === FILE_C_STATE_ACTIVE ? 'block' : 'none',

          alignSelf: state.cstate === FILE_C_STATE_ACTIVE ? 'flex-end' : 'flex-start',
        }
      },
    },
    title: EditableTitle,
    divider: {
      props: {
        flex: '1',
      },
    },
    editDotsButton: {
      extend: FileExplorerEditPrompt,
      props: ({ props, parent, state }) => {
        return {
          onEditClick: parent.parent.props.onEditClick,

          display: state.fstate === FILE_STATE_RENAME ? 'none' : 'block',

          width: 'B2',
          height: 'B2',

          // zIndex: 777,

          color: '#57575C',
          backgroundColor: 'inherit',
        }
      },
    },

    virtualDiv: {
      props: {
        background: 'transparent',
        color: 'red',
        round: 'Z2',

        display: 'none',

        position: 'absolute',
        // top: '0',
        left: '0',
        right: '0',
        bottom: '-100',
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
  },
};

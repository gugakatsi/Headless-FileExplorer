import {
  EditFileOptions,
  EditFolderOptions
} from "../../../data";
import {
  PlaygroundWiderButton
} from "../../components/PlaygroundWiderButton";
import {
  STANDART_FOLDER,
  TREEI_MODE_DEFAULT
} from "../../../data/TreeItemOptions";

export const OnFocusDropdownParent = {
  props: {
    position: 'relative',
    zIndex: 999,
    style: {
      '&:focus-within': {
        zIndex: 1000,
        '> section': {
          transform: 'translate3d(0, 0, 0)',
          opacity: 1,
          visibility: 'visible'
        }
      }
    },
  }
}

export const FileExplorerEditPrompt = {
  extend: [PlaygroundWiderButton, OnFocusDropdownParent],

  props: {
    // theme: 'quinary',
    background: 'transparent',

    width: 'B2',
    height: 'B2',

    icon: 'threeDots',

    color: '#818187',
    backgroundColor: 'transparent',
  },

  Dropdown: {
    props: {
      top: '121%',
      left: '-150%',
    },

    DropdownHeader: null,

    ListInDropdown: {
      childExtend: {
        props: {
          style: {
            display: 'flex !important',
          },
          flexDirection: 'row',

          fontWeight: '400',
          icon: null,
          active: true,
          text: ({ state }) => state.title,
        },

        on: {
          click: (ev, el, s) => {
            const parent = el.parent.parent.parent.parent;
            if (parent.props.onEditClick) parent.props.onEditClick(
              s.type === STANDART_FOLDER ? EditFolderOptions.kv[s.title] : EditFileOptions.kv[s.title]
            );
          }
        }
      },

      $setStateCollection: ({ state }) => {
        const mode = state.fileEditMode || TREEI_MODE_DEFAULT;
        return state.type === STANDART_FOLDER ? EditFolderOptions.modes[mode] : EditFileOptions.modes[mode]
      }
    }
  }
}

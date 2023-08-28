import { OnFocusDropdownParent } from "./FileExplorerEditPrompt";
import { CreateFileOptions, EditFileOptions, EditFolderOptions } from "../../../src/data";
import { PlaygroundWiderButton } from "../../components/PlaygroundWiderButton";
import { STANDART_FOLDER, TREEI_MODE_DEFAULT } from "../../../src/data/TreeItemOptions";

export const FileExplorerCreatePrompt = {
  extend: [PlaygroundWiderButton, OnFocusDropdownParent],

  props: {
    // theme: 'quinary',
    background: 'transparent',

    width: 'B2',
    height: 'B2',

    icon: 'plus',

    color: '#818187',
    backgroundColor: 'transparent',
  },

  Dropdown: {
    props: {
      top: '121%'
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
          icon: {
            name: 'plus',
          },
          active: true,
          text: ({ state }) => state.title,
        },


        on: {
          click: (ev, el, s) => {
            const parent = el.parent.parent.parent.parent;
            if (parent.props.onCreateClick) parent.props.onCreateClick(CreateFileOptions.kv[s.title]);
          }
        }
      },

      $setStateCollection: ({ state }) => {
        const mode = state.fileEditMode || TREEI_MODE_DEFAULT;
        return CreateFileOptions.modes[mode];
      }
    }
  }
}

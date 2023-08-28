import {
  CommonField,
  InputField
} from "@symbo.ls/ui";
import {
  INPUT_C_STATE_HIDDEN,
  INPUT_C_STATE_LOCKED,
  INPUT_STATE_HIDDEN
} from "../../../src/data/TreeStateOptions";

const DEFAULT_PLACEHOLDER = "Type something";

const shouldBeHidden = (state) => state === INPUT_C_STATE_HIDDEN || state === INPUT_C_STATE_LOCKED;

export const FileExplorerInputItem = {
  tag: 'div',
  props: ({ props, state }) => {
    return {
      ":empty::before": {
        "content": `"${props.placeholder || DEFAULT_PLACEHOLDER}"`,
        "color": "gray10"
      },

      display: shouldBeHidden(state.cstate) ? 'none' : 'block',

      backgroundColor: state.componentState.cstate === 'IDLE' ? 'red' : 'transparent',

      outline: "none",
      borderColor: 'white',
      borderStyle: 'solid',
      borderWidth: '0 0 1px',
      maxWidth: '100%',
      round: '0',

      // height: 'B',
      padding: '0 0 10px 0',

      fontSize: 'Y',
    }
  },
  attr: {
    contentEditable: true,
  },
  on: {
    input: (ev, el, s) => {
      const parent = el;
      if (parent.props.onTitleChange) {
        parent.props.onTitleChange(ev, el, s);
        // return;
      }
      s.update({ ['title-secondary']: ev.target.innerText })
    },
    blur: (ev, el, s) => {
      const parent = el;
      if (!parent.props.onFinishTyping) return;
      parent.props.onFinishTyping();
    },
    keydown: (ev, el, s) => {
      const parent = el;
      if (!parent.props.onFinishTyping) return;
      if (ev.key === 'Enter' || ev.keyCode === 13) {
        ev.preventDefault();
        parent.props.onFinishTyping();
      }
    },
  },
  text: ({ props }) => props.title || '',
};

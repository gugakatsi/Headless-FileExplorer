import React, {useRef, useState} from 'react'
import {
  Box,
  Text,
  IconButton, Editable, EditablePreview, EditableInput, Input
} from '@chakra-ui/react'
import {
  AddIcon,
  ChevronDownIcon,
  SettingsIcon
} from "@chakra-ui/icons";
import {FEEditPrompt} from "./FEEditPrompt";
import {
  EditFileOptions,
  FILE_C_STATE_ACTIVE,
  FILE_STATE_IDLE,
  FILE_STATE_RENAME,
  FOLDER_STATE_RENAME
} from "headless-fileexplorer";

export const FEFile = (props) => {
  const {
    title,
    fstate,
    cstate,
    feID,
    // onEditClick,
    // onHeaderClick,
  } = props;

  const titleInputRef = useRef();
  const [secondaryValue, setSecondaryValue] = useState(title);
  // fstate === 'ACTIVE' - backgroundColor ->
  // fstate === 'RENAME' - Title -> Editable
  const fStateStyleMap = {
    [FILE_STATE_IDLE]: {
      parent: {
        color: 'black.500',
      },
      icon: {
        color: 'black.500',
      },
    },
    'ACTIVE': {
      parent: {
        color: 'white',
        bg: 'gray.500',
      },
      icon: {
        color: 'white',
      },
    },
    [FILE_STATE_RENAME]: {
      parent: {
        bg: 'gray.500',
      },
      icon: {
        color: 'white',
      },
    },
    DEFAULT: {},
  };

  const cStateStyleMap = {
    [FILE_C_STATE_ACTIVE]: {
      parent: {
        color: 'white',
        bg: 'gray.500',
      },
      icon: {
        color: 'white',
      },
    },
    DEFAULT: {},
  };

  const stateStyleMap = {
    'fstate': fStateStyleMap,
    'cstate': cStateStyleMap,
    DEFAULT: {},
  };

  const getStyleForState = (stateType = 'fstate', state) => {
    const stateMap =  stateStyleMap[stateType];

    if (!stateMap) return stateStyleMap.DEFAULT;

    return stateMap[state] || stateMap.DEFAULT;
  }

  const isTitleEditable = (
    fstate === FILE_STATE_RENAME
  );

  const onEditClick = (option) => {
    if (props.onEditClick) props.onEditClick(props, option)
  }

  const onSubmit = (ev) => {
    if (props.onRename) props.onRename(ev, props, secondaryValue);
  };

  const onBlur = (ev) => {
    onSubmit(ev);
  }

  const onKeydown = (ev) => {
    if (ev.key === 'Enter' || ev.keyCode === 13) {
      onSubmit(ev);
    }
  }

  const onTitleChange = (event) => {
    if (fstate !== FILE_STATE_RENAME) return;
    setSecondaryValue(event.target.value)
  }

  const onHeaderClick = () => {
    if (props.onHeaderClick) props.onHeaderClick(props);
  }

  return(
    <Box
      onClick={onHeaderClick}
      display={'flex'}
      flexDirection={'row'}
      alignItems={'center'}
      { ...getStyleForState('fstate', fstate).parent }
      { ...getStyleForState('cstate', cstate).parent }
    >
      {
        isTitleEditable ?
          <Input
            autoFocus
            maxWidth={'100%'}
            value={secondaryValue}
            placeholder={
              title || 'INPUT PLACEHOLDER'
            }
            onChange={onTitleChange}
            onBlur={onBlur}
            onKeyDown={onKeydown}
          />
          :
          <Text>
            {
              title
            }
          </Text>
      }
      <Box
        flex={1}
      />
      <FEEditPrompt
        iconStyle={{
          ...getStyleForState('fstate', fstate).icon,
          ...getStyleForState('cstate', cstate).icon
        }}
        onOptionClick={onEditClick}
        options={
          EditFileOptions.array
        }
      />
    </Box>
  )
}

FEFile.defaultProps = {
  fstate: 'IDLE',
  cstate: 'IDLE',
}

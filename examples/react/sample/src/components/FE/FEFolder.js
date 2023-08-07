import React, {useEffect, useRef, useState} from 'react'
import {
  Box,
  Text,
  Editable,
  IconButton,
  EditableInput,
  EditablePreview, Input
} from '@chakra-ui/react'
import {
  AddIcon,
  ChevronDownIcon,
  SettingsIcon
} from "@chakra-ui/icons";

import {
  FOLDER_STATE_IDLE,
  FOLDER_C_STATE_IDLE,
  FILE_STATE_IDLE,
  FILE_C_STATE_IDLE,
  FOLDER_STATE_RENAME,
  FOLDER_C_STATE_EXPANDED,

  EditFolderOptions,
  CreateFileOptions,
} from "headless-fileexplorer";

import { FECreatePrompt } from "./FECreatePrompt";
import { FEEditPrompt } from "./FEEditPrompt";

export const FEFolder = (props) => {
  const {
    title,
    fstate,
    cstate,
    feID,
    // onArrowClick,
    // onDotsClick,
    // // onPlusClick,
    // onEditClick,
    // onCreateClick,
  } = props;

  const titleInputRef = useRef();
  const [secondaryValue, setSecondaryValue] = useState(title);

  // fstate === 'ACTIVE' - backgroundColor ->
  // fstate === 'RENAME' - Title -> Editable
  const fStateStyleMap = {
    [FOLDER_STATE_IDLE]: {
      header: {
        color: 'black.500',
      },
      icon: {
        color: 'black.500',
      },
    },
    ['ACTIVE']: {
      header: {
        color: 'white',
        bg: 'gray.500',
      },
      icon: {
        color: 'white',
      },
    },
    [FOLDER_STATE_RENAME]: {
      header: {
        bg: 'gray.500',
      },
      icon: {
        color: 'white',
      },
    },
    DEFAULT: {},
  };

  const cStateStyleMap = {
    [FOLDER_C_STATE_IDLE]: {},
    [FOLDER_C_STATE_EXPANDED]: {
      header: {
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
    fstate === FOLDER_STATE_RENAME
  );

  const onArrowClick = () => {
    if (props.onArrowClick) props.onArrowClick(props);
  }

  const onEditClick = (option) => {
    if (props.onEditClick) props.onEditClick(props, option)
  }

  const onCreateClick = (option) => {
    if (props.onCreateClick) props.onCreateClick(props, option)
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
    if (fstate !== FOLDER_STATE_RENAME) return;
    setSecondaryValue(event.target.value)
  }

  useEffect(() => {
    // if (
    //   fstate === FOLDER_STATE_RENAME
    // ) {
    //   console.log('Input', titleInputRef.current.focus);
    //   setTimeout(() => {
    //     titleInputRef.current.focus();
    //   }, 100)
    // }
  }, [fstate])

  return(
    <Box
      display={'flex'}
      flexDirection={'column'}
      minHeight={'45px'}
      overflow={'visible'}
    >
      <Box
        display={'flex'}
        flexDirection={'row'}
        alignItems={'center'}
        { ...getStyleForState('fstate', fstate).header }
        { ...getStyleForState('cstate', fstate).header }
      >
        <FECreatePrompt
          onOptionClick={onCreateClick}
          options={
            CreateFileOptions.array
          }
          iconStyle={{
            ...getStyleForState('fstate', fstate).icon,
            ...getStyleForState('cstate', fstate).icon,
          }}
        />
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
          onOptionClick={onEditClick}
          options={
            EditFolderOptions.array
          }
          iconStyle={{
            ...getStyleForState('fstate', fstate).icon,
            ...getStyleForState('cstate', fstate).icon,
          }}
        />
        <IconButton
          onClick={onArrowClick}
          colorScheme={'#000'}
          aria-label={'Search database'}
          icon={<ChevronDownIcon />}
          { ...getStyleForState('fstate', fstate).icon }
        />
      </Box>
      {
        cstate === FOLDER_C_STATE_EXPANDED ? props.children : null
      }
    </Box>
  )
}

FEFolder.defaultProps = {
  fstate: 'IDLE',
  cstate: 'IDLE',
}

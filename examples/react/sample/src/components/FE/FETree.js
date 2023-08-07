import React, {useEffect, useRef, useState} from 'react'
import {Box, Button, useToast} from "@chakra-ui/react";

import {
  FOLDER_STATE_IDLE,
  FOLDER_C_STATE_IDLE,
  FILE_STATE_IDLE,
  FILE_C_STATE_IDLE,
  TE_TREE_UPDATED,
  STANDART_FOLDER,
  STANDART_FILE,
  TE_ITEM_TOGGLED,
  TE_ITEM_CREATED,
  EditFolderOptions,
  EFO_RENAME,
  EFO_DELETE,
  CreateFileOptions,
  CFO_NEW_FOLDER,
  TE_ITEM_DELETED,
  TE_INPUT_CREATED,
  CFO_NEW_FILE,
  TE_ITEM_COPIED,
  TE_ITEM_PASTED_WITHOUT_KEYBOARD,
  TE_ITEM_RENAMED,
  TE_TREE_ITEM_DELETE,

  withItemPaths, FOLDER_STATE_DELETED, FILE_STATE_DELETED, EditFileOptions, EFO_COPY, EFO_PASTE,
} from "headless-fileexplorer";

import { FEUtils } from 'headless-fileexplorer'

import FileExploreApi from "headless-fileexplorer/apis/FileExploreApi";

import { FEFolder } from "./FEFolder";
import { FEFile } from "./FEFile";
import {FEInput} from "./FEInput";
import {PlusSquareIcon} from "@chakra-ui/icons";

export const FETree = (props) => {
  const {
    onTreeUpdate,
  } = props;

  const toast = useToast()

  const [feTree, setFeTree] = useState(withItemPaths([
    {
      title: 'SCRIPTS',
      type: STANDART_FOLDER,
      cstate: FOLDER_C_STATE_IDLE,
      fstate: FOLDER_STATE_IDLE,
      children: [
        {
          type: STANDART_FILE,
          title: 'index.js',
          fstate: FILE_STATE_IDLE,
          cstate: FILE_C_STATE_IDLE,
          payload: 'wind',
        },
        {
          type: STANDART_FILE,
          title: 'sample.js',
          fstate: FILE_STATE_IDLE,
          cstate: FILE_C_STATE_IDLE,
          payload: '',
        },
        {
          type: STANDART_FILE,
          title: 'index.html',
          fstate: FILE_STATE_IDLE,
          cstate: FILE_C_STATE_IDLE,
          payload: '',
        }
      ],
    },
    {
      type: STANDART_FOLDER,
      title: 'CODES?',
      cstate: FOLDER_C_STATE_IDLE,
      fstate: FOLDER_STATE_IDLE,
      children: [
        {
          type: STANDART_FILE,
          title: 'hello.js',
          fstate: FILE_STATE_IDLE,
          cstate: FILE_C_STATE_IDLE,
          payload: 'https://cdn.pixabay.com/photo/2015/04/23/22/00/tree-736885_1280.jpg',
          payloadType: 'image',
        },
        {
          type: STANDART_FILE,
          title: 'index.html',
          fstate: FILE_STATE_IDLE,
          cstate: FILE_C_STATE_IDLE,
          payload: '',
        }
      ],
    }
  ]));
  const [activeFeTree, setActiveFeTree] = useState({ activeFiles: [], activeFolders: [] });

  const feEventHandler = {
    [TE_TREE_UPDATED]: {
      default: (event, eventData) => {
        const { tree, activeFileTree } = event;
        console.log('Tree', tree);
        // setFeTree(tree);
        // setActiveFeTree(activeFileTree);
        // if (onTreeUpdate) onTreeUpdate(event, eventData);
      }
    },
    [TE_ITEM_COPIED]: {
      default: () => {
        toast({
          title: 'Copied',
          description: "Content <type> copied to your clipboard",
          status: 'success',
          duration: 900,
          isClosable: true,
        })
      },
    },
    ...FEUtils.MultiKeyValue(
      [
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
          const { tree, activeFileTree } = event;

          setFeTree(withItemPaths(tree));
          setActiveFeTree(activeFileTree);

          if (onTreeUpdate) onTreeUpdate(event, eventData);
        }
      },
    )
  };

  const feExplorer = useState(new FileExploreApi(
    {},
    {
      initialData: {
        fileTree: feTree,
        activeFileTree: activeFeTree || { activeFiles: [], activeFolders: [] },
      },
      props: {
        clipboardProvider: navigator.clipboard,
        eventHandler: feEventHandler,
      }
    }
  ))

  const onFolderArrowClick = (folder) => {
    feExplorer[0].fileApi.toggleItem(folder.itemPath)
  };

  const onFolderEditClick = (folder, optionClicked) => {
    const optionKey = EditFolderOptions.kv[optionClicked.title];

    if (optionKey === EFO_RENAME) {
      feExplorer[0].fileApi.rename(folder.itemPath)
    } else if (optionKey === EFO_DELETE) {
      feExplorer[0].fileApi.delete(folder.itemPath)
    }
  };

  const onFolderPlusClick = (folder, optionClicked) => {
    const optionKey = CreateFileOptions.kv[optionClicked.title];
    feExplorer[0].fileApi.create(optionKey, [...folder.itemPath, 'children']);
  };

  const onFileEditClick = (file, optionClicked) => {
    const optionKey = EditFileOptions.kv[optionClicked.title];

    if (optionKey === EFO_RENAME) {
      feExplorer[0].fileApi.rename(file.itemPath)
    } else if (optionKey === EFO_DELETE) {
      feExplorer[0].fileApi.delete(file.itemPath)
    } else if (optionKey === EFO_COPY) {
      feExplorer[0].fileApi.copy(
        file.itemPath,
      )
    } else if (optionKey === EFO_PASTE) {
      feExplorer[0].fileApi.paste(
        file.itemPath,
        null,
        null
      )
    }
  };

  const onFileHeaderClick = (file) => {
    feExplorer[0].fileApi.toggleItem(file.itemPath);
  };

  // renames
  const onFolderRename = (ev, folder, value) => {
    feExplorer[0].fileApi.CALLBACKS['RENAME'].finishTyping(
      {
        ...folder,
        title: value,
      }
    )
  }

  const onFileRename = (ev, file, value) => {
    feExplorer[0].fileApi.CALLBACKS['RENAME'].finishTyping(
      {
        ...file,
        title: value,
      }
    )
  }

  const onCreateTopFolderClick = () => {
    // TODO top level folder / file creation
    feExplorer[0].fileApi.create(CFO_NEW_FOLDER, []);
  };

  const isFolderAndExists = (item) => (
    item.type === STANDART_FOLDER &&
    item.fstate !== FOLDER_STATE_DELETED
  )

  const isFileAndExists = (item) => (
    item.type === STANDART_FILE &&
    item.fstate !== FILE_STATE_DELETED
  )

  const renderFolderChildren = (item, i) => {
    if (item.type === CFO_NEW_FOLDER || item.type === CFO_NEW_FILE) {
      return(
        <FEInput
          { ...item }
          title={item.title}
          onSubmit={(event, item, value) => {
            feExplorer[0].fileApi.CALLBACKS['CREATE'].finishTyping({
              ...item,
              title: value
            })
          }}
        />
      )
    }

    if (
      isFolderAndExists(item)
    ) {
      return(
        <FEFolder
          key={item.title}
          onRename={onFolderRename}
          onArrowClick={onFolderArrowClick}
          onEditClick={onFolderEditClick}
          onCreateClick={onFolderPlusClick}
          title={item.title}
          { ...item }
        >
          {
            item.children.map((item, i) => {
              return renderFolderChildren(item)
            })
          }
        </FEFolder>
      )
    }

    if (
      isFileAndExists(item)
    ) {
      return(
        <FEFile
          onRename={onFileRename}
          onHeaderClick={onFileHeaderClick}
          onEditClick={onFileEditClick}
          key={item.title}
          { ...item }
        />
      )
    }
  }

  return(
    <Box
      display={'flex'}
      flexDirection={'column'}
      width={'15%'}
      height={'100%'}
    >
      <Button
        onClick={onCreateTopFolderClick}
        leftIcon={<PlusSquareIcon />}
        colorScheme='teal'
        variant='solid'
      >
        New Folder
      </Button>
      {
        feTree.map((folder, i) => {
          if (isFolderAndExists(folder)) {
            return(
              <FEFolder
                key={folder.title}
                onRename={onFolderRename}
                onArrowClick={onFolderArrowClick}
                onEditClick={onFolderEditClick}
                onCreateClick={onFolderPlusClick}
                title={folder.title}
                { ...folder }
              >
                {
                  folder.children.map((item, i) => {
                    return renderFolderChildren(item)
                  })
                }
              </FEFolder>
            )
          }
        })
      }
    </Box>
  )
}

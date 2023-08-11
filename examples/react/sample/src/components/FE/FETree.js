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
import {FECreateTopItemButton} from "./FECreateTopItemButton";

export const FETree = (props) => {
  const {
    onTreeUpdate,
    feExplorer,

    feTree,
    setFeTree,
    activeFeTree,
    setActiveFeTree,
  } = props;

  const onFolderArrowClick = (folder) => {
    console.log('FOLDER', folder)
    feExplorer.fileApi.toggleItem(folder.id)
  };

  const onFolderEditClick = (folder, optionClicked) => {
    const optionKey = EditFolderOptions.kv[optionClicked.title];

    if (optionKey === EFO_RENAME) {
      feExplorer.fileApi.rename(folder.id)
    } else if (optionKey === EFO_DELETE) {
      feExplorer.fileApi.delete(folder.id)
    }
  };

  const onFolderPlusClick = (folder, optionClicked) => {
    const optionKey = CreateFileOptions.kv[optionClicked.title];
    // FIXME
    feExplorer.fileApi.create(optionKey, folder.id, {
      newItemPathOverride: [...folder.itemPath, 'children'],
    });
  };

  const onFileEditClick = (file, optionClicked) => {
    const optionKey = EditFileOptions.kv[optionClicked.title];

    // FIXME api - take file/folder directly not ID or Path
    if (optionKey === EFO_RENAME) {
      feExplorer.fileApi.rename(file.id)
    } else if (optionKey === EFO_DELETE) {
      feExplorer.fileApi.delete(file.id)
    } else if (optionKey === EFO_COPY) {
      feExplorer.fileApi.copy(
        file.id,
      )
    } else if (optionKey === EFO_PASTE) {
      feExplorer.fileApi.paste(
        file.id,
        null,
        null
      )
    }
  };

  const onFileHeaderClick = (file) => {
    feExplorer.fileApi.toggleItem(file.id);
  };

  // renames
  const onFolderRename = (ev, folder, value) => {
    feExplorer.fileApi.CALLBACKS['RENAME'].finishTyping(
      {
        ...folder,
        title: value,
      }
    )
  }

  const onFileRename = (ev, file, value) => {
    feExplorer.fileApi.CALLBACKS['RENAME'].finishTyping(
      {
        ...file,
        title: value,
      }
    )
  }

  const onCreateTopFolderClick = (optionClicked) => {
    const optionKey = CreateFileOptions.kv[optionClicked.title];
    feExplorer.fileApi.create(optionKey, null, {
      newItemPathOverride: [ `${feTree.length}` ],
    });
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
            alert('create XYZ');
            feExplorer.fileApi.CALLBACKS['CREATE'].finishTyping({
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
      <FECreateTopItemButton
        onCreateClick={onCreateTopFolderClick}
      />
      {
        feTree.map((item, i) => {
          return renderFolderChildren(item)
        })
      }
    </Box>
  )
}

import {useRef, useState} from "react";

import {Box, Button, ButtonGroup, useToast} from '@chakra-ui/react'

import { FETree } from "./components/FE/FETree";
import { FileNavigation } from "./components/StandartNavigation/FileNavigation";

import FileExploreApi from "headless-fileexplorer/lib/apis/FileExploreApi";
import {
  FILE_C_STATE_IDLE,
  FILE_STATE_IDLE,
  FOLDER_C_STATE_IDLE,
  FOLDER_STATE_IDLE,
  STANDART_FILE,
  STANDART_FOLDER,
  TE_INPUT_CREATED,
  TE_ITEM_COPIED,
  TE_ITEM_CREATED,
  TE_ITEM_DELETED,
  TE_ITEM_PASTED,
  TE_ITEM_PASTED_WITHOUT_KEYBOARD,
  TE_ITEM_RENAMED,
  TE_ITEM_TOGGLED,
  TE_TREE_ITEM_DELETE,
  TE_TREE_ITEM_SORT,
  TE_TREE_UPDATED,

  withItemPaths
} from "headless-fileexplorer";

import { FEUtils } from 'headless-fileexplorer'

function App() {
  const [navigationFiles, setNavigationFiles] = useState([]);

  const toast = useToast();

  const feEventHandler = FEUtils.mergeMaps(
    new Map([
      [
        TE_TREE_UPDATED,
        {
          default: (event, eventData) => {
            const { tree, activeTree } = event;
            console.log('Tree', tree, 'activeTree', activeTree);
            // setFeTree(tree);
            // setActiveFeTree(activeFileTree);
            // if (onTreeUpdate) onTreeUpdate(event, eventData);
          }
        }
      ],
      [
        TE_ITEM_COPIED,
        {
          default: () => {
            toast({
              title: 'Copied',
              description: "Content <type> copied to your clipboard",
              status: 'success',
              duration: 900,
              isClosable: true,
            })
          },
        }
      ]
    ]),
    FEUtils.MultiKeyMapValue(
      [
        'TE_TREE_ITEM_DELETE',
        'TE_TREE_ITEM_SORT',
        TE_TREE_ITEM_SORT,
        TE_ITEM_PASTED,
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
          const { tree, activeTree } = event;

          setFeTree(withItemPaths(tree, [], { generateIds: false }));
          setActiveFeTree(activeTree);

          onFeTreeUpdate(event, eventData);
        }
      },
    ),
  )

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

  const feApi = useState(new FileExploreApi(
    {
      initialData: {
        tree: feTree,
        activeTree: activeFeTree || { activeFiles: [], activeFolders: [] },
      },
      props: {
        clipboardProvider: navigator.clipboard,
        eventHandler: feEventHandler,
      }
    }
  ))

  const updateNavigationState = (event, eventData) => {
    const { tree, activeTree } = event;
    setNavigationFiles(activeTree.get('ActiveItems'))
  }

  const onFeTreeUpdate = (event, eventData) => {
    updateNavigationState(event, eventData);
  }

  const closeNavigationTab = (file) => {
    feApi[0].fileApi.toggleItem(file.id);
  };

  const onNavigationTabContentChange = (file, newContent) => {
    feApi[0].fileApi.paste(file.id, newContent);
  };

  return (
    <Box
      width={'100%'}
      height={'100%'}
      // bg={'pink'}
    >
      <Box
        height={'100%'}
        display={'flex'}
        flexDirection={'row'}
      >
        <FETree
          feTree={feTree}
          setFeTree={setFeTree}
          activeFeTree={activeFeTree}
          setActiveFeTree={setActiveFeTree}
          feExplorer={feApi[0]}
          onTreeUpdate={onFeTreeUpdate}
        />
        <FileNavigation
          closeNavigationTab={closeNavigationTab}
          onNavigationTabContentChange={onNavigationTabContentChange}
          displayStyle={'COLUMN'}
          files={navigationFiles}
        />
      </Box>
    </Box>
  );
}

export default App;

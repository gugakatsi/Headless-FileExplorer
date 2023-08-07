import { useState } from "react";

import { Box, Button, ButtonGroup } from '@chakra-ui/react'

import { FETree } from "./components/FE/FETree";
import { FileNavigation } from "./components/StandartNavigation/FileNavigation";

function App() {
  const [navigationFiles, setNavigationFiles] = useState([]);

  const updateNavigationState = (event, eventData) => {
    const { tree, activeFileTree } = event;
    setNavigationFiles(activeFileTree.activeFiles)
  }

  const onFeTreeUpdate = (event, eventData) => {
    updateNavigationState(event, eventData);
  }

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
          onTreeUpdate={onFeTreeUpdate}
        />
        <FileNavigation
          displayStyle={'COLUMN'}
          files={navigationFiles}
        />
      </Box>
    </Box>
  );
}

export default App;

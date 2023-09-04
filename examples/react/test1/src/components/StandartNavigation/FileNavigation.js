import React from 'react';
import {Box} from "@chakra-ui/react";
import {StandartNavigationPreview} from "./StandartNavigationPreview";

const DEFAULT_GRID_MODE = 'SQUARE';
const DEFAULT_MAX_COLUMN_GRIDS = 2;
const DEFAULT_MAX_SQUARE_GRIDS = 4;

const GRID_MODE_PROP_MAP = {
  'COLUMN': {
    parent: (gridItems) => {
      return {
        display: 'grid',
        gridAutoFlow: 'column',
        gridAutoColumns: gridItems.length > 2 ? '33%' : '50%',

        overflowX: 'auto',

        gap: '0',
      }
    },
    child: () => {
      return {
        width: '100%',
        height: '100%',
      }
    },
  },
  'SQUARE': {
    parent: (gridItems) => {
      return {
        // columns: 'repeat(2, 49%)',
        display: 'grid',
        gridTemplateColumns: gridItems.length === 1 ? 'repeat(2, 100%)' : 'repeat(2, 50%)',
        gridAutoRows: gridItems.length > 2 ? '50%' : '100%',

        gap: '0',

        overflowY: 'auto',
      }
    },
    child: () => {
      return {
        width: '100%',
        height: '100%',
      }
    },
  },
};

export const FileNavigation = (props) => {
  const {
    files,
    displayStyle,

    closeNavigationTab,
    onNavigationTabContentChange,
  } = props;

  const parentStyle =  GRID_MODE_PROP_MAP[displayStyle || 'SQUARE'].parent(files);
  const childStyle = GRID_MODE_PROP_MAP[displayStyle || 'SQUARE'].child(files);

  return(
    <Box
      width={'100%'}
      height={'100%'}
      { ...parentStyle }
    >
      {
        files.map((f, i) => {
          return(
            <StandartNavigationPreview
              onClose={closeNavigationTab}
              onContentChange={onNavigationTabContentChange}
              containerStyle={childStyle}
              feItem={f}
              payload={f.payload}
              payloadType={f.payloadType}
            />
          )
        })
      }
    </Box>
  )
}

FileNavigation.defaultProps = {
  files: [],
  displayStyle: 'SQUARE'
}

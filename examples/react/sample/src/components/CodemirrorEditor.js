import React from 'react'

import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { Box } from "@chakra-ui/react";


export const CodemirrorEditor = (props) => {
  const {
    instanceRef,
    codePayload,
  } = props;

  const onChange = React.useCallback((value, viewUpdate) => {
    console.log('value:', value);
  }, []);

  return (
    <Box
      width={'100%'}
      height={'100%'}
      bg={'pink'}
    >
      <CodeMirror
        ref={instanceRef}
        value="console.log('hello world!');"
        extensions={[javascript({ jsx: true })]}
        onChange={onChange}
        style={{
          height: '100% !important',
          background: 'pink'
        }}
        height={'100%'}
      />
    </Box>
  );
}

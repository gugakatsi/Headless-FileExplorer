import React from 'react'

import CodeMirror from '@uiw/react-codemirror';
import { javascript } from '@codemirror/lang-javascript';
import { Box } from "@chakra-ui/react";


export const CodemirrorEditor = (props) => {
  const {
    instanceRef,
    codePayload,

    onCodeChange,
  } = props;

  const onChange = React.useCallback((value, viewUpdate) => {
    onCodeChange(value);
  }, []);

  const { code } = codePayload;

  return (
    <Box
      width={'100%'}
      height={'100%'}
      bg={'pink'}
    >
      <CodeMirror
        ref={instanceRef}
        value={code}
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

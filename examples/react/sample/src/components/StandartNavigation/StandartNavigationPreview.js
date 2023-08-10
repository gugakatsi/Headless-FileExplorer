import React, {useRef} from 'react'

import {Box, Tab} from "@chakra-ui/react";

import { StandartNavigationTabHeader } from "./StandartNavigationTabHeader";
import { CodemirrorEditor } from "../CodemirrorEditor";
import { SimpleImagePreview } from "../SimpleImagePreview";

export const StandartNavigationPreview = (props) => {
  const {
    feItem,

    containerStyle,

    onClose,
    onContentChange,
  } = props;

  const {
    payload,
    payloadType,
  } = feItem;

  const codemirrorInstance = useRef()

  const onHeaderClick = (event) => {
    // TODO focus codemirror input
    console.log('codemirror ref', codemirrorInstance.current);
  }

  const onHeaderCloseClick = (event) => {
    event.stopPropagation();
    if (!onClose) return;
    onClose(feItem)
  }

  const onContentChangeWrapper = (newContent) => {
    if (onContentChange) onContentChange(feItem, newContent)
  }

  const renderPreview = () => {
    if (payloadType === 'code') {
      return(
        <CodemirrorEditor
          instanceRef={codemirrorInstance}
          codePayload={{
            code: payload,
          }}
          onCodeChange={onContentChangeWrapper}
        />
      )
    } else if (payloadType === 'image') {
      // TODO wrap with `content changer`
      return(
        <SimpleImagePreview
          imagePayload={{
            url: payload,
          }}
        />
      )
    }

    return (
      <CodemirrorEditor
        instanceRef={codemirrorInstance}
        codePayload={{
          code: payload,
        }}
        onCodeChange={onContentChangeWrapper}
      />
    );
  };

  return(
    <Box
      width={'100%'}
      height={'100%'}
      bg={'pink'}
      { ...containerStyle }
    >
      <StandartNavigationTabHeader
        title={feItem.title}
        onHeaderClick={onHeaderClick}
        onHeaderCloseClick={onHeaderCloseClick}
      />
      <Box
        overflow={'auto'}
        maxHeight={'87%'}
        width={'100%'}
      >
        {
          renderPreview()
        }
      </Box>
    </Box>
  )
}

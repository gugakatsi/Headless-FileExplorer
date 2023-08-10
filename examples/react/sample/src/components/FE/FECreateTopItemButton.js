import React from 'react'
import {
  FECreatePrompt
} from "./FECreatePrompt";
import {
  CreateFileOptions
} from "headless-fileexplorer";
import {Button} from "@chakra-ui/react";
import {PlusSquareIcon} from "@chakra-ui/icons";

export const FECreateTopItemButton = (props) => {
  const {
    onCreateClick
  } = props;

  return(
    <FECreatePrompt
      TriggerComponent={(props) => {
        return(
          <Button
            leftIcon={<PlusSquareIcon />}
            colorScheme='teal'
            variant='solid'
            { ...props }
          >
            New File/Folder
          </Button>
        )
      }}
      onOptionClick={onCreateClick}
      options={
        CreateFileOptions.array
      }
      iconStyle={{}}
    />
  )
}

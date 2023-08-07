import React from 'react';
import {
  IconButton,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverCloseButton,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
  useDisclosure
} from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";

import { FEPromptOptions } from "./FEPromptOptions";

export const FECreatePrompt = (props) => {
  const {
    iconStyle,
    options,
    onOptionClick,
  } = props;

  const { onOpen, onClose, isOpen } = useDisclosure()

  const onOptionClickWrapper = (optionClicked) => {
    onOptionClick(optionClicked);
    onClose();
  }

  return(
    <Popover
      isOpen={isOpen}
      onOpen={onOpen}
      onClose={onClose}
    >
      <PopoverTrigger>
        <IconButton
          colorScheme={'inherit'}
          aria-label={'Search database'}
          icon={<AddIcon />}
          { ...iconStyle }
        />
      </PopoverTrigger>
      <PopoverContent>
        <PopoverArrow />
        <PopoverCloseButton />
        <PopoverHeader>Confirmation!</PopoverHeader>
        <PopoverBody>
          <FEPromptOptions
            onOptionClick={onOptionClickWrapper}
            options={options}
          />
        </PopoverBody>
      </PopoverContent>
    </Popover>
  )
};

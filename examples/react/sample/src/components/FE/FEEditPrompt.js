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

import { SettingsIcon } from "@chakra-ui/icons";
import { FEPromptOptions } from "./FEPromptOptions";

export const FEEditPrompt = (props) => {
  const {
    iconStyle,
    options,
    onOptionClick,
  } = props;

  const { onOpen, onToggle, onClose, isOpen } = useDisclosure()

  const onToggleWrapper = (event) => {
    event.stopPropagation();
    onToggle();
  }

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
          onClick={onToggleWrapper}
          colorScheme={'inherit'}
          aria-label={'Search database'}
          icon={<SettingsIcon />}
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

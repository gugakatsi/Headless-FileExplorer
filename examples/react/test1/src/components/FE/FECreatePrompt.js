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
import {AddIcon, SettingsIcon} from "@chakra-ui/icons";

import { FEPromptOptions } from "./FEPromptOptions";

export const FECreatePrompt = (props) => {
  const {
    iconStyle,
    options,
    onOptionClick,

    TriggerComponent,
  } = props;

  const { onOpen, onClose, isOpen, onToggle } = useDisclosure()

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
        <>
          {
            TriggerComponent ?
              TriggerComponent({
                onClick: onToggleWrapper,
              })
              :
              <IconButton
                onClick={onToggleWrapper}
                colorScheme={'inherit'}
                aria-label={'Search database'}
                icon={<AddIcon />}
                { ...iconStyle }
              />
          }
        </>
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

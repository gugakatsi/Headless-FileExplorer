import React from 'react'

import {
  Box,
  Button,
} from "@chakra-ui/react";

export const FEPromptOptions = (props) => {
  const {
    options,
  } = props;

  const Option = (props) => {
    const {
      title,
    } = props;

    const onOptClick = (event) => {
      console.log('props', props);
      event.stopPropagation();

      const { onOptionClick } = props;
      if (!onOptionClick) return;
      onOptionClick(props)
    }

    return(
      <Button
        onClick={onOptClick}
        leftIcon={props.icon}
      >
        {
          title
        }
      </Button>
    )
  };

  return(
    <Box
      display={'flex'}
      flexDirection={'column'}
    >
      {
        options.map((option, i) => {
          return(
            <Option
              key={
                `${option.title}-${i}`
              }
              { ...option }
              onOptionClick={props.onOptionClick}
            />
          )
        })
      }
    </Box>
  )
};

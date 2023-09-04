import React from 'react'

import { Text, Box, IconButton } from "@chakra-ui/react";
import { CloseIcon } from "@chakra-ui/icons";

export const StandartNavigationTabHeader = (props) => {
  const {
    title,
    onHeaderCloseClick,
    onHeaderClick
  } = props;

  return(
    <Box
      onClick={onHeaderClick}
      display={'flex'}
      flexDirection={'row'}
      alignItems={'center'}
      justifyContent={'space-between'}

      borderBottom={'1px solid black'}

      height={'45px'}
      width={'100%'}
    >
      <Text>
        {
          title
        }
      </Text>
      <IconButton
        onClick={onHeaderCloseClick}
        color={'black'}
        colorScheme={'inherit'}
        aria-label={'Search database'}
        icon={<CloseIcon />}
      />
    </Box>
  )
}

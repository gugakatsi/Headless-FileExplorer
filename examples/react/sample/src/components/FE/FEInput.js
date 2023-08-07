import React, {useState} from 'react';

import { Input } from '@chakra-ui/react'

export const FEInput = (props) => {
  const {
    value,
    title,
  } = props;

  const [secondaryValue, setSecondaryValue] = useState(value)

  const onSubmit = (ev) => {
    if (props.onSubmit) props.onSubmit(ev, props, secondaryValue);
  };

  const onBlur = (ev) => {
    onSubmit(ev);
  }

  const onKeydown = (ev) => {
    if (ev.key === 'Enter' || ev.keyCode === 13) {
      onSubmit(ev);
    }
  }

  const onInputChange = (event) => setSecondaryValue(event.target.value);

  return(
    <Input
      autoFocus
      maxWidth={'100%'}
      value={secondaryValue}
      placeholder={
        title || 'INPUT PLACEHOLDER'
      }
      onChange={onInputChange}
      onBlur={onBlur}
      onKeyDown={onKeydown}
    />
  )
}

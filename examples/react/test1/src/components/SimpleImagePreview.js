import React from 'react'

export const SimpleImagePreview = (props) => {
  const {
    imagePayload
  } = props;

  const { url } = imagePayload;

  return(
    <img
      src={url}
      width="100%"
      style={{ margin: "2px" }}
      alt=""
    />
  )
}

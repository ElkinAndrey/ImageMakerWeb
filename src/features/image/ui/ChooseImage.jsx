import React from "react";

function ChooseImage({ setFile = (_) => _ }) {
  return <input type="file" accept="image/*" onChange={setFile} />;
}

export default ChooseImage;

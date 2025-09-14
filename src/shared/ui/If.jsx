import React from "react";

function If({ value, children = null, otherwise = null }) {
  if (value) return <>{children}</>;
  return otherwise;
}

export default If;

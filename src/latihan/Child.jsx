import React from "react";
import GrandChild from "./GrandChild";

// Component Child: tidak perlu props lagi
function Child() {
  return (
    <div className="p-10 bg-blue-200">
      <GrandChild />
    </div>
  );
}

export default Child;
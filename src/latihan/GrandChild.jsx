import React from "react";
import GreatGrandChild from "./GreatGrandChild";

// Component GrandChild: tidak perlu props lagi
function GrandChild() {
  return (
    <div className="p-10 bg-green-200">
      <GreatGrandChild />
    </div>
  );
}

export default GrandChild;
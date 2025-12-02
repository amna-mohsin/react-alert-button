import React from "react";

function AlertButton() {
  // Function to handle button click
  const handleClick = () => {
    alert("Hello from React!");
  };

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

export default AlertButton;

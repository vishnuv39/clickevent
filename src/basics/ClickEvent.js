import React, { useState } from "react";
import "./ClickEvent.css"; // Importing CSS

const ClickEvent = () => {
  const [message, setMessage] = useState("");

  const handleClick = () => {
    setMessage("You clicked the button!");
  };

  return (
    <div className="click-event-container">
      <button className="click-button" onClick={handleClick}>
        Click Me
      </button>
      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default ClickEvent;

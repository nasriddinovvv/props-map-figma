import React from "react";
import "./Card.css";

function Card({ image, fullName, field }) {
  return (
    <div className="user-card">
      <div className="avatar">
        <img src={image} alt={fullName} />
      </div>
      <div className="user-info">
        <h3>{fullName}</h3>
        <p>{field}</p>
      </div>
    </div>
  );
}

export default Card;

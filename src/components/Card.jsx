import React from "react";

const Card = ({ children, className = "", style = {} }) => (
  <div
    style={{
      background: "#fff",
      borderRadius: 20,
      border: "1px solid #e8edf5",
      boxShadow: "0 2px 12px rgba(15,23,42,0.06)",
      padding: "24px",
      ...style
    }}
    className={className}
  >
    {children}
  </div>
);

export default Card;

import React from "react";

const Card = ({ children, className = "", style = {} }) => (
  <div
    className={className}
    style={{
      background: "rgba(255,255,255,0.72)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      border: "1px solid rgba(255,255,255,0.9)",
      borderRadius: 18,
      padding: "20px",
      ...style,
    }}
  >
    {children}
  </div>
);

export default Card;

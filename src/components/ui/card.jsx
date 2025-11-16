import React from "react";
import "./card.css";

const Card = ({ className, children, ...props }) => {
  return (
    <div className={`card ${className || ""}`} {...props}>
      {children}
    </div>
  );
};

const CardHeader = ({ children, className, ...props }) => (
  <div className={`card-header ${className || ""}`} {...props}>
    {children}
  </div>
);

const CardFooter = ({ children, className, ...props }) => (
  <div className={`card-footer ${className || ""}`} {...props}>
    {children}
  </div>
);

const CardTitle = ({ children, className, ...props }) => (
  <h3 className={`card-title ${className || ""}`} {...props}>
    {children}
  </h3>
);

const CardDescription = ({ children, className, ...props }) => (
  <p className={`card-description ${className || ""}`} {...props}>
    {children}
  </p>
);

export { Card, CardHeader, CardFooter, CardTitle, CardDescription };

import React from "react";
// fix casing to match file
import "./sidebyside.css";

// Container: controls layout and photo position
export function SideBySide({ photoLeft = true, children, wrap = true }) {
  const content = (
    <div
      className={`side-by-side-container ${photoLeft ? "photo-left" : "photo-right"}`}
    >
      {children}
    </div>
  );
  return wrap ? <div className="thq-section-padding">{content}</div> : content;
}

// Photo: just renders the image
export function SideBySidePhoto({ src, alt }) {
  return (
    <div className="side-by-side-photo">
      <img src={src} alt={alt} />
    </div>
  );
}

// Text: renders header and arbitrary children (paragraphs, button, etc)
export function SideBySideText({ header, children }) {
  return (
    <div className="side-by-side-text">
      <h2 className="thq-heading-2">{header}</h2>
      {children}
    </div>
  );
}

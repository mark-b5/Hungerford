"use client";

import React from "react";
import PropTypes from "prop-types";
import "./hero.css";

const Hero = (props) => {
  const { heading1, content1, images = [] } = props;
  console.log("Hero images:", images);
  // Map images to ensure each has { src, alt }
  const normalizedImages = images.map((img) => ({
    src: img.src || img.url, // support both Sanity and default images
    alt: img.alt || "",
  }));

  return (
    <div className="hero-header78">
      <div className="hero-column thq-section-padding thq-section-max-width">
        <div className="hero-content1">
          <h1 className="hero-text1 thq-heading-1">{heading1}</h1>
          <div className="hero-tabs-container">
            <span>📅 Sept 27, 2025</span>
            <span>📍 Big Rapids, MI</span>
            <span>🏃 15 mi • 45 km • 50 mi</span>
          </div>
          <p className="hero-text2 thq-body-large">{content1}</p>
        </div>
        <div className="hero-actions">
          <button className="thq-button-filled hero-button1">
            <span className="thq-body-small">Register Now</span>
          </button>
          <button className="thq-button-outline hero-button2">
            <span className="thq-body-small">Volunteer</span>
          </button>
        </div>
      </div>
      <div className="hero-content2">
        <div className="hero-row-container1 thq-animated-group-container-horizontal thq-mask-image-horizontal">
          <div className="thq-animated-group-horizontal">
            {normalizedImages.slice(0, 6).map((image, index) => (
              <img
                key={index}
                alt={image.alt}
                src={image.src}
                className="hero-placeholder-image thq-img-scale thq-img-ratio-1-1"
              />
            ))}
          </div>
          <div className="thq-animated-group-horizontal">
            {normalizedImages.slice(6, 12).map((image, index) => (
              <img
                key={index}
                alt={image.alt}
                src={image.src}
                className="hero-placeholder-image thq-img-scale thq-img-ratio-1-1"
              />
            ))}
          </div>
        </div>
        <div className="hero-row-container2 thq-animated-group-container-horizontal thq-mask-image-horizontal">
          <div className="thq-animated-group-horizontal-reverse">
            {normalizedImages.slice(12, 18).map((image, index) => (
              <img
                key={index}
                alt={image.alt}
                src={image.src}
                className="hero-placeholder-image thq-img-scale thq-img-ratio-1-1"
              />
            ))}
          </div>
          <div className="thq-animated-group-horizontal-reverse">
            {normalizedImages.slice(18, 24).map((image, index) => (
              <img
                key={index}
                alt={image.alt}
                src={image.src}
                className="hero-placeholder-image thq-img-scale thq-img-ratio-1-1"
              />
            ))}
          </div>
        </div>
      </div>
      <div>
        <div className="hero-container2"></div>
      </div>
    </div>
  );
};

Hero.defaultProps = {
  images: [
    {
      src: "https://images.unsplash.com/photo-1580258552526-0c396e392ce4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyM3w&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Trailrace Trail in Woods",
    },
    {
      src: "https://images.unsplash.com/photo-1527459021842-4f8ca3775867?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyM3w&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Trailrace Participants",
    },
    {
      src: "https://images.unsplash.com/photo-1734210852691-c611ac2e1957?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyNHw&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Trailrace Aid Station",
    },
    {
      src: "https://images.unsplash.com/photo-1697638002084-0da9f2c462b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyNHw&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Trailrace Medal",
    },
    {
      src: "https://images.unsplash.com/photo-1546107243-1bd6364bbccd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyNXw&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Trailrace in the Woods",
    },
    {
      src: "https://images.unsplash.com/photo-1711466093648-1adfe1664678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyNHw&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Trailrace Campsite",
    },
    {
      src: "https://images.unsplash.com/photo-1568214379698-8aeb8c6c6ac8?ixid=M3w5MTMyMXwwfDF8c2VhcmNofDEyfHxncmFmaWN8ZW58MHx8fHwxNzE1Nzk0OTk5fDA&amp;ixlib=rb-4.0.3&amp;w=1500",
      alt: "Hero Image",
    },
    {
      src: "https://images.unsplash.com/photo-1715169531615-7c5b1fcc73e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyNXw&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Trailrace Group Photo",
    },
    {
      src: "https://images.unsplash.com/photo-1692933885166-64e27f87e499?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyNXw&ixlib=rb-4.1.0&q=80&w=1080",
      alt: "Trailrace Sunset",
    },
  ],
  heading1: "Conquer the Challenge",
  content1:
    "Join us for an unforgettable trail racing experience through the scenic woods. Choose from our 15 miler, marathon, or 50 miler races and push your limits in nature's playground.",
};

Hero.propTypes = {
  heading1: PropTypes.string,
  content1: PropTypes.string,
  images: PropTypes.arrayOf(
    PropTypes.shape({
      src: PropTypes.string,
      alt: PropTypes.string,
    })
  ),
};

export default Hero;

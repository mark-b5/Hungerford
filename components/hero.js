"use client";

import React from "react";
import PropTypes from "prop-types";
import "./hero.css";
import CalendarIcon from "@/app/(blog)/assets/icons/calendar.svg";
import PinIcon from "@/app/(blog)/assets/icons/pin.svg";
import RunningIcon from "@/app/(blog)/assets/icons/running.svg";
import Link from "next/link";

function HeroBadge({
  emoji,
  text,
  color = "#e94e77",
  textcolor = "#fff",
  iconSrc,
  iconAlt = "",
}) {
  return (
    <span
      className="hero-badge"
      style={{
        background: color,
        color: textcolor,
        borderRadius: "999px",
        padding: "0.5em 1.2em",
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5em",
        fontSize: "1em",
      }}
    >
      {iconSrc ? (
        <img
          src={iconSrc}
          alt={iconAlt}
          style={{ width: "1.2em", height: "1.2em", display: "inline-block" }}
        />
      ) : (
        // fallback if no icon provided
        <span style={{ fontSize: "1.2em" }}>{emoji}</span>
      )}
      {text}
    </span>
  );
}

function HeroButton({ children, className = "", textcolor = "#fff", ...rest }) {
  return (
    <button
      className={className}
      style={{
        color: textcolor,
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5em",
      }}
      {...rest}
    >
      {children}
    </button>
  );
}

const Hero = ({ heading1, content1, images = [] }) => {
  const normalizedImages = images.map((img) => ({
    src: img.src || img.url,
    alt: img.alt || "",
  }));

  return (
    <div className="hero-header78">
      <div className="hero-column thq-section-padding thq-section-max-width">
        <div className="hero-content1">
          <h1 className="hero-text1 thq-heading-1">{heading1}</h1>
          <div className="hero-tabs-container">
            <HeroBadge
              iconSrc={CalendarIcon.src}
              iconAlt="Calendar"
              text="Sept 27, 2025"
              color="#32628bff"
              textcolor="#D8F4FD"
            />
            <HeroBadge
              iconSrc={PinIcon.src}
              iconAlt="Pin"
              text="Big Rapids, MI"
              color="#667c46ff"
              textcolor="#E8F5CD"
            />
            <HeroBadge
              iconSrc={RunningIcon.src}
              iconAlt="Running"
              text="15 mi • 45 km • 50 mi"
              color="#74593fff"
              textcolor="#EEC66B"
            />
          </div>
          <p className="hero-text2 thq-body-large">{content1}</p>
        </div>
        <div className="hero-actions">
          <Link href="/registration" className="thq-button-filled hero-button1">
            <span className="thq-body-small">Register Now</span>
          </Link>
          <Link href="/race-info" className="thq-button-outline hero-button2">
            <span className="thq-body-small">Details</span>
          </Link>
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

      <div className="hero-container2"></div>
    </div>
  );
};

Hero.defaultProps = {
  images: [
    {
      src: "https://images.unsplash.com/photo-1580258552526-0c396e392ce4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      alt: "Trailrace Trail in Woods",
    },
    {
      src: "https://images.unsplash.com/photo-1527459021842-4f8ca3775867?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080",
      alt: "Trailrace Participants",
    },
    // ... other images remain unchanged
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

"use client";

import React, { useState } from "react";

import PropTypes from "prop-types";

import "./features1.css";

const Features1 = (props) => {
  const [activeTab, setActiveTab] = useState(0);
  return (
    <div className="thq-section-padding">
      <div className="features1-container2 thq-section-max-width">
        <div className="features1-image-container">
          <img
            alt="Finish line"
            src="/finishline.jpg"
            className="features1-image1 thq-img-ratio-16-9"
          />
        </div>
        <div className="features1-tabs-menu">
          <div className="features1-tab-horizontal1">
            <div className="features1-divider-container1">
              {activeTab === 0 && <div className="features1-container3"></div>}
            </div>
            <div className="features1-content1">
              <h2 className="thq-heading-2">{props.feature1Title}</h2>
              <span className="thq-body-small">
                {props.feature1Description}
              </span>
            </div>
          </div>
          <div
            onClick={() => setActiveTab(1)}
            className="features1-tab-horizontal2"
          >
            <div className="features1-divider-container2">
              {activeTab === 1 && <div className="features1-container4"></div>}
            </div>
            <div className="features1-content2">
              <h2 className="thq-heading-2">{props.feature2Title}</h2>
              <span className="thq-body-small">
                {props.feature2Description}
              </span>
            </div>
          </div>
          <div
            onClick={() => setActiveTab(2)}
            className="features1-tab-horizontal3"
          >
            <div className="features1-divider-container3">
              {activeTab === 2 && <div className="features1-container5"></div>}
            </div>
            <div className="features1-content3">
              <h2 className="thq-heading-2">{props.feature3Title}</h2>
              <span className="thq-body-small">
                {props.feature3Description}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Features1.defaultProps = {
  feature1ImgAlt: "15 miler trail race in the woods",
  feature3Description:
    "Challenge yourself with a 50-mile ultra marathon through rugged terrain.",
  feature3Title: "50 Miler",
  feature3ImgSrc:
    "https://images.unsplash.com/photo-1603381043074-8b43363ae910?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyM3w&ixlib=rb-4.1.0&q=80&w=1080",
  feature1ImgSrc:
    "https://images.unsplash.com/photo-1655647705476-a2b50f7e938a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyNHw&ixlib=rb-4.1.0&q=80&w=1080",
  feature2Description:
    "Experience the beauty of nature with a marathon distance trail race.",
  feature1Title: "15 Miler",
  feature3ImgAlt: "50 miler trail race in the woods",
  feature1Description:
    "Take on the 15-mile trail race and test your limits in a scenic forest setting.",
  feature2ImgSrc:
    "https://images.unsplash.com/photo-1654784419582-1a09c3b4345b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyNHw&ixlib=rb-4.1.0&q=80&w=1080",
  feature2ImgAlt: "Marathon trail race in the woods",
  feature2Title: "Marathon",
};

Features1.propTypes = {
  feature1ImgAlt: PropTypes.string,
  feature3Description: PropTypes.string,
  feature3Title: PropTypes.string,
  feature3ImgSrc: PropTypes.string,
  feature1ImgSrc: PropTypes.string,
  feature2Description: PropTypes.string,
  feature1Title: PropTypes.string,
  feature3ImgAlt: PropTypes.string,
  feature1Description: PropTypes.string,
  feature2ImgSrc: PropTypes.string,
  feature2ImgAlt: PropTypes.string,
  feature2Title: PropTypes.string,
};

export default Features1;

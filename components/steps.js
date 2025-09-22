import React from "react";

import PropTypes from "prop-types";

import "./steps.css";

const Steps = (props) => {
  return (
    <div className="steps-container1 thq-section-padding">
      <div className="steps-max-width thq-section-max-width">
        <div className="steps-container2 thq-grid-2">
          <div className="steps-section-header">
            <h2 className="thq-heading-2">More Than Just Miles</h2>
            <p className="thq-body-large">
              From themed aid stations to chainsaw-carved trophies, Hungerford
              is unlike any other race. Sign up over at ultraruns.com
            </p>
            <div className="steps-actions">
              <a
                href="https://ultrasignup.com/register.aspx?did=119606"
                className="thq-button-animated thq-button-filled steps-button"
                target="_blank"
              >
                <span className="thq-body-small">Sign Up</span>
              </a>
            </div>
          </div>
          <div className="steps-container3">
            <div className="steps-container4 thq-card">
              <h2 className="thq-heading-2">Course Variety</h2>
              <span className="steps-text14 thq-body-small">
                85% off-pavement, forest singletrack, The Powerlines hills.
              </span>
              <label className="steps-text15 thq-heading-3">01</label>
            </div>
            <div className="steps-container5 thq-card">
              <h2 className="thq-heading-2">Aid Stations</h2>
              <span className="steps-text17 thq-body-small">
                Fully stocked every 3–6 miles, each with caring volunteers.
              </span>
              <label className="steps-text18 thq-heading-3">02</label>
            </div>
            <div className="steps-container6 thq-card">
              <h2 className="thq-heading-2">Swag & Awards</h2>
              <span className="steps-text20 thq-body-small">
                Shirts, wooden finisher medals, hiking sticks (50M), chainsaw
                trophies.
              </span>
              <label className="steps-text21 thq-heading-3">03</label>
            </div>
            <div className="steps-container7 thq-card">
              <h2 className="thq-heading-2">Community</h2>
              <span className="steps-text23 thq-body-small">
                Volunteer-driven, family-friendly, and focused on fun
              </span>
              <label className="steps-text24 thq-heading-3">04</label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Steps.defaultProps = {
  step1Description:
    "Select from the 15 miler, marathon, or 50 miler options to begin your trail race journey.",
  step3Description:
    "Start your training regimen early to build endurance and strength for the demanding terrain of the trail race.",
  step2Title: "Prepare Your Gear",
  step2Description:
    "Make sure you have the right shoes, hydration pack, nutrition, and other essentials for a challenging trail run in the woods.",
  step1Title: "Choose Your Race Distance",
  step3Title: "Train and Condition",
  step4Description:
    "Experience the thrill of running through the woods, conquering hills, and pushing your limits in this ultimate trail race adventure.",
  step4Title: "Enjoy the Race Day",
};

Steps.propTypes = {
  step1Description: PropTypes.string,
  step3Description: PropTypes.string,
  step2Title: PropTypes.string,
  step2Description: PropTypes.string,
  step1Title: PropTypes.string,
  step3Title: PropTypes.string,
  step4Description: PropTypes.string,
  step4Title: PropTypes.string,
};

export default Steps;

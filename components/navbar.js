import React from "react";
import Link from "next/link";

import PropTypes from "prop-types";

import "./navbar.css";

const Navbar = (props) => {
  return (
    <header className="navbar-container">
      <header data-thq="thq-navbar" className="navbar-navbar-interactive">
        <Link href="/" aria-label="Home">
          <img
            alt={props.logoAlt}
            src="/htr_logo.svg"
            className="navbar-image1"
          />
        </Link>
        <div data-thq="thq-navbar-nav" className="navbar-desktop-menu">
          <nav className="navbar-links1">
            <Link href="/" className="thq-link thq-body-small">
              Home
            </Link>
            <Link href="/race-info" className="thq-link thq-body-small">
              Race Info
            </Link>
            <Link href="/registration" className="thq-link thq-body-small">
              Registration
            </Link>
            <Link href="/course-map" className="thq-link thq-body-small">
              Course Map
            </Link>
            <Link href="/contact" className="thq-link thq-body-small">
              Contact Us
            </Link>
          </nav>
          <div className="navbar-buttons1">
            <Link
              href="/registration"
              className="navbar-action11 thq-button-animated thq-button-filled"
            >
              <span className="thq-body-small">Register Now</span>
            </Link>
            <Link
              href="/race-info"
              className="navbar-action21 thq-button-outline thq-button-animated"
            >
              <span className="thq-body-small">Details</span>
            </Link>
          </div>
        </div>
        <div data-thq="thq-burger-menu" className="navbar-burger-menu">
          <svg viewBox="0 0 1024 1024" className="navbar-icon1">
            <path d="M128 554.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 298.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 810.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667z"></path>
          </svg>
        </div>
        <div data-thq="thq-mobile-menu" className="navbar-mobile-menu">
          <div className="navbar-nav">
            <div className="navbar-top">
              <Link href="/" aria-label="Home">
                <img
                  alt={props.logoAlt}
                  src={props.logoSrc}
                  className="navbar-logo"
                />
              </Link>
              <div data-thq="thq-close-menu" className="navbar-close-menu">
                <svg viewBox="0 0 1024 1024" className="navbar-icon3">
                  <path d="M810 274l-238 238 238 238-60 60-238-238-238 238-60-60 238-238-238-238 60-60 238 238 238-238z"></path>
                </svg>
              </div>
            </div>
            <nav className="navbar-links2">
              <Link href="/" className="thq-link thq-body-small">
                {props.link1}
              </Link>
              <Link href="/race-info" className="thq-link thq-body-small">
                {props.link2}
              </Link>
              <Link href="/registration" className="thq-link thq-body-small">
                {props.link3}
              </Link>
              <Link href="/course-map" className="thq-link thq-body-small">
                {props.link4}
              </Link>
              <Link href="/contact" className="thq-link thq-body-small">
                {props.link5}
              </Link>
            </nav>
          </div>
          <div className="navbar-buttons2">
            <button className="thq-button-filled">Login</button>
            <button className="thq-button-outline">Register</button>
          </div>
        </div>
      </header>
    </header>
  );
};

Navbar.defaultProps = {
  link1: "Home",
  link5: "Contact Us",
  link2: "Race Info",
  logoSrc:
    "https://aheioqhobo.cloudimg.io/v7/_playground-bucket-v2.teleporthq.io_/84ec08e8-34e9-42c7-9445-d2806d156403/fac575ac-7a41-484f-b7ac-875042de11f8?org_if_sml=1&force_format=original",
  action2: "/race-info",
  logoAlt: "logo",
  link3: "Registration",
  action1: "/",
  link4: "Course Map",
};

Navbar.propTypes = {
  link1: PropTypes.string,
  link5: PropTypes.string,
  link2: PropTypes.string,
  logoSrc: PropTypes.string,
  action2: PropTypes.string,
  logoAlt: PropTypes.string,
  link3: PropTypes.string,
  action1: PropTypes.string,
  link4: PropTypes.string,
};

export default Navbar;

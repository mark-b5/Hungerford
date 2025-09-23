import React from "react";

import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Features1 from "../components/features1";
import CTA from "../components/cta";
import Features2 from "../components/features2";
import Pricing from "../components/pricing";
import {
  SideBySide,
  SideBySidePhoto,
  SideBySideText,
} from "../components/SideBySide";

import Contact from "../components/contact";
import Footer from "../components/footer";
import "./home.css";

const ContactView = async (props) => {
  return (
    <div className="home-container">
      <Navbar />
      <Contact />
      <Footer content3="Designed by Trailblazers Design Studio" />
    </div>
  );
};

export default ContactView;

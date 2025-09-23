import React from "react";

import Navbar from "../components/navbar";
import Hero from "../components/hero";

import {
  SideBySide,
  SideBySidePhoto,
  SideBySideText,
} from "../components/SideBySide";

import Steps from "../components/steps";
import Testimonial from "../components/testimonial";
import Contact from "../components/contact";
import Footer from "../components/footer";
import Maps from "../components/maps";
import "./home.css";

const Map = async (props) => {
  return (
    <div className="home-container">
      <Navbar />
      <Maps />
      <Contact />
      <Footer content3="Designed by Trailblazers Design Studio" />
    </div>
  );
};

export default Map;

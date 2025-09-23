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

import Steps from "../components/steps";
import Testimonial from "../components/testimonial";
import Contact from "../components/contact";
import Footer from "../components/footer";
import Maps from "../components/maps";
import "./home.css";

const Home = async (props) => {
  return (
    <div className="home-container">
      <Navbar />
      <Steps />
      <Contact />
      <Footer content3="Designed by Trailblazers Design Studio" />
    </div>
  );
};

export default Home;

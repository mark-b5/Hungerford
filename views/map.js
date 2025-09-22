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
import { client } from "@/sanity/lib/client";
import { HERO_QUERY } from "@/sanity/queries";
import "./home.css";

const Map = async (props) => {
  const hero = await client.fetch(HERO_QUERY);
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

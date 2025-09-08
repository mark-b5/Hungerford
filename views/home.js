import React from "react";

import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Features1 from "../components/features1";
import CTA from "../components/cta";
import Features2 from "../components/features2";
import Pricing from "../components/pricing";
import Steps from "../components/steps";
import Testimonial from "../components/testimonial";
import Contact from "../components/contact";
import Footer from "../components/footer";
import Maps from "../components/maps";
import { client } from "@/sanity/lib/client";
import { HERO_QUERY } from "@/sanity/queries";
import "./home.css";

const Home = async (props) => {
  const hero = await client.fetch(HERO_QUERY);
  return (
    <div className="home-container">
      <Navbar></Navbar>
      <Hero
        heading1={hero.headline}
        content1={hero.subtext}
        images={hero.carouselImages}
      />
      <Maps></Maps>
      {/* <Features1></Features1> */}
      {/* <CTA></CTA> */}
      {/* <Features2></Features2> */}
      {/* <Pricing></Pricing> */}
      <Steps></Steps>
      <Testimonial testimonials={props.testimonials}></Testimonial>
      <Contact></Contact>
      <Footer content3="Designed by Trailblazers Design Studio"></Footer>
    </div>
  );
};

export default Home;

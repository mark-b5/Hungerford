// pages/index.js (or pages/home.js if that's what you're using)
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

import { client } from "@/sanity/lib/client";
import { HERO_QUERY } from "@/sanity/queries";

import "./home.css";

const Home = ({ hero, testimonials }) => {
  return (
    <div className="home-container">
      <Navbar />
      <Hero
        heading1={hero?.headline || ""}
        content1={hero?.subtext || ""}
        images={hero?.carouselImages || []}
      />
      <SideBySide photoLeft={false}>
        <SideBySideText header="Do You Have What It Takes?">
          <p className="features2-text sidebyside-paragraph">
            Based in <b>Big Rapids, MI</b>, the Hungerford Trail Races start at{" "}
            <b>15200 220th Ave. (formerly PT Plus, now Habitat for Humanity)</b>{" "}
            and send runners into the <b>Manistee National Forest</b>. Nearly
            85% of the course is off-pavement, with singletrack, fire roads,
            rolling hills, and the infamous <i>Powerlines</i>.
          </p>
          <p className="features2-text sidebyside-paragraph">
            Runners can take on the <b>15M</b>, <b>45K</b>, or <b>50M</b>, with
            themed aid stations every 3–6 miles, lively volunteers, and plenty
            of fuel. Finishers earn a <b>wooden medal and event shirt</b>, while
            daylight 50M finishers claim the coveted <b>Hiking Stick</b>. With a{" "}
            <b>small-race vibe, fall scenery, and community spirit</b>,
            Hungerford is a challenge worth taking on.
          </p>

          <button className="thq-button-animated thq-button-filled steps-button">
            <span className="thq-body-small">View Details</span>
          </button>
        </SideBySideText>
        <SideBySidePhoto src="/medal2025.png" alt="Example" />
      </SideBySide>
      <Maps />
      <Steps />
      <Testimonial testimonials={testimonials || []} />
      <Contact />
      <Footer content3="Designed by Trailblazers Design Studio" />
    </div>
  );
};

export default Home;

// ✅ Fetch Sanity data at build time
export async function getStaticProps() {
  try {
    const hero = await client.fetch(HERO_QUERY);

    // TODO: replace with your actual testimonials query
    const testimonials = [];

    return {
      props: { hero, testimonials },
      revalidate: 60, // ISR
    };
  } catch (err) {
    console.error("Sanity fetch failed in home:", err.message);
    return { notFound: true };
  }
}

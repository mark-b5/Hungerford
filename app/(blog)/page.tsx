import React from "react";
import Home from "@/views/home";
import { client } from "@/sanity/lib/client";
import { HERO_QUERY, TESTIMONIALS_QUERY } from "@/sanity/queries";
import "./style.css";

export const revalidate = 300;

export default async function Page() {
  let hero: any = { headline: "", subtext: "", carouselImages: [] };
  let testimonials: any[] = [];

  try {
    hero = await client.fetch(
      HERO_QUERY,
      {},
      { stega: false, next: { revalidate } }
    );
  } catch (err) {
    console.error("Sanity fetch HERO_QUERY failed:", err);
  }
  try {
    testimonials = await client.fetch(
      TESTIMONIALS_QUERY,
      {},
      { stega: false, next: { revalidate } }
    );
  } catch (err) {
    console.error("Sanity fetch TESTIMONIALS_QUERY failed:", err);
  }

  return <Home hero={hero} testimonials={testimonials} />;
}

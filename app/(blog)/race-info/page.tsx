import React from "react";
import Registration from "@/views/race-info";
import "@/app/(blog)/style.css";
import { client } from "@/sanity/lib/client";
import { HERO_QUERY } from "@/sanity/queries";

export const revalidate = 300;

export default async function Page() {
  let hero: any = { headline: "", subtext: "", carouselImages: [] };
  try {
    hero = await client.fetch(
      HERO_QUERY,
      {},
      { stega: false, next: { revalidate } }
    );
  } catch (err) {
    console.error("Sanity fetch HERO_QUERY failed:", err);
  }
  return <Registration hero={hero} />;
}

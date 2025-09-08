import React from "react";
import Home from "@/views/home";
import { client } from "@/sanity/lib/client";
import { TESTIMONIALS_QUERY } from "@/sanity/queries";
import "./style.css";

export default async function Page() {
  const testimonials = await client.fetch(TESTIMONIALS_QUERY);
  return <Home testimonials={testimonials || []} />;
}

import React from "react";
import Registration from "@/views/registration";
import { client } from "@/sanity/lib/client";
import { TESTIMONIALS_QUERY } from "@/sanity/queries";
import "@/app/(blog)/style.css";

export default async function Page() {
  const testimonials = await client.fetch(TESTIMONIALS_QUERY);
  return <Registration testimonials={testimonials || []} />;
}

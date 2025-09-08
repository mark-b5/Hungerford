export const TESTIMONIALS_QUERY = `
*[_type == "testimonial"][0]{
  heading,
  content,
  testimonials[]{
    authorName,
    authorPosition,
    "authorImage": authorImage.asset->url,
    review
  }
}
`;

export const HERO_QUERY = `
*[_type == "heroSection"][0]{
  headline,
  subtext,
  carouselImages[]{
    "url": asset->url,
    alt
  }
}
`;

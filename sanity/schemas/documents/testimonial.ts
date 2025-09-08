import { defineType, defineField } from "sanity";

export default defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  __experimental_actions: ["update", "publish"], // disables create & delete
  fields: [
    defineField({ name: "heading", title: "Heading", type: "string" }),
    defineField({ name: "content", title: "Intro Content", type: "text" }),
    defineField({
      name: "testimonials",
      title: "Testimonials",
      type: "array",
      of: [
        {
          type: "document",
          fields: [
            { name: "authorName", title: "Author Name", type: "string" },
            {
              name: "authorPosition",
              title: "Author Position",
              type: "string",
            },
            { name: "authorImage", title: "Author Image", type: "image" },
            { name: "review", title: "Review", type: "text" },
          ],
        },
      ],
    }),
  ],
});

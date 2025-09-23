"use client";

import React from "react";
import PropTypes from "prop-types";
import { client } from "@/sanity/lib/client";
import { TESTIMONIALS_QUERY } from "@/sanity/queries";

import "./testimonial.css";

const Testimonial = async (props) => {
  const testimonials = await client.fetch(TESTIMONIALS_QUERY);
  return (
    <div className="thq-section-padding">
      <div className="testimonial-max-width thq-section-max-width">
        <div className="testimonial-container10">
          <h2 className="thq-heading-2">{testimonials.heading}</h2>
          <span className="testimonial-text11 thq-body-small">
            {testimonials.content}
          </span>
        </div>
        <div className="thq-grid-2">
          {testimonials.testimonials.map((testimonial, index) => (
            <div className="thq-animated-card-bg-2" key={index}>
              <div className="thq-animated-card-bg-1">
                <div
                  data-animated="true"
                  className={`thq-card testimonial-card${index + 1}`}
                >
                  <div className="testimonial-container12">
                    <img
                      alt={`Image of ${testimonial.authorName}`}
                      src={testimonial.authorImage}
                      className={`testimonial-image${index + 1}`}
                    />
                    <div className="testimonial-container13">
                      <strong className="thq-body-large">
                        {testimonial.authorName}
                      </strong>
                      <span className="thq-body-small">
                        {testimonial.authorPosition}
                      </span>
                    </div>
                  </div>
                  <span className="testimonial-text14 thq-body-small">
                    {testimonial.review}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

Testimonial.defaultProps = {
  heading: "Testimonials",
  content:
    "Participating in the trail race was an incredible experience. The challenging course through the woods pushed me to my limits and the sense of accomplishment at the finish line was unmatched.",
  testimonials: [
    {
      authorName: "John Doe",
      authorPosition: "Trail Runner",
      authorImage:
        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyM3w&ixlib=rb-4.1.0&q=80&w=1080",
      review:
        "The organization and support at this trail race were top-notch. From the well-marked trails to the aid stations stocked with everything a runner could need, it was a fantastic event.",
    },
    {
      authorName: "Jane Smith",
      authorPosition: "Ultra Runner",
      authorImage:
        "https://images.unsplash.com/photo-1605993439219-9d09d2020fa5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyM3w&ixlib=rb-4.1.0&q=80&w=1080",
      review:
        "I've run many races in my career, but this trail race stands out as one of the toughest and most rewarding. The natural beauty of the course combined with the camaraderie among participants made it a memorable experience.",
    },
    {
      authorName: "Chris Johnson",
      authorPosition: "Endurance Athlete",
      authorImage:
        "https://images.unsplash.com/photo-1541525897844-9851970da95a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyM3w&ixlib=rb-4.1.0&q=80&w=1080",
      review:
        "As someone who loves spending time in nature, this trail race was a dream come true. The challenging terrain and peaceful surroundings made for a truly unforgettable race day.",
    },
    {
      authorName: "Sarah Adams",
      authorPosition: "Trail Enthusiast",
      authorImage:
        "https://images.unsplash.com/photo-1565250923279-9a566904a85c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5MTMyMXwwfDF8cmFuZG9tfHx8fHx8fHx8MTc1NzEyMjkyM3w&ixlib=rb-4.1.0&q=80&w=1080",
      review:
        "I never thought I could complete a 50-mile race, but this event proved me wrong. The support from fellow runners and volunteers, as well as the stunning scenery along the course, kept me going until the very end.",
    },
  ],
};

Testimonial.propTypes = {
  heading: PropTypes.string,
  content: PropTypes.string,
  testimonials: PropTypes.arrayOf(
    PropTypes.shape({
      authorName: PropTypes.string,
      authorPosition: PropTypes.string,
      authorImage: PropTypes.string,
      review: PropTypes.string,
    })
  ),
};

export default Testimonial;

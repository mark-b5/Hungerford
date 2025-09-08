"use client";
import React, { useState } from "react";
import "./maps.css";

const raceOptions = [
  { label: "15 mi", key: "15mile" },
  { label: "45 km", key: "45k" },
  { label: "50 mi", key: "50mile" },
];

const raceContent = {
  "15mile": (
    <div className="map-holder">
      <iframe
        id="mapmyfitness_route"
        src="https://www.mapmyrun.com/routes/view/embedded/5193317014?width=600&height=376&elevation=true&info=true&line_color=E61900DC&rgbhex=DC0019&distance_markers=0&unit_type=imperial&map_mode=ROADMAP&show_marker_every=1&last_updated=2022-09-03T19:42:10+00:00"
        height="679px"
        width="100%"
        frameBorder="0"
      ></iframe>
    </div>
  ),
  "45k": (
    <div className="map-holder">
      <iframe
        id="mapmyfitness_route"
        src="https://www.mapmyrun.com/routes/view/embedded/5193319831?width=600&height=376&elevation=true&info=true&line_color=E61900DC&rgbhex=DC0019&distance_markers=0&unit_type=imperial&map_mode=ROADMAP&show_marker_every=1&last_updated=2022-09-03T19:45:15+00:00"
        height="679px"
        width="100%"
        frameBorder="0"
      ></iframe>
    </div>
  ),
  "50mile": (
    <div className="map-holder">
      <iframe
        id="mapmyfitness_route"
        src="https://www.mapmyrun.com/routes/view/embedded/4628046685?width=600&height=376&elevation=true&info=true&line_color=E61900DC&rgbhex=DC0019&distance_markers=0&unit_type=imperial&map_mode=ROADMAP&show_marker_every=1&last_updated=2021-09-11T21:06:07+00:00"
        height="679px"
        width="100%"
        frameBorder="0"
      ></iframe>
    </div>
  ),
};

const Maps = () => {
  const [selectedRace, setSelectedRace] = useState("45k");

  return (
    <div className="thq-section-padding">
      <div className="maps-container slanted-bg-parent">
        <div className="maps-accent2-bg"></div>
        <div className="maps-accent1-bg"></div>
        <h2 className="thq-heading-2 maps-header">View your race!</h2>
        <div className="maps-tabs">
          {raceOptions.map((race) => (
            <button
              key={race.key}
              className={`maps-tab${selectedRace === race.key ? " active" : ""}`}
              onClick={() => setSelectedRace(race.key)}
            >
              {race.label}
            </button>
          ))}
        </div>
        <div className="maps-content">{raceContent[selectedRace]}</div>
      </div>
    </div>
  );
};

export default Maps;

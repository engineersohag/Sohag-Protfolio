import React from "react";
import Projects from "./Projects";
import usePageMeta from "../../hooks/usePageMeta";

const AllProjects = () => {
  usePageMeta({
    title: "Projects & Case Studies",
    description:
      "Production platforms built by Sohag Hosen across FinTech, EdTech, sports, immigration services, media and e-commerce, plus concept solutions for real estate, healthcare, automation and AI.",
    path: "/projects",
  });
  return <Projects showAllProjects />;
};

export default AllProjects;

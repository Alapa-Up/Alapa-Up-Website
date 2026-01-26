import Reactt from "react";
// import { useState } from 'react'

// IMAGES AND ICONS IMPORTS
import projectOneImage from "/images/hanni.jpg";
import projectTwoImage from "/images/hanni2.jpg";
import arrowIcon from "/icons/arrow-icon.png";
import AWS from "/images/aws-logo.png";
import React from "/images/react-logo.png";
import Tailwind from "/images/tailwind-logo.png";
import Express from "/images/express-logo.png";

// SAMPLE PROJECT DETAILS
const projects = [
  {
    title: "Project One",
    description:
      "Sample Project Description - Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus iusto ut iure? ",
    image: projectOneImage,
    completionDate: "Completed · January 2025",
    techStack: ["React JS", "Express JS", "Tailwind CSS", "AWS Cloud"],
  },
  {
    title: "Project Two",
    description:
      "Sample Project Description - Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus iusto ut iure? ",
    image: projectTwoImage,
    completionDate: "Completed · January 2025",
    techStack: ["React JS", "Express JS", "Tailwind CSS", "AWS Cloud"],
  },
  {
    title: "Project Three",
    description:
      "Sample Project Description - Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus iusto ut iure? ",
    image: projectOneImage,
    completionDate: "Completed · January 2025",
    techStack: ["React JS", "Express JS", "Tailwind CSS", "AWS Cloud"],
  },
  {
    title: "Project Four",
    description:
      "Sample Project Description - Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus iusto ut iure? ",
    image: projectTwoImage,
    completionDate: "Completed · January 2025",
    techStack: ["React JS", "Express JS", "Tailwind CSS", "AWS Cloud"],
  },
];

const techIcons = {
  React: React,
  Express: Express,
  Tailwind: Tailwind,
  AWS: AWS,
};

const stackCard = (project) =>
  project.techStack.map((tech, index) => {
    const firstWord = tech.split(" ")[0];
    return (
      <div
        key={index}
        className="border-2 border-black px-2 py-1 rounded-sm flex items-center justify-center gap-1"
      >
        <p className="text-black text-sm">{tech}</p>
        <img src={techIcons[firstWord]} alt={tech} className="w-auto h-4" />
      </div>
    );
  });

// PROJECT CARD CREATION
const projectCard = projects.map((project, index) => (
  <div
    key={index}
    className="bg-white rounded-lg shadow-lg overflow-hidden w-full relative"
  >
    <div className="relative">
      <img
        src={project.image}
        alt={`${project.title} Image`}
        className="w-full h-auto object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
    </div>
    <div className="flex flex-col px-8 py-2 space-y-3">
      <h1 className="text-black font-bold text-center text-3xl mb-4">
        {project.title}
      </h1>
      <p className="text-black font-medium">{project.description}</p>
      <div className="flex items-center justify-center gap-5">
        {stackCard(project)}
      </div>
      <p className="text-gray-400 text-center">{project.completionDate}</p>
    </div>
    <div className="absolute flex justify-between items-center top-4 w-full px-5">
      <p className="underline text-2xl font-semibold cursor-pointer">
        LIVE DEMO
      </p>
      <div className="flex items-center justify-center bg-white w-10 h-10 rounded-full cursor-pointer">
        <img src={arrowIcon} alt="Arrow icon" className="w-5 h-5" />
      </div>
    </div>
  </div>
));

function Projects() {
  return (
    <div className="font-sans flex flex-col items-start justify-center px-6 md:px-20 lg:px-40 py-12 md:py-12 bg-[linear-gradient(to_bottom,_#030719_0%,_#1E2C73_50%,_#030719_100%)] text-white min-h-screen">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 self-center">
        Projects
      </h1>
      <p className="text-lg md:text-xl mb-16 self-center">
        Browse all our web development projects
      </p>
      <div className="grid grid-cols-2 justify-center flex-wrap w-full gap-y-5 gap-x-8">
        {projectCard}
      </div>
    </div>
  );
}

export default Projects;

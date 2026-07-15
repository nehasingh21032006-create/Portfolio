import React from "react";
import project1 from "../images/project1.png";
import project2 from "../images/project2.png";

const projects = [
  {
    title: "Portfolio Website",
    description: "Personal portfolio built using React.",
    image: project1,
  },
  {
    title: "E-Commerce Website",
    description: "Online shopping application.",
    image: project2,
  },
];

function Projects() {
  return (
    <section id="projects" className="section">

      <h1>Projects</h1>

      <div className="project-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
            />

            <h3>{project.title}</h3>

            <p>{project.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;
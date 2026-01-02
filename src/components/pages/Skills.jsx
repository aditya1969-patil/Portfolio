import { useState } from "react";
import "../../App.css";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGithub,
  FaGitAlt,
  FaNodeJs,
  FaArrowUp,
  FaArrowDown
} from "react-icons/fa";

import {
  SiBootstrap,
  SiTailwindcss,
  SiNextdotjs,
  SiTypescript,
  SiPostman,
  SiExpress,
  SiMongodb
} from "react-icons/si";

const skillsData = [
  { icon: <FaHtml5 />, name: "HTML", class: "html" },
  { icon: <FaCss3Alt />, name: "CSS", class: "css" },
  { icon: <FaJs />, name: "JavaScript", class: "js" },
  { icon: <SiBootstrap />, name: "Bootstrap", class: "bootstrap" },
  { icon: <SiTailwindcss />, name: "Tailwind", class: "tailwind" },

  { icon: <FaReact />, name: "React", class: "react" },
  { icon: <SiNextdotjs />, name: "Next JS", class: "next" },
  { icon: <SiTypescript />, name: "TypeScript", class: "ts" },
  { icon: <FaGitAlt />, name: "Git", class: "git" },
  { icon: <FaGithub />, name: "GitHub", class: "github" },

  { icon: <SiPostman />, name: "Postman", class: "postman" },
  { icon: <FaNodeJs />, name: "Node JS", class: "node" },
  { icon: <SiExpress />, name: "Express", class: "express" },
  { icon: <SiMongodb />, name: "MongoDB", class: "mongo" },
];

const ITEMS_PER_PAGE = 10;

const Skills = () => {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(skillsData.length / ITEMS_PER_PAGE);

  const start = page * ITEMS_PER_PAGE;
  const currentSkills = skillsData.slice(start, start + ITEMS_PER_PAGE);

  return (
    <section id="skills" className="skills">
      <h2>What I Specialize In</h2>
<p className="skills-desc">
  I build modern, responsive, and scalable web applications with a strong focus
  on UI/UX and MERN stack development. I prioritize clean code, performance, and
  intuitive user experiences that work seamlessly across all devices.
</p>
      <div className="skills-container">
        {/* Skills Grid */}
        <div className="skills-grid">
          {currentSkills.map((skill, index) => (
            <div key={index} className="skill-card">
              <span className={`icon ${skill.class}`}>{skill.icon}</span>
              <p>{skill.name}</p>
            </div>
          ))}
        </div>

       {/* Pagination Dots Only */}
<div className="pagination-section">
  <div className="pagination-dots vertical">
    {Array.from({ length: totalPages }).map((_, i) => (
      <button
        key={i}
        className={`pagination-btn ${i === page ? "active" : ""}`}
        onClick={() => setPage(i)}
      />
    ))}
  </div>
</div>

      </div>
    </section>
  );
};

export default Skills;

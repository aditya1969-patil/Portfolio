import { useState, useEffect } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGithub,
  FaGitAlt,
  FaNodeJs,
} from "react-icons/fa";
import {
  SiBootstrap,
  SiTailwindcss,
  SiNextdotjs,
  SiTypescript,
  SiPostman,
  SiExpress,
  SiMongodb,
} from "react-icons/si";

const skillsData = [
  { icon: <FaHtml5 />, name: "HTML", color: "text-[#e34c26]" },
  { icon: <FaCss3Alt />, name: "CSS", color: "text-[#264de4]" },
  { icon: <FaJs />, name: "JavaScript", color: "text-[#f7df1e]" },
  { icon: <SiBootstrap />, name: "Bootstrap", color: "text-[#7952b3]" },
  { icon: <SiTailwindcss />, name: "Tailwind", color: "text-[#38bdf8]" },

  { icon: <FaReact />, name: "React", color: "text-[#61dafb]" },
  { icon: <SiNextdotjs />, name: "Next JS", color: "text-white" },
  { icon: <SiTypescript />, name: "TypeScript", color: "text-[#3178c6]" },
  { icon: <FaGitAlt />, name: "Git", color: "text-[#f1502f]" },
  { icon: <FaGithub />, name: "GitHub", color: "text-white" },

  { icon: <SiPostman />, name: "Postman", color: "text-[#ff6c37]" },
  { icon: <FaNodeJs />, name: "Node JS", color: "text-[#3c873a]" },
  { icon: <SiExpress />, name: "Express", color: "text-gray-300" },
  { icon: <SiMongodb />, name: "MongoDB", color: "text-[#4db33d]" },
];

const Skills = () => {
  const [page, setPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // responsive pagination logic
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (width < 640) {
        setItemsPerPage(4); // mobile
      } else if (width < 1024) {
        setItemsPerPage(6); // tablet
      } else {
        setItemsPerPage(10); // desktop
      }

      setPage(0); // reset page on resize
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.ceil(skillsData.length / itemsPerPage);

  const visibleSkills = skillsData.slice(
    page * itemsPerPage,
    page * itemsPerPage + itemsPerPage
  );

  return (
    <section id="skills" className="py-16 sm:py-20 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-3 sm:px-4">
        <h2 className="text-center text-2xl sm:text-3xl md:text-4xl font-bold !text-yellow-400 mb-4 sm:mb-6">
          What I Specialize In
        </h2>

        <p className="max-w-2xl mx-auto text-center text-sm sm:text-base text-gray-400 mb-10 sm:mb-14">
          I build modern, responsive, and scalable web applications with a
          strong focus on UI/UX and MERN stack development.
        </p>

        {/* GRID + PAGINATION */}
        <div className="flex gap-4 sm:gap-6 items-start justify-center">
          {/* SKILLS GRID */}
          <div
            className="
              grid
              grid-cols-2
              sm:grid-cols-3
              md:grid-cols-4
              lg:grid-cols-5
              gap-4 sm:gap-5 md:gap-6
              place-items-center
            "
          >
            {visibleSkills.map((skill, index) => (
              <div
                key={index}
                className="
                  bg-[#141414]
                  rounded-lg sm:rounded-xl
                  aspect-square
                  w-27.5 sm:w-35 md:w-38.75 lg:w-42.5
                  flex flex-col items-center justify-center
                  text-center
                  transition
                  hover:-translate-y-1 hover:scale-105
                "
              >
                <span
                  className={`${skill.color}
                    text-2xl
                    sm:text-3xl
                    md:text-4xl
                    lg:text-5xl
                    mb-2
                  `}
                >
                  {skill.icon}
                </span>

                <p className="text-[10px] sm:text-xs md:text-sm text-gray-300">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="relative flex flex-col items-center justify-center w-8">
              {/* Vertical dashed line */}
              <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-gray-600" />

              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className={`
          relative
          z-10
          w-3 h-3
          rounded-full
          my-2
          transition
          ${
            i === page
              ? "bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.9)]"
              : "bg-gray-500 hover:bg-yellow-400"
          }
        `}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Skills;

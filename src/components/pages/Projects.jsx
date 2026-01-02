function Projects() {
  const projects = [
    {
      title: "IK-9 Management System",
      desc: "A versatile management system built for organizations to handle operations, records, and workflows efficiently, offering a wide range of features within a secure and easy-to-use platform.",
      github: "https://github.com/aditya1969-patil/IK-9-System",
    },
    {
      title: "Personal Expense Tracker",
      desc: "A MERN stack expense tracking application that allows users to manage personal income and expenses, visualize spending through line, bar, and pie charts, and set savings goals with real-time progress tracking.",
      github: "https://github.com/aditya1969-patil/Personal-Expense-Tracker",
    },
    {
      title: "Portfolio",
      desc: "A responsive personal portfolio developed using React and Bootstrap to showcase projects and skills, featuring a real-time contact form powered by EmailJS.",
      github: "https://github.com/aditya1969-patil/Portfolio",
    },
  ];

  return (
    <section
      id="projects"
      className="projects py-20  "
    >
      <div className=" max-w-6xl text-white-800 mx-auto px-4">
        {/* Section Heading */}
        <h2 className="project-heading text-3xl font-bold text-center mb-3">
          Projects
        </h2>

        <p className="text-center text-gray-500 max-w-2xl mx-auto mb-14">
          Some of the projects I have built focusing on clean UI, scalability,
          and real-world problem solving.
        </p>

        {/* Cards Grid */}
        <div className="grid gap-8  sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, index) => (
            <div
              key={index}
              className="project-card  rounded-lg p-8 text-center shadow-sm transition-all duration-300"
            >
             

              <h3 className="text-title text-yellow-500 font-semibold mb-2">
                {p.title}
              </h3>

              {/* Red underline like image */}
              <div className="w-10  bg-red-500 mx-auto mb-4"></div>

              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                {p.desc}
              </p>

              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-red-500 hover:underline"
              >
                View Source Code
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

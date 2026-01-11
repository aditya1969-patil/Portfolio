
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
      className="relative py-20 bg-[#080808] overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(255,255,255,0),transparent_40%),radial-gradient(circle_at_right,rgba(247,231,85,0),transparent_50%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        
        <h2 className="text-center text-3xl md:text-4xl font-bold !text-yellow-400 mb-3">
          Projects
        </h2>

        <p className="text-center text-gray-400 max-w-2xl mx-auto mb-14">
          Some of the projects I have built focusing on clean UI, scalability,
          and real-world problem solving.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, index) => (
            <div
              key={index}
              className="bg-[#141414] rounded-xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_35px_rgba(0,0,0,0.25)]"
            >
              <h3 className="text-lg font-semibold !text-blue-400 mb-2">
                {p.title}
              </h3>

              <div className="w-10 h-0.5 bg-red-500 mx-auto mb-4" />

              <p className="text-sm text-gray-500 leading-relaxed mb-6">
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

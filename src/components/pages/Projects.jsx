
function Projects() {
  const projects = [
    {
      title: "ApexLearn — Coaching Institute SaaS",
      desc: "A multi-tenant coaching institute management platform built with Next.js, NestJS and PostgreSQL, with role-based dashboards for owners, admins, teachers, students and parents, fees, attendance, tests and payroll.",
      live: "https://coaching-institute-liard.vercel.app",
      github: "https://github.com/aditya1969-patil/coaching-institute",
    },
    {
      title: "Spendora — Personal Expense Tracker",
      desc: "A MERN stack personal expense tracker PWA with Google login, income and expense tracking, charts, savings goals and offline entry sync.",
      live: "https://spendora-snowy.vercel.app",
      github: "https://github.com/aditya1969-patil/Personal-Expense-Tracker",
    },
    {
      title: "TeamFlow — Team Task Management",
      desc: "A team task management application that helps small teams and freelancers organize work, track tasks and collaborate in one place.",
      live: "https://teamflow-opal-psi.vercel.app",
      github: "https://github.com/aditya1969-patil/teamflow",
    },
    {
      title: "Data Drafter — Back-Office Services",
      desc: "A React website for a freelance Excel, data entry, billing and back-office service for small businesses across India, with pricing, samples and an enquiry form.",
      live: "https://data-drafter.vercel.app",
      github: "https://github.com/aditya1969-patil/data-drafter",
    },
    {
      title: "IK-9 Management System",
      desc: "A versatile management system built for organizations to handle operations, records, and workflows efficiently, offering a wide range of features within a secure and easy-to-use platform.",
      github: "https://github.com/aditya1969-patil/IK-9-System",
    },
    {
      title: "Code Wonders",
      desc: "A web project built to practice modern frontend development with clean UI and responsive design.",
      // TODO: Code Wonders GitHub repo link user se lena hai — code me kahin nahi mila.
      github: null,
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
          {projects.map((p) => (
            <div
              key={p.title}
              className="bg-[#141414] rounded-xl p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_20px_35px_rgba(0,0,0,0.25)] flex flex-col"
            >
              <h3 className="text-lg font-semibold !text-blue-400 mb-2">
                {p.title}
              </h3>

              <div className="w-10 h-0.5 bg-red-500 mx-auto mb-4" />

              <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-1">
                {p.desc}
              </p>

              <div className="flex items-center justify-center gap-5">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-yellow-400 hover:underline"
                  >
                    Visit Live Site
                  </a>
                )}
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-red-500 hover:underline"
                  >
                    View Source Code
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;


import profilPicture from "../../assets/profile_picture.webp";

const About = () => {
  return (
    <section
      id="about"
      className="relative py-20 bg-[#080808] overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(255,255,255,0),transparent_40%),radial-gradient(circle_at_right,rgba(247,231,85,0),transparent_50%)]" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-10">
          
          
          <div className="shrink-0">
            <img
              src={profilPicture}
              alt="Aditya Balaso Patil"
              className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border border-white/10"
            />
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 !text-yellow-500/80">
              About Me
            </h2>

            <p className="text-gray-500 leading-relaxed max-w-3xl">
              Hello, I am{" "}
              <span className="text-yellow-500/70 font-medium">
                Aditya Balaso Patil
              </span>
              , a MERN stack developer based in Mulshi, Pune, Maharashtra. I
              build responsive, user-friendly web applications with React,
              Next.js, Node.js, Express and MongoDB, with a focus on clean,
              optimized and scalable code.
            </p>

            <ul className="mt-6 space-y-2 text-gray-400 text-sm leading-relaxed">
              <li>
                <span className="text-yellow-500/70 font-medium">Education:</span>{" "}
                MCA, DY Patil Agriculture and Technical University, Talsande
                (2023–25, CGPA 7.87); BCS, The New College, Kolhapur
                (2020–23, CGPA 8.39)
              </li>
              <li>
                <span className="text-yellow-500/70 font-medium">Experience:</span>{" "}
                Full Stack Developer Intern at Ishwarya BI Technologies Pvt
                Ltd, with 11 months of hands-on internship experience on
                real-world projects.
              </li>
              <li>
                <span className="text-yellow-500/70 font-medium">Location:</span>{" "}
                Mulshi, Pune, Maharashtra
              </li>
              <li>
                <span className="text-yellow-500/70 font-medium">Phone:</span>{" "}
                <a href="tel:+918149342322" className="hover:text-yellow-400 transition">
                  +91 81493 42322
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

const roles = ["MERN Stack Developer", "Frontend Developer", "Full Stack Developer"];

const Hero = () => {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const typingSpeed = isDeleting ? 40 : 90;

    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex < currentRole.length) {
        setText(currentRole.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (isDeleting && charIndex > 0) {
        setText(currentRole.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (!isDeleting && charIndex === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-[#080808] overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,181,212,0.06),transparent_40%),radial-gradient(circle_at_center,rgba(169,85,247,0.09),transparent_50%)]" />

      <div className="relative z-10 text-center max-w-3xl px-6">

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur border border-white/10 text-sm text-gray-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          Available for Projects
        </div>

       <h1 className="relative z-20 text-4xl sm:text-5xl md:text-7xl font-bold mb-4 !text-amber-400">
  Aditya Balaso Patil
</h1>


        <h2 className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-6">
          <span className="text-yellow-500">&lt;</span>{" "}
          <span className="text-white font-medium">
            {text}
            <span className="animate-pulse">|</span>
          </span>{" "}
          <span className="text-yellow-500">/&gt;</span>
        </h2>

        {/* Description */}
        <p className="text-gray-500 max-w-xl mx-auto mb-10 text-sm sm:text-base leading-relaxed">
          Creating{" "}
          <span className="text-yellow-500/70 font-medium">beautiful</span> and{" "}
          <span className="text-yellow-500/70 font-medium">functional</span> web
          experiences with modern technologies and pixel-perfect design.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <ScrollLink to="projects" smooth duration={600} offset={-80}>
            <button className="px-8 py-3 text-xs tracking-widest uppercase rounded-lg bg-white/5 text-white/80 backdrop-blur border border-white/10 hover:bg-white/10 transition">
              View My Work
            </button>
          </ScrollLink>

          <ScrollLink to="contact" smooth duration={600} offset={-80}>
            <button className="px-8 py-3 text-xs tracking-widest uppercase rounded-lg border border-white/20 text-white/80 backdrop-blur hover:bg-white/10 transition">
              Contact Me
            </button>
          </ScrollLink>

          <a
            href="/resume.pdf"
            download
            className="px-8 py-3 text-xs tracking-widest uppercase rounded-lg bg-yellow-500/90 text-black font-semibold hover:bg-yellow-400 transition"
          >
            Download Resume
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-8 text-gray-200">
          <a
            href="https://github.com/aditya1969-patil"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition"
          >
            <Github />
          </a>
          <a
            href="https://www.linkedin.com/in/aditya-patil-0194842ab/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition"
          >
            <Linkedin />
          </a>
          <a
            href="mailto:adityapatil9355@gmail.com"
            className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition"
          >
            <Mail />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

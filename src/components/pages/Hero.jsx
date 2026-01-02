import { useEffect, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";

const roles = ["Frontend Developer", "Full Stack Developer"];

const Hero = () => {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let typingSpeed = isDeleting ? 40 : 90;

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
      className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="relative z-10 text-center max-w-3xl px-6">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur border border-white/10 text-sm text-gray-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          Available for Projects
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          <span className="name">Aditya</span>
        </h1>

        {/* Role with Typewriter */}
        <h2 className="name-sub text-xl md:text-2xl text-gray-400 mb-6">
          <span className="text-yellow-500">&lt;</span>{" "}
          <span className="text-white font-medium">
            {text}
            <span className="blinking-cursor">|</span>
          </span>{" "}
          <span className="text-yellow-500">/&gt;</span>
        </h2>

        {/* Description */}
        <p className="text-gray-600 max-w-xl mx-auto mb-10">
          Creating <span className="text-d font-medium">beautiful</span> and{" "}
          <span className="text-d font-medium">functional</span> web experiences
          with modern technologies and pixel-perfect design.
        </p>

        <div className="flex items-center justify-center gap-4 mb-12">
          <ScrollLink to="projects" smooth={true} duration={600} offset={-80}>
            <button className="btn-w">View My Work</button>
          </ScrollLink>

          <ScrollLink to="contact" smooth={true} duration={600} offset={-80}>
            <button className="btn-c">Contact Me</button>
          </ScrollLink>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-9 text-gray-100">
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
            target="_blank"
            rel="noopener noreferrer"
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

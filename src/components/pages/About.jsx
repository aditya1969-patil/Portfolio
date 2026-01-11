
import profilPicture from "../../assets/profile_picture.png";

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
              alt="my profile"
              className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border border-white/10"
            />
          </div>

          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 !text-yellow-500/80">
              About Me
            </h2>

            <p className="text-gray-500 leading-relaxed max-w-3xl">
              Hello, I am{" "}
              <span className="text-yellow-500/70 font-medium">Aditya</span>, a
              passionate Frontend Developer with strong expertise in modern web
              technologies, capable of building responsive, user-friendly, and
              efficient web applications. I recently completed my MCA and hold
              an 11-month internship experience, where I gained hands-on
              exposure to real-world projects and enhanced my problem-solving
              and development skills. With a solid foundation in creating
              clean, optimized, and scalable code, I am eager to contribute my
              knowledge and continuously grow as a professional in the field of
              web development.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

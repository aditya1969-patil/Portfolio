import profilPicture from "../../assets/profile_picture.jpg";

import {
  faHtml5,
  faCss3Alt,
  faJs,
  faReact,
  faBootstrap,
  faNodeJs,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";

const About = () => {
  return (
    <section id="about" className="about-section  py-20">
      {/* container only for content */}
      <div className="container text-center">

        {/* ABOUT ROW */}
        <div className="row align-items-center">
          <div className="col-12 col-md-4 mb-4 mb-md-0">
            <img
              src={profilPicture}
              className="img-fluid rounded-circle about-img"
              alt="my profile"
            />
          </div>

          <div className="col-12 col-md-8">
            <h2 className="name fw-bold mb-3">About Me</h2>
            <p className="lead text-gray-600">
              Hello, I am <span className="text-d">Aditya</span>, a passionate Frontend Developer with strong
              expertise in modern web technologies, capable of building
              responsive, user-friendly, and efficient web applications. I
              recently completed my MCA and hold an 11-month internship
              experience, where I gained hands-on exposure to real-world
              projects and enhanced my problem-solving and development skills.
              With a solid foundation in creating clean, optimized, and scalable
              code, I am eager to contribute my knowledge and continuously grow
              as a professional in the field of web development.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;

import Navbar from "./components/common/Navbar";
import Hero from "./components/pages/Hero";
import About from "./components/pages/About";
import Projects from "./components/pages/Projects";
// import Skills from "./components/pages/Skills";
import Contact from "./components/pages/Contact";
import Footer from "./components/common/Footer";  
import './App.css';
import './index.css';
import Skills from "./components/pages/Skills";
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills/>
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;

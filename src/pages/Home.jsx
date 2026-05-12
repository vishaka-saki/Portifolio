import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Projects from "./Projects";
import Contact from "./Contact";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h3 data-aos="fade-down" data-aos-delay="100">I am</h3>

        <h1 data-aos="fade-right" data-aos-delay="300">
          Vishaka
          <br />
          Gajawada
        </h1>

        <p data-aos="fade-up" data-aos-delay="500">
          Full Stack Developer focused on creating
          <span className="highlight"> clean digital experiences</span>,
          scalable web applications, and thoughtful user interfaces with modern
          technologies.
        </p>

        <br />

        <div className="hero-buttons" data-aos="fade-up" data-aos-delay="700">
          {/* <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="resume-btn"
          >
            Resume
          </a> */}

          <a href="#contact" className="resume-btn">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
}

export default Home;

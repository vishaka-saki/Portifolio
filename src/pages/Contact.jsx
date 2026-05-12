import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact">
      <h2 data-aos="fade-right">Contact</h2>

      <p data-aos="fade-up" data-aos-delay="100">
        Feel free to reach out for collaborations, opportunities, or simply to
        connect.
      </p>

      <div className="contact-links" data-aos="fade-up" data-aos-delay="200">
        <a href="https://github.com/vishaka-saki" target="_blank" rel="noreferrer">
          <FaGithub /> GitHub
        </a>

        <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
          <FaLinkedin /> LinkedIn
        </a>

        <a href="mailto:yourmail@gmail.com">
          <FaEnvelope /> Email
        </a>
      </div>
    </section>
  );
}

export default Contact;

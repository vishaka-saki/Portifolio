function Projects() {
  const projects = [
    {
      title: "Fresh Picks",
      desc: "A fast grocery delivery platform UI focused on clean UX and modern interfaces.",
    },

    {
      title: "Attendance Management System",
      desc: "A responsive management system designed to automate attendance tracking.",
    },

    {
      title: "etsy clone",
      desc: "A responsive management system designed to automate attendance tracking.",
    },
    

  ];

  return (
    <section id="projects">
      <h2 data-aos="fade-right">Projects</h2>

      <div className="card-grid">
        {projects.map((project, index) => (
          <div className="card" key={index} data-aos="fade-up" data-aos-delay={index * 150}>
            <h3 className="project-title">{project.title}</h3>

            <p>{project.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;

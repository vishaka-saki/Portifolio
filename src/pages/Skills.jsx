import { 
  SiReact, SiJavascript, SiPython, SiHtml5, SiCss, SiLaravel, SiGithub,
  SiPhp, SiNextdotjs, SiRedux, SiVuedotjs, SiNodedotjs, SiMysql, SiSqlite, 
  SiMongodb, SiExpress, SiTypescript, SiCplusplus, SiC
} from "react-icons/si";
import { FaCode } from "react-icons/fa";

function Skills() {
  const skills = [
    { name: "React JS", icon: <SiReact />, color: "#61DAFB", url: "https://react.dev/" },
    { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "Python", icon: <SiPython />, color: "#3776AB", url: "https://www.python.org/" },
    { name: "HTML", icon: <SiHtml5 />, color: "#E34F26", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { name: "CSS", icon: <SiCss />, color: "#1572B6", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    { name: "DSA", icon: <FaCode />, color: "#4CAF50", url: "https://en.wikipedia.org/wiki/Data_structure" },
    { name: "Laravel", icon: <SiLaravel />, color: "#FF2D20", url: "https://laravel.com/" },
    { name: "Git & GitHub", icon: <SiGithub />, color: "#181717", url: "https://github.com/" },
    { name: "PHP", icon: <SiPhp />, color: "#777BB4", url: "https://www.php.net/" },
    { name: "Next.js", icon: <SiNextdotjs />, color: "#181717", url: "https://nextjs.org/" },
    { name: "Redux", icon: <SiRedux />, color: "#764ABC", url: "https://redux.js.org/" },
    { name: "Vue.js", icon: <SiVuedotjs />, color: "#4FC08D", url: "https://vuejs.org/" },
    { name: "Node.js", icon: <SiNodedotjs />, color: "#339933", url: "https://nodejs.org/" },
    { name: "MySQL", icon: <SiMysql />, color: "#4479A1", url: "https://www.mysql.com/" },
    { name: "SQLite", icon: <SiSqlite />, color: "#003B57", url: "https://www.sqlite.org/" },
    { name: "MongoDB", icon: <SiMongodb />, color: "#47A248", url: "https://www.mongodb.com/" },
    { name: "Express.js", icon: <SiExpress />, color: "#181717", url: "https://expressjs.com/" },
    { name: "TypeScript", icon: <SiTypescript />, color: "#3178C6", url: "https://www.typescriptlang.org/" },
    { name: "C++", icon: <SiCplusplus />, color: "#00599C", url: "https://isocpp.org/" },
    { name: "C", icon: <SiC />, color: "#A8B9CC", url: "https://en.wikipedia.org/wiki/C_(programming_language)" },
  ];

  return (
    <section id="skills">
      <h2 data-aos="fade-right">Skills</h2>

      <div className="skill-grid">
        {skills.map((skill, index) => (
          <a 
            href={skill.url} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="skill-card" 
            key={index} 
            title={skill.name}
            data-aos="zoom-in"
            data-aos-delay={index * 50}
          >
            <div className="skill-card-icon" style={{ color: skill.color }}>
              {skill.icon}
            </div>
            <p className="skill" style={{ fontSize: "0.75rem", color: "gray", margin: 0 }}>{skill.name}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Skills;

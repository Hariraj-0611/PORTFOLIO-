import { FaPython, FaJava, FaDatabase, FaReact, FaHtml5, FaCss3Alt, FaJs, FaGitAlt } from 'react-icons/fa';
import { SiPowerbi, SiTableau, SiVisualstudiocode } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming',
      skills: [
        { name: 'Python', icon: <FaPython />, color: 'icon-blue' },
        { name: 'Java', icon: <FaJava />, color: 'icon-red' },
      ]
    },
    {
      title: 'Data Analytics',
      skills: [
        { name: 'SQL', icon: <FaDatabase />, color: 'icon-orange' },
        { name: 'Power BI', icon: <SiPowerbi />, color: 'icon-yellow' },
        { name: 'Tableau', icon: <SiTableau />, color: 'icon-blue' },
      ]
    },
    {
      title: 'Web Development',
      skills: [
        { name: 'HTML', icon: <FaHtml5 />, color: 'icon-orange' },
        { name: 'CSS', icon: <FaCss3Alt />, color: 'icon-blue' },
        { name: 'JavaScript', icon: <FaJs />, color: 'icon-yellow' },
        { name: 'React', icon: <FaReact />, color: 'icon-cyan' },
      ]
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', icon: <FaGitAlt />, color: 'icon-orange' },
        { name: 'VS Code', icon: <SiVisualstudiocode />, color: 'icon-blue' },
      ]
    }
  ];

  return (
    <section id="skills">
      <div className="skills-container">
        <h2 className="skills-title">Skills & Technologies</h2>
        <div className="skills-grid">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-category">
              <h3 className="category-title">{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="skill-card">
                    <div className="skill-content">
                      <div className={`skill-icon ${skill.color}`}>
                        {skill.icon}
                      </div>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

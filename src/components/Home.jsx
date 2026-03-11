import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Home = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home">
      <div className="home-container">
        <h1 className="home-title">Hari Raj</h1>
        <p className="home-subtitle">IT Student | Data Analytics Enthusiast</p>
        <p className="home-description">
          Passionate about transforming data into insights and building modern web applications. 
          Exploring the intersection of data analytics and web development to create impactful solutions.
        </p>
        <div className="home-buttons">
          <button onClick={() => scrollToSection('skills')} className="btn-primary">
            View Skills
          </button>
          <button onClick={() => scrollToSection('about')} className="btn-secondary">
            Contact
          </button>
        </div>
        <div className="social-links">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <FaGithub size={32} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <FaLinkedin size={32} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;

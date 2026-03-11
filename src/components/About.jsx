const About = () => {
  return (
    <section id="about">
      <div className="about-container">
        <h2 className="about-title">About Me</h2>
        <div className="about-content">
          <div className="about-image-container">
            <div className="about-image">HR</div>
          </div>
          <div className="about-text">
            <p>
              I'm a third-year IT student with a deep passion for technology and innovation. 
              My journey in tech has been driven by curiosity and a desire to solve real-world problems 
              through data and code.
            </p>
            <p>
              I specialize in data analytics, working with tools like <span className="highlight">Python</span>, 
              <span className="highlight"> SQL</span>, 
              <span className="highlight"> Power BI</span>, and 
              <span className="highlight"> Tableau</span> to extract meaningful insights from data. 
              On the development side, I enjoy building responsive and interactive web applications using 
              <span className="highlight"> React</span> and modern web technologies.
            </p>
            <p>
              I'm constantly learning and exploring new technologies, always eager to take on challenges 
              that push my boundaries and help me grow as a developer and analyst.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import { useState, useEffect } from 'react';
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const dataAnalyticsProjects = [
    {
      title: 'Comprehensive Investment Dashboard',
      description: 'Designed a comprehensive Power BI dashboard highlighting investment insights and key metrics. Sharpened skills in data visualization, KPI tracking, and analytical storytelling while delivering actionable value.',
      tech: ['Power BI', 'Data Visualization', 'Analytics']
    },
    {
      title: 'Energy Consumption Dashboard',
      description: 'Interactive Power BI dashboard analyzing energy usage across buildings and cities in the United States (2016–2019). Visualized consumption trends for Water, Electricity, and Gas with geographic insights and efficiency metrics.',
      tech: ['Power BI', 'SQL', 'Excel', 'Data Analytics']
    },
    {
      title: 'Road Accident Dashboard',
      description: 'Developed an interactive Excel dashboard to analyze accident data, providing insights into casualties, vehicle types, road conditions, and contributing factors. Delivered actionable insights for improving road safety and policy decisions.',
      tech: ['Excel', 'Data Visualization', 'Analytics']
    },
    {
      title: 'EV Charging Station Analytics Hub',
      description: 'Developed an interactive dashboard to analyze global EV charging infrastructure, usage statistics, and operator performance. Visualized geographic distribution, tracked KPIs, and compared charger types with sustainability insights.',
      tech: ['Power BI', 'SQL', 'Excel', 'Data Analytics', 'Sustainability']
    },
    {
      title: 'Customer Trends Data Analysis Dashboard',
      description: 'Developed an interactive Power BI dashboard to analyze customer behavior, purchase patterns, and subscription trends. Used Python (Pandas) for data cleaning and PostgreSQL for database management. Delivered actionable insights for marketing and business decisions.',
      tech: ['Python', 'Pandas', 'PostgreSQL', 'Power BI', 'Data Visualization']
    }
  ];

  const fullStackProjects = [
    {
      title: 'Smart Placement Management System',
      description: 'Developed a full-stack web application to streamline student placement processes with role-based access and analytics. Built with React, Django REST Framework, and SQL database with features like bulk upload, dashboard analytics, and placement tracking.',
      tech: ['React', 'Tailwind CSS', 'Django REST', 'SQL', 'Full-Stack Development']
    },
    {
      title: 'Campus Resource Management System',
      description: 'Designed and developed a full-stack web application to efficiently manage campus resources, facilities, and student services. Built with React, Django REST Framework, and SQL with modules for facility booking, resource tracking, and usage analytics.',
      tech: ['React', 'Tailwind CSS', 'Django REST', 'SQL', 'Full-Stack Development']
    },
    {
      title: 'Leave Management System',
      description: 'Built a responsive leave management application using React for managing employee leave requests, approvals, and tracking. Features include leave application forms, approval workflows, leave balance tracking, and calendar integration with a clean, intuitive user interface.',
      tech: ['React', 'JavaScript', 'CSS', 'Frontend Development']
    }
  ];

  return (
    <div>
      {/* Navbar */}
      <nav className={scrolled ? 'scrolled' : 'transparent'}>
        <div className="nav-container">
          <div className="nav-content">
            <div className="nav-logo-section">
              <div className="nav-logo">
                <span className="logo-text">HARIRAJ P</span>
              </div>
            </div>
            <div className="nav-links">
              <button 
                onClick={() => scrollToSection('home')}
                className={activeSection === 'home' ? 'active' : ''}
              >
                <span className="nav-icon">🏠</span>
                <span>Home</span>
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className={activeSection === 'about' ? 'active' : ''}
              >
                <span className="nav-icon">👤</span>
                <span>About</span>
              </button>
              <button 
                onClick={() => scrollToSection('experience')}
                className={activeSection === 'experience' ? 'active' : ''}
              >
                <span className="nav-icon">💼</span>
                <span>Experience</span>
              </button>
              <button 
                onClick={() => scrollToSection('skills')}
                className={activeSection === 'skills' ? 'active' : ''}
              >
                <span className="nav-icon">⚡</span>
                <span>Skills</span>
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className={activeSection === 'projects' ? 'active' : ''}
              >
                <span className="nav-icon">💼</span>
                <span>Projects</span>
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className={`contact-btn ${activeSection === 'contact' ? 'active' : ''}`}
              >
                <span>Contact Me</span>
              </button>
              <button 
                onClick={toggleDarkMode}
                className="theme-toggle"
                aria-label="Toggle dark mode"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home">
        <div className="home-container-new">
          <div className="home-left">
            <div className="home-badge">👋 Hello, I'm</div>
            <h1 className="home-title-new">HARIRAJ P</h1>
            <div className="typing-container">
              <span className="typing-text">IT Student</span>
            </div>
            <p className="home-description-new">
              Aspiring Data Analyst and Python Full Stack Developer with strong skills in Python, SQL, and Power BI. Passionate about analyzing data and building scalable web applications to solve real-world problems.
            </p>
            <div className="home-buttons">
              <button onClick={() => scrollToSection('projects')} className="btn-primary">
                <span>View Projects</span>
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z"/>
                </svg>
              </button>
              <a href="/resume.pdf" download="Hariraj_Resume.pdf" className="btn-secondary">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5z"/>
                  <path d="M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708l3 3z"/>
                </svg>
                <span>Download Resume</span>
              </a>
              <button onClick={() => scrollToSection('contact')} className="btn-secondary">
                <span>Get In Touch</span>
              </button>
            </div>
            <div className="social-links-new">
              <a href="https://github.com/Hariraj-0611" target="_blank" rel="noopener noreferrer" title="GitHub">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/in/hariraj-p" target="_blank" rel="noopener noreferrer" title="LinkedIn">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                </svg>
              </a>
              <a href="mailto:rajhariraj78@gmail.com" target="_blank" rel="noopener noreferrer" title="Email">
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/>
                </svg>
              </a>
            </div>
          </div>
          <div className="home-right">
            <div className="profile-image-container">
              <div className="profile-image-main">
                <img src="/profile.jpg" alt="Hariraj P - Data Analyst" onError={(e) => {e.target.src='https://via.placeholder.com/400x400/1a365d/ffffff?text=Add+Your+Photo'}} />
              </div>
              <div className="image-decoration decoration-1"></div>
              <div className="image-decoration decoration-2"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <div className="about-container">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Get to know more about my journey and passion</p>
          <div className="about-content-new">
            <div className="about-text">
              <p>
                I am a final-year Bachelor of Technology student in Information Technology with a strong interest in Data Analytics and Full Stack Development. I have developed solid technical skills in <span className="highlight">Python</span>, <span className="highlight">SQL</span>, <span className="highlight">Power BI</span>, and modern web technologies, enabling me to work on both data-driven analysis and application development.
              </p>
              <p>
                I enjoy analyzing data, creating interactive dashboards, and building scalable web applications that solve real-world problems. Through academic projects, hackathons, and continuous self-learning, I have gained hands-on experience in developing practical solutions and improving my problem-solving abilities.
              </p>
              <p>
                I am particularly interested in transforming raw data into meaningful insights and building applications that support better decision-making. As a motivated learner, I am always exploring new tools and technologies like <span className="highlight">React</span> and <span className="highlight">Tableau</span> to enhance my technical expertise and prepare for a career in the technology industry.
              </p>
              <div className="about-highlights">
                <div className="highlight-item">
                  <span className="highlight-icon">🎓</span>
                  <span>Final Year IT Student</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">💼</span>
                  <span>Open to Internships</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">🚀</span>
                  <span>Quick Learner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience">
        <div className="experience-container">
          <h2 className="section-title">Internship Experience</h2>
          <p className="section-subtitle">Professional experience and learning journey</p>
          
          <div className="experience-timeline">
            <div className="experience-card">
              <div className="experience-header">
                <div className="experience-icon">🚀</div>
                <div className="experience-title-section">
                  <h3 className="experience-role">Data Analytics Intern</h3>
                  <p className="experience-company">Tech Vedhu</p>
                </div>
              </div>
              <div className="experience-duration">
                <span className="duration-icon">📅</span>
                <span>15th September 2025 – 27th October 2025</span>
              </div>
              <div className="experience-description">
                <p>Successfully completed internship training in Data Analytics, demonstrating enthusiasm and commitment to learning. Worked on real-world datasets, applied analytical techniques, and built dashboards to support decision-making.</p>
                <ul className="experience-highlights">
                  <li>Cleaned and transformed raw datasets for accurate reporting</li>
                  <li>Designed interactive dashboards in Power BI for performance tracking</li>
                  <li>Wrote optimized SQL queries to extract insights efficiently</li>
                  <li>Conducted exploratory analysis in Python to identify trends</li>
                </ul>
              </div>
              <div className="experience-skills">
                <span className="exp-skill-tag">Power BI</span>
                <span className="exp-skill-tag">Python</span>
                <span className="exp-skill-tag">SQL</span>
                <span className="exp-skill-tag">Excel</span>
              </div>
            </div>

            <div className="experience-card">
              <div className="experience-header">
                <div className="experience-icon">🔒</div>
                <div className="experience-title-section">
                  <h3 className="experience-role">Zero Trust Cloud Security Intern</h3>
                  <p className="experience-company">K.S. Rangasamy College of Technology</p>
                  <p className="experience-subtext">(Virtual Internship supported by Zscaler, AICTE, EduSkills)</p>
                </div>
              </div>
              <div className="experience-duration">
                <span className="duration-icon">📅</span>
                <span>April 2025 – June 2025</span>
              </div>
              <div className="experience-description">
                <p>Completed a 10-week virtual internship focused on Zero Trust Cloud Security. Gained hands-on exposure to cloud infrastructure, identity management, and security frameworks. Applied theoretical concepts to practical scenarios and collaborated in a structured learning environment.</p>
                <ul className="experience-highlights">
                  <li>Implemented Zero Trust principles for secure access management</li>
                  <li>Explored cloud security policies and compliance frameworks</li>
                  <li>Configured role-based access controls to strengthen data protection</li>
                  <li>Analyzed real-world case studies on cloud threats and mitigation strategies</li>
                </ul>
              </div>
              <div className="experience-skills">
                <span className="exp-skill-tag">Cloud Security</span>
                <span className="exp-skill-tag">Zero Trust</span>
                <span className="exp-skill-tag">Zscaler</span>
                <span className="exp-skill-tag">Identity Management</span>
              </div>
            </div>

            <div className="experience-card">
              <div className="experience-header">
                <div className="experience-icon">🐍</div>
                <div className="experience-title-section">
                  <h3 className="experience-role">Python Development Intern</h3>
                  <p className="experience-company">CodexIntern</p>
                  <p className="experience-subtext">(Virtual Internship Program)</p>
                </div>
              </div>
              <div className="experience-duration">
                <span className="duration-icon">📅</span>
                <span>3rd February 2025 – 10th March 2025</span>
              </div>
              <div className="experience-description">
                <p>Actively participated in a 6-week virtual internship focused on Python Development. Gained practical exposure to coding standards, debugging, and building small-scale applications. Applied core Python concepts to real-world tasks and strengthened problem-solving skills.</p>
                <ul className="experience-highlights">
                  <li>Developed Python scripts for automation and data handling</li>
                  <li>Implemented object-oriented programming concepts in project tasks</li>
                  <li>Debugged and optimized code for efficiency and readability</li>
                  <li>Explored libraries such as Pandas, NumPy, and Tkinter for practical applications</li>
                </ul>
              </div>
              <div className="experience-skills">
                <span className="exp-skill-tag">Python</span>
                <span className="exp-skill-tag">OOP</span>
                <span className="exp-skill-tag">Pandas</span>
                <span className="exp-skill-tag">NumPy</span>
              </div>
            </div>

            <div className="experience-card">
              <div className="experience-header">
                <div className="experience-icon">🌱</div>
                <div className="experience-title-section">
                  <h3 className="experience-role">Artificial Intelligence & Data Analytics Intern (Green Skills)</h3>
                  <p className="experience-company">AICTE – Shell India Markets Pvt Ltd – Edunet Foundation</p>
                  <p className="experience-subtext">(Skills4Future Program)</p>
                </div>
              </div>
              <div className="experience-duration">
                <span className="duration-icon">📅</span>
                <span>16th December 2024 – 16th January 2025</span>
              </div>
              <div className="experience-description">
                <p>Completed a 4-week virtual internship focused on Artificial Intelligence and Data Analytics with Green Skills. Learned to apply AI techniques for sustainable solutions and explored data-driven approaches to environmental challenges.</p>
                <ul className="experience-highlights">
                  <li>Built simple machine learning models to analyze sustainability-related datasets</li>
                  <li>Applied Python (Pandas, NumPy, Scikit-learn) for data preprocessing and model training</li>
                  <li>Designed visualizations in Power BI/Excel to highlight energy efficiency trends</li>
                  <li>Explored AI use cases in renewable energy and carbon footprint reduction</li>
                </ul>
              </div>
              <div className="experience-skills">
                <span className="exp-skill-tag">Python</span>
                <span className="exp-skill-tag">Machine Learning</span>
                <span className="exp-skill-tag">Power BI</span>
                <span className="exp-skill-tag">Excel</span>
              </div>
            </div>

            <div className="experience-card">
              <div className="experience-header">
                <div className="experience-icon">🌐</div>
                <div className="experience-title-section">
                  <h3 className="experience-role">Web Development Intern</h3>
                  <p className="experience-company">CodSoft</p>
                  <p className="experience-subtext">(Virtual Internship Program)</p>
                </div>
              </div>
              <div className="experience-duration">
                <span className="duration-icon">📅</span>
                <span>15th April 2024 – 15th May 2024</span>
              </div>
              <div className="experience-description">
                <p>Completed a 4-week internship in Web Development, gaining practical experience in front-end design and responsive layouts. Contributed to projects by building and refining user interfaces, ensuring clean code practices, and improving usability.</p>
                <ul className="experience-highlights">
                  <li>Developed responsive web pages using HTML, CSS, and JavaScript</li>
                  <li>Implemented interactive features to enhance user experience</li>
                  <li>Collaborated on project tasks, ensuring timely delivery and quality standards</li>
                  <li>Applied debugging and optimization techniques for smoother performance</li>
                </ul>
              </div>
              <div className="experience-skills">
                <span className="exp-skill-tag">HTML</span>
                <span className="exp-skill-tag">CSS</span>
                <span className="exp-skill-tag">JavaScript</span>
                <span className="exp-skill-tag">Responsive Design</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills">
        <div className="skills-container">
          <h2 className="section-title">Skills & Technologies</h2>
          <p className="section-subtitle">Tools and technologies I work with</p>
          
          <div className="skills-wrapper">
            {/* Data Analytics Tools */}
            <div className="skill-section">
              <div className="skill-section-header">
                <span className="section-icon">📊</span>
                <h3>Data Analysis Tools</h3>
              </div>
              <div className="skill-grid">
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">📊</span>
                    <span className="skill-title">Microsoft Power BI</span>
                  </div>
                  <p className="skill-desc">Dashboard & reports creation</p>
                </div>
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">📈</span>
                    <span className="skill-title">Tableau</span>
                  </div>
                  <p className="skill-desc">Data visualization</p>
                </div>
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">📑</span>
                    <span className="skill-title">Microsoft Excel</span>
                  </div>
                  <p className="skill-desc">Data cleaning, pivot tables, charts</p>
                </div>
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">🗄️</span>
                    <span className="skill-title">SQL</span>
                  </div>
                  <p className="skill-desc">Database queries & management</p>
                </div>
              </div>
            </div>

            {/* Python Programming */}
            <div className="skill-section">
              <div className="skill-section-header">
                <span className="section-icon">🐍</span>
                <h3>Python Programming</h3>
              </div>
              <div className="skill-grid">
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">🐼</span>
                    <span className="skill-title">Pandas</span>
                  </div>
                  <p className="skill-desc">Data cleaning & manipulation</p>
                </div>
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">🔢</span>
                    <span className="skill-title">NumPy</span>
                  </div>
                  <p className="skill-desc">Numerical analysis</p>
                </div>
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">📊</span>
                    <span className="skill-title">Matplotlib</span>
                  </div>
                  <p className="skill-desc">Data visualization</p>
                </div>
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">📉</span>
                    <span className="skill-title">Seaborn</span>
                  </div>
                  <p className="skill-desc">Statistical visualization</p>
                </div>
              </div>
            </div>

            {/* Web Development */}
            <div className="skill-section">
              <div className="skill-section-header">
                <span className="section-icon">💻</span>
                <h3>Web Development</h3>
              </div>
              <div className="skill-grid">
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">🌐</span>
                    <span className="skill-title">HTML & CSS</span>
                  </div>
                  <p className="skill-desc">Responsive web design</p>
                </div>
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">⚡</span>
                    <span className="skill-title">JavaScript</span>
                  </div>
                  <p className="skill-desc">Interactive web applications</p>
                </div>
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">⚛️</span>
                    <span className="skill-title">React</span>
                  </div>
                  <p className="skill-desc">Modern UI development</p>
                </div>
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">🎯</span>
                    <span className="skill-title">Django</span>
                  </div>
                  <p className="skill-desc">Python web framework</p>
                </div>
                <div className="skill-item">
                  <div className="skill-item-header">
                    <span className="skill-emoji">📦</span>
                    <span className="skill-title">Git</span>
                  </div>
                  <p className="skill-desc">Version control</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <div className="projects-container">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Some of my recent work and personal projects</p>
          
          {/* Data Analytics Projects */}
          <div className="project-category-section">
            <div className="category-header">
              <span className="category-icon">📊</span>
              <h3 className="category-title">Data Analytics Projects</h3>
            </div>
            <div className="projects-grid">
              {dataAnalyticsProjects.map((project, idx) => (
                <div key={idx} className="project-card">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, techIdx) => (
                      <span key={techIdx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href="https://github.com/Hariraj-0611" target="_blank" rel="noopener noreferrer" className="project-link">View Details →</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Full Stack Projects */}
          <div className="project-category-section">
            <div className="category-header">
              <span className="category-icon">💻</span>
              <h3 className="category-title">Full Stack Development Projects</h3>
            </div>
            <div className="projects-grid">
              {fullStackProjects.map((project, idx) => (
                <div key={idx} className="project-card">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech, techIdx) => (
                      <span key={techIdx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href="https://github.com/Hariraj-0611" target="_blank" rel="noopener noreferrer" className="project-link">View Details →</a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <div className="contact-container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Let's connect and discuss opportunities</p>
          
          <div className="contact-content">
            {/* Contact Info Cards */}
            <div className="contact-info-grid">
              <div className="contact-card">
                <div className="contact-card-icon">📧</div>
                <h3 className="contact-card-title">Email</h3>
                <a href="mailto:rajhariraj78@gmail.com" className="contact-card-link">
                  rajhariraj78@gmail.com
                </a>
              </div>
              
              <div className="contact-card">
                <div className="contact-card-icon">📱</div>
                <h3 className="contact-card-title">Phone</h3>
                <a href="tel:+919344645445" className="contact-card-link">
                  +91 93446 45445
                </a>
              </div>
              
              <div className="contact-card">
                <div className="contact-card-icon">📍</div>
                <h3 className="contact-card-title">Location</h3>
                <p className="contact-card-text">Tamil Nadu, India</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="contact-social-section">
              <h3 className="contact-social-title">Connect on Social Media</h3>
              <div className="contact-social-grid">
                <a href="https://www.linkedin.com/in/hariraj-p" target="_blank" rel="noopener noreferrer" className="contact-social-card">
                  <svg width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                  </svg>
                  <div className="contact-social-info">
                    <h4>LinkedIn</h4>
                    <p>Connect professionally</p>
                  </div>
                </a>
                
                <a href="https://github.com/Hariraj-0611" target="_blank" rel="noopener noreferrer" className="contact-social-card">
                  <svg width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/>
                  </svg>
                  <div className="contact-social-info">
                    <h4>GitHub</h4>
                    <p>View my projects</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Message CTA */}
            <div className="contact-message-section">
              <h3 className="contact-message-title">Ready to Start a Conversation?</h3>
              <p className="contact-message-text">
                I'm currently looking for new opportunities and my inbox is always open. Whether you have a question or just want to say hi, feel free to reach out!
              </p>
              <div className="contact-cta-buttons">
                <a href="mailto:rajhariraj78@gmail.com" className="btn-primary">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M.05 3.555A2 2 0 0 1 2 2h12a2 2 0 0 1 1.95 1.555L8 8.414.05 3.555ZM0 4.697v7.104l5.803-3.558L0 4.697ZM6.761 8.83l-6.57 4.027A2 2 0 0 0 2 14h12a2 2 0 0 0 1.808-1.144l-6.57-4.027L8 9.586l-1.239-.757Zm3.436-.586L16 11.801V4.697l-5.803 3.546Z"/>
                  </svg>
                  <span>Email Me</span>
                </a>
                <a href="https://www.linkedin.com/in/hariraj-p" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/>
                  </svg>
                  <span>Message on LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2024 Hariraj. All rights reserved.</p>
          <p>Built with React & CSS</p>
        </div>
      </footer>
    </div>
  )
}

export default App

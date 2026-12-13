import { useEffect } from 'react';
import './App.css';

const skills = [
  'HTML5',
  'CSS3',
  'JavaScript(ES6+)',
  'React.js',
  'Python',
  'Git',
  'GitHub',
  'Visual Studio Code',
  'NodeJs',
  'MongoDB',
  'SQL',
];

const experiences = [
  {
    role: 'Web Development Intern',
    company: 'Technoladders Solutions',
    duration: 'June 2023 – July 2023',
    points: [
      'Designed and developed responsive web pages using HTML, CSS, and JavaScript.',
      'Participated in real-world web development projects and requirement analysis.',
      'Improved user interface consistency and responsive layouts across devices.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'V Net Technologies',
    duration: 'June 2025 – June 2026',
    points: [
      'Developed and maintained responsive web applications for desktop, tablet, and mobile platforms.',
      'Built reusable user interface components using React.js, HTML5, CSS3, and JavaScript.',
      'Improved application performance through code optimization and efficient component design.',
      'Collaborated with team members and managed source code using Git and GitHub.',
    ],
  },
];

const projects = [
  {
    number: '01',
    name: 'Personal Portfolio Website',
    category: 'Frontend Development',
    description:
      'A responsive personal portfolio developed using React.js and CSS to showcase professional experience, technical skills, education, and development work.',
    technologies: ['React.js', 'JavaScript', 'CSS3'],
    status: 'Live',
    liveDemo: 'https://anushiya-portfolio-live.vercel.app/',
    github: 'https://github.com/anushiya-168/anushiya-portfolio',
  },
  {
    number: '02',
    name: 'Helpdesk Management System',
    category: 'Full-Stack Development',
    description:
      'A full-stack helpdesk application for managing support tickets, with user authentication, role-based staff tools, ticket status and priority updates, and password recovery.',
    technologies: ['React.js', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/anushiya-168/helpdesk-management-system',
  },

  {
    number: '03',
    name: 'LoveSync -Love compatibility app',
    category: 'Python Development',
    description:
      'A Python-based love compatibility application that analyzes compatibility using names, personality traits, and zodiac signs. It provides compatibility scores, personalized relationship insights, compatibility history, and downloadable PDF reports.',
    technologies:['Python', 'Streamlit', 'SQLite', 'SHA-256', 'ReportLab'],
    github: 'https://github.com/anushiya-168/LoveSync',
    liveDemo: 'https://lovesync.streamlit.app/',
  },
];

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function App() {
  useEffect(() => {
  const elements = document.querySelectorAll(
    '.section-heading, .about-content, .skill-card, .experience-card, .project-card, .education-card, .contact-section'
  );

  elements.forEach((element, index) => {
    element.classList.add('scroll-reveal');
    element.style.transitionDelay = `${(index % 4) * 100}ms`;
  });

  if (!('IntersectionObserver' in window)) {
    elements.forEach((element) => {
      element.classList.add('is-visible');
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((element) => observer.observe(element));

  return () => observer.disconnect();
}, []);
  return (
    <div className="portfolio">

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo">
          ANUSHIYA R<span>.</span>
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>

        {/* Hero */}
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="availability">
              <span className="availability-dot"></span>
              FULLSTACK DEVELOPER
            </span>

            <p className="hero-intro">Hello, I'm</p>

            <h1>
              <span>Anushiya.R</span>
            </h1>

            <h2>
              Building responsive and
              <br />
              user-focused web experiences.
            </h2>

            <p className="hero-description">
              B.Tech Information Technology graduate with
              professional experience in fullstack development.
              Passionate about building modern web applications
              and creating intuitive digital experiences.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="primary-btn">
                Explore My Work <span>↗</span>
              </a>

              <a href="#contact" className="secondary-btn">
                Get In Touch
              </a>

              <a
                href="/AnushiyaR-Resume.pdf"
                download="AnushiyaR-Resume.pdf"
                className="primary-btn"
              >
                Download Resume ↓
              </a>

              <a
                href="https://github.com/anushiya-168"
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn"
              >
                GitHub Profile ↗
              </a>
            </div>

            <div className="hero-location">
              <span>⌖</span> Chennai, Tamil Nadu, India
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <span>MY PROFILE</span>
                <span className="visual-status">AVAILABLE</span>
              </div>

              <div className="code-symbol">{'{ }'}</div>

              <h3>Developer</h3>
              <p>Turning ideas into functional web experiences.</p>

              <div className="visual-divider"></div>

              <div className="visual-stat">
                <span>Education</span>
                <strong>B.Tech IT</strong>
              </div>

              <div className="visual-stat">
                <span>Specialization</span>
                <strong>Fullstack Development</strong>
              </div>

              <div className="visual-stat">
                <span>Core Technology</span>
                <strong>React.js</strong>
              </div>
            </div>

            <div className="floating-tag tag-one">React.js</div>
            <div className="floating-tag tag-two">JavaScript</div>
          </div>
        </section>

        {/* About */}
        <section className="section about-section" id="about">
          <SectionHeading
            label="GET TO KNOW ME"
            title="About Me"
            description="A little about my background and professional interests."
          />

          <div className="about-content">
            <div className="about-main">
              <h3>
                Passionate about technology.
                <span> Focused on building better digital experiences.</span>
              </h3>

              <p>
                I am an Information Technology graduate with a
                strong interest in full stack development , React developer and software development.
                I have professional experience developing responsive
                web applications using modern technologies.
              </p>

              <p>
                I enjoy transforming ideas into practical web
                solutions, creating reusable components, and
                improving user experiences through clean and
                maintainable code.
              </p>

              <p>
                I am continuously expanding my technical knowledge
                and looking forward to contributing to collaborative
                software development teams.
              </p>
            </div>

            <div className="about-details">
              <div>
                <span>Degree</span>
                <strong>B.Tech – Information Technology</strong>
              </div>
              <div>
                <span>College</span>
                <strong>Sri Ramakrishna Institute of Technology</strong>
              </div>
              <div>
                <span>CGPA</span>
                <strong>8.3 / 10</strong>
              </div>
              <div>
                <span>Location</span>
                <strong>Chennai, India</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="section skills-section" id="skills">
          <SectionHeading
            label="WHAT I WORK WITH"
            title="Technical Skills"
            description="Technologies and tools I have worked with."
          />

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span>0{index + 1}</span>
                <h3>{skill}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="section experience-section" id="experience">
          <SectionHeading
            label="MY PROFESSIONAL JOURNEY"
            title="Work Experience"
            description="My professional experience and contributions."
          />

          <div className="timeline">
            {experiences.map((experience, index) => (
              <article className="experience-card" key={experience.company}>
                <div className="timeline-marker"></div>

                <div className="experience-top">
                  <div>
                    <span className="experience-number">
                      EXPERIENCE 0{index + 1}
                    </span>
                    <h3>{experience.role}</h3>
                    <h4>{experience.company}</h4>
                  </div>

                  <span className="duration">
                    {experience.duration}
                  </span>
                </div>

                <ul>
                  {experience.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="section projects-section" id="projects">
          <SectionHeading
            label="SELECTED WORK"
            title="Projects & Development Work"
            description="A selection of practical development work demonstrating my technical knowledge and problem-solving approach."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span>{project.number}</span>
                  <span className="project-category">
                    {project.category}
                  </span>
                </div>

                <div className="project-icon">{'</>'}</div>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="technology-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                {project.status && (
                  <div className="project-status">{project.status}</div>
                )}

                <div className="project-links">
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  )}

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub Source ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="section education-section" id="education">
          <SectionHeading
            label="ACADEMIC BACKGROUND"
            title="Education"
            description="My academic qualifications."
          />

          <div className="education-card">
            <span className="education-year">2020 – 2024</span>
            <h3>Bachelor of Technology</h3>
            <h4>Information Technology</h4>
            <p>Sri Ramakrishna Institute of Technology</p>
            <span className="education-score">CGPA: 8.3 / 10</span>
          </div>

          <div className="education-card">
            <span className="education-year">2020</span>
            <h3>Higher Secondary Education</h3>
            <p>Veveaham Girls Higher Secondary School</p>
            <span className="education-score">70%</span>
          </div>

          <div className="education-card">
            <span className="education-year">2018</span>
            <h3>Secondary Education</h3>
            <p>Veveaham Girls Higher Secondary School</p>
            <span className="education-score">80%</span>
          </div>
        </section>

        {/* Contact */}
        <section className="section contact-section" id="contact">
          <span className="section-label">LET'S CONNECT</span>
          <h2>Have an opportunity in mind?</h2>

          <p>
            I am interested in opportunities where I can apply my
            technical skills, contribute to development projects,
            and continue growing as a software professional.
          </p>

          <a
            href="mailto:anushiya.r1712@gmail.com"
            className="primary-btn"
          >
            Contact Me ↗
          </a>

          <div className="contact-details">
            <a href="mailto:anushiya.r1712@gmail.com">
              anushiya.r1712@gmail.com
            </a>

            <a href="tel:+919344240815">
              +91 9344240815
            </a>

            <span>Chennai, Tamil Nadu, India</span>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="logo">
          ANUSHIYA<span>.</span>
        </a>

        <p>Designed and developed by Anushiya R.</p>
        <p>© 2026 All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;

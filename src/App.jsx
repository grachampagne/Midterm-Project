import { useState, useEffect } from 'react'
import './App.css'
import profileImage from './assets/profile.jpeg'

const menuItems = ['Home', 'Skills', 'Projects', 'Reflection']

const skills = {
  languages: [
    { name: 'JavaScript', level: 50 },
    { name: 'HTML/CSS', level: 65 },
    { name: 'PHP', level: 50 },
    { name: 'Java', level: 55 },
    { name: 'TypeScript', level: 30 },
  ],
  tools: [
    { name: 'React', description: 'Component-based library' },
    { name: 'OAuth 2.0', description: 'Authentication & Security' },
    { name: 'Node.js', description: 'Server-side runtime' },
    { name: 'Tailwind CSS', description: 'Utility-first CSS framework' },
  ]
}

const projects = [
  {
    title: 'Personal Portfolio',
    role: 'Designer + Frontend Developer',
    technologies: ['React', 'Tailwind CSS', 'Vite'],
    description: 'Built a responsive single-page portfolio using React components and modern styling.',
  },
  {
    title: 'Task Management System',
    role: 'Full-stack Developer',
    technologies: ['React', 'Node.js', 'MongoDB'],
    description: 'Implemented CRUD workflows and REST API endpoints to track tasks and deadlines.',
  },
  {
    title: 'E-commerce Platform',
    role: 'Frontend Developer',
    technologies: ['React', 'Redux', 'Stripe API'],
    description: 'Created an online shopping experience with cart functionality and payment integration.',
  },
]

export default function App() {
  const [activeSection, setActiveSection] = useState('Home')
  const [animatedSkills, setAnimatedSkills] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const sections = menuItems.map(item => item.toLowerCase().replace(' ', '-'))
      const scrollPosition = window.scrollY + 100

      sections.forEach((sectionId, index) => {
        const element = document.getElementById(sectionId === 'home' ? 'home' : sectionId)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetHeight = element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(menuItems[index])
          }
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    
    // Trigger skill bar animation when page loads
    setTimeout(() => setAnimatedSkills(true), 500)

    // Intersection Observer for section animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Section is visible - can add conditional logic here if needed
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px',
      }
    )

    const sections = document.querySelectorAll('section')
    sections.forEach((section) => observer.observe(section))

    return () => {
      window.removeEventListener('scroll', handleScroll)
      sections.forEach((section) => observer.unobserve(section))
    }
  }, [])

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId.toLowerCase())
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="app">
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo">My Portfolio</div>
          <ul className="nav-list">
            {menuItems.map((item) => (
              <li key={item}>
                <button
                  className={`nav-link ${activeSection === item ? 'active' : ''}`}
                  onClick={() => scrollToSection(item)}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <main>
        <section id="home" className="home-section">
          <div className="container home-container">
            <div className="home-content">
              <h1 className="fade-in">
                Hello, I'm <span className="highlight">Grace</span>
              </h1>
              <h2 className="subtitle fade-in">Integrative Programming and Technologies 2</h2>
              <p className="description fade-in">
                A third-year BSIT student passionate about technology, 
                programming, and innovative system development.
              </p>
              <div className="info-items">
                <div className="info-item fade-in">
                  <svg className="info-icon" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"></path>
                  </svg>
                  <span>Location: Mamburao, Occidental Mindoro</span>
                </div>
                <div className="info-item fade-in">
                  <svg className="info-icon" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                  </svg>
                  <span>gracecomeso0838@gmail.com</span>
                </div>
              </div>
            </div>
            <div className="profile-section">
              <div className="profile-wrapper">
                <div className="profile-image">
                  <img src={profileImage} alt="Profile Picture" />
                </div>
                <div className="availability-badge">
                  Available for work
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-section">
          <div className="container">
            <h2 className="section-title">About Me</h2>
            <div className="about-content">
              <div className="about-left">
                <h3 className="about-subtitle">Who I Am</h3>
                <p className="about-text">
                  I'm Mary Grace Villabane Comeso, the youngest of my family—a passionate student 
                  with a strong interest in technology, programming, and innovative system development.
                  With experience in creating modern web applications, I've been able to apply my knowledge 
                  in real-world projects. 
                  My journey in my college started years ago, and I've been
                  continuously learning and growing since then.
                </p>
                
                <div className="accomplishment-box fade-in">
                  <h4 className="accomplishment-title">My Biggest Accomplishment</h4>
                  <p className="accomplishment-text">
                    My greatest accomplishment is reaching this stage of my college journey. 
                    This achievement means so much to me because it was never easy.
                    Behind every class, every requirement, and every step forward were 
                    countless hardships, sacrifices, and moments of doubt. There were
                    times when giving up felt easier than continuing, but I held on 
                    through faith, perseverance, and hope. Only God truly knows the struggles I faced, 
                    the silent battles I fought, and the strength it took to keep going. 
                    Standing where I am today is not just a result of effort, but a testament 
                    to resilience, faith, and the grace that carried me through.
                  </p>
                </div>
              </div>
              
              <div className="about-right">
                <h3 className="about-subtitle">My Interests & Goals</h3>
                <div className="interests-goals">
                  <div className="interest-card fade-in">
                    <h4 className="interest-title">Area of Interest</h4>
                    <p className="interest-text">
                      I'm particularly interested in frontend development and UI/UX design. 
                      I am still learning in creating responsive, accessible websites with modern frameworks.
                    </p>
                  </div>
                  
                  <div className="interest-card fade-in">
                    <h4 className="interest-title">Future Goals</h4>
                    <p className="interest-text">
                      I aim to deepen my knowledge in backend technologies. 
                      My goal is to become capable of building scalable applications.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="skills-section">
          <div className="container">
            <h2 className="section-title">My Skills</h2>
            
            <div className="skills-grid">
              <div className="skills-left">
                <h3 className="skills-subtitle">Programming Languages</h3>
                <div className="skill-bars">
                  {skills.languages.map((skill) => (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-header">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-percent">{skill.level}%</span>
                      </div>
                      <div className="skill-track">
                        <div 
                          className={`skill-bar-fill ${animatedSkills ? 'animated' : ''}`}
                          style={{ 
                            width: animatedSkills ? `${skill.level}%` : '0%',
                            backgroundColor: getSkillColor(skill.name)
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="skills-right">
                <h3 className="skills-subtitle">Tools & Frameworks</h3>
                <div className="tools-grid">
                  {skills.tools.map((tool) => (
                    <div key={tool.name} className="tool-card fade-in">
                      <h4 className="tool-name">{tool.name}</h4>
                      <p className="tool-description">{tool.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="projects-section">
          <div className="container">
            <h2 className="section-title">Projects</h2>
            <div className="projects-grid">
              {projects.map((project) => (
                <article key={project.title} className="project-card">
                  <h3>{project.title}</h3>
                  <p className="project-role">Role: {project.role}</p>
                  <p>{project.description}</p>
                  <p className="project-tech">
                    <strong>Technologies:</strong> {project.technologies.join(', ')}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reflection" className="reflection-section">
          <div className="container">
            <h2 className="section-title">Reflection</h2>
            <div className="reflection-content">
              <article className="reflection-article">
                <h3>What concepts have I learned in Full-stack development and React.js?</h3>
                <ul>
                  <li>Building reusable UI components with React.</li>
                  <li>Managing component state and props.</li>
                  <li>Using modern tooling like Vite for fast builds.</li>
                  <li>Connecting frontend apps to APIs and handling data flows.</li>
                </ul>
              </article>

              <article className="reflection-article">
                <h3>What concepts do I still want to learn further?</h3>
                <ul>
                  <li>Advanced state management patterns (e.g., Redux, Zustand).</li>
                  <li>TypeScript for stronger typing and developer confidence.</li>
                  <li>Testing React apps with Jest and React Testing Library.</li>
                  <li>Backend architecture, REST APIs, and deployment workflows.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Mary Grace V. Comeso • BSIT 3-A</p>
      </footer>
    </div>
  )
}

function getSkillColor(skillName) {
  const colors = {
    'JavaScript': '#904C77',
    'HTML/CSS': '#E49AB0',
    'PHP': '#ECB8A5',
    'Java': '#957D95',
    'TypeScript': '#ECB8A5',
  }
  return colors[skillName] || '#904C77'
}

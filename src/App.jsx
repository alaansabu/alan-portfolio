import { useState, useEffect } from 'react'
import './App.css'
import profileImage from '../img/Alan.jpeg'
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone,
  MapPin,
  Download,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  Briefcase,
  GraduationCap,
  Code,
  Star,
  Database,
  Wrench
} from 'lucide-react'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
      
      const sections = ['home', 'about', 'education', 'skills', 'projects', 'contact']
      const current = sections.find(section => {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (current) setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  return (
    <div className="app">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollToSection('home') }}>
            <span className="logo-text">Alan</span>
          </a>
          
          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            {['Home', 'About', 'Education', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`nav-link ${activeSection === item.toLowerCase() ? 'active' : ''}`}
                onClick={(e) => { e.preventDefault(); scrollToSection(item.toLowerCase()) }}
              >
                {item}
              </a>
            ))}
          </div>

          <button className="nav-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg">
          <div className="hero-gradient"></div>
          <div className="hero-particles"></div>
        </div>
        
        <div className="hero-content">
          <div className="hero-text">
            <p className="hero-greeting">Hello, I am</p>
            <h1 className="hero-title">
              <span className="gradient-text">Alan Sabu</span>
            </h1>
            <h2 className="hero-subtitle">Backend Developer</h2>
            <p className="hero-description">
              Logic-driven developer with a deep focus on the server-side of the MERN stack. 
              Specializing in building scalable REST APIs with Node.js and architecting efficient MongoDB schemas. 
              Passionate about clean code, performance optimization, and turning complex problems into seamless backend solutions.
            </p>
            
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary" onClick={(e) => { e.preventDefault(); scrollToSection('contact') }}>
                Get in Touch
              </a>
              <a href="#projects" className="btn btn-secondary" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }}>
                View Projects
              </a>
            </div>

            <div className="hero-socials">
              <a href="mailto:alansabu6046@gmail.com" className="social-link" title="Email">
                <Mail size={20} />
              </a>
              <a href="tel:+918075153674" className="social-link" title="Phone">
                <Phone size={20} />
              </a>
              <a href="https://linkedin.com/in/alan-sabu" target="_blank" rel="noopener noreferrer" className="social-link" title="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/alaansabu" target="_blank" rel="noopener noreferrer" className="social-link" title="GitHub">
                <Github size={20} />
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="image-wrapper">
              <div className="image-glow"></div>
              <img src={profileImage} alt="Alan Sabu" />
              <div className="image-ring"></div>
            </div>
          </div>
        </div>

        <a href="#about" className="scroll-indicator" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>
          <span>Scroll to explore</span>
          <ChevronDown size={20} className="bounce" />
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">About Me</h2>
            <p className="section-subtitle">Get to know the person behind the profile</p>
          </div>

          <div className="about-content">
            <div className="about-image">
              <img src={profileImage} alt="Alan Sabu" />
            </div>
            
            <div className="about-text">
              <p>
                I am a logic-driven developer with a deep focus on the server-side of the MERN stack, 
                currently pursuing B.Tech in Information Technology at Amal Jyothi College of Engineering.
              </p>
              <p>
                I specialize in building scalable REST APIs with Node.js and architecting efficient MongoDB schemas. 
                My passion lies in clean code, performance optimization, and turning complex problems into seamless backend solutions.
              </p>
              <p>
                I focus on backend engineering with emphasis on building scalable Node.js and MongoDB systems, 
                secure authentication, and robust database management.
              </p>

              <div className="about-details">
                <div className="detail-item">
                  <span className="detail-label">Name:</span>
                  <span className="detail-value">Alan Sabu</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Nationality:</span>
                  <span className="detail-value">Indian</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Location:</span>
                  <span className="detail-value">Kottayam, Kerala, India, 686518</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Focus:</span>
                  <span className="detail-value">Backend Engineering</span>
                </div>
              </div>

              <div className="about-stats">
                <div className="stat-item">
                  <GraduationCap size={24} />
                  <div>
                    <span className="stat-value">BTech IT</span>
                    <span className="stat-label">2023-2027</span>
                  </div>
                </div>
                <div className="stat-item">
                  <Code size={24} />
                  <div>
                    <span className="stat-value">Backend</span>
                    <span className="stat-label">Developer</span>
                  </div>
                </div>
                <div className="stat-item">
                  <Database size={24} />
                  <div>
                    <span className="stat-value">MERN Stack</span>
                    <span className="stat-label">Specialist</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="experience">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Education</h2>
            <p className="section-subtitle">My academic journey</p>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3>Bachelor of Technology - Information Technology</h3>
                  <span className="timeline-date">2023 - 2027 (Pursuing)</span>
                </div>
                <p className="timeline-company">Amal Jyothi College of Engineering</p>
                <p className="timeline-description">
                  Pursuing BTech in Information Technology with specialization in backend engineering, 
                  focusing on building scalable Node.js and MongoDB systems.
                </p>
                <div className="timeline-tags">
                  <span>Information Technology</span>
                  <span>Backend Engineering</span>
                  <span>Node.js & MongoDB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Technical Skills</h2>
            <p className="section-subtitle">Technologies and tools I work with</p>
          </div>

          <div className="skills-grid">
            <div className="skill-category">
              <h3><Code size={20} /> Backend Development</h3>
              <div className="skill-tags">
                <span className="skill-tag highlight">Node.js</span>
                <span className="skill-tag highlight">Express.js</span>
                <span className="skill-tag">REST API</span>
                <span className="skill-tag">JWT</span>
                <span className="skill-tag">Middleware</span>
              </div>
            </div>

            <div className="skill-category">
              <h3><Database size={20} /> Schema Design</h3>
              <div className="skill-tags">
                <span className="skill-tag highlight">MongoDB</span>
                <span className="skill-tag highlight">Mongoose</span>
                <span className="skill-tag">Data Validation</span>
                <span className="skill-tag">CRUD Operations</span>
              </div>
            </div>

            <div className="skill-category">
              <h3><Star size={20} /> API Development</h3>
              <div className="skill-tags">
                <span className="skill-tag">RESTful APIs</span>
                <span className="skill-tag">Content Negotiation</span>
                <span className="skill-tag">API Documentation</span>
                <span className="skill-tag">Error Handling</span>
              </div>
            </div>

            <div className="skill-category">
              <h3><Wrench size={20} /> Tools & Technologies</h3>
              <div className="skill-tags">
                <span className="skill-tag">Git</span>
                <span className="skill-tag">Postman</span>
                <span className="skill-tag">Socket.io</span>
                <span className="skill-tag">Nodemailer</span>
                <span className="skill-tag">Google SMTP</span>
              </div>
            </div>

            <div className="skill-category">
              <h3><Briefcase size={20} /> Backend Architecture</h3>
              <div className="skill-tags">
                <span className="skill-tag highlight">Clean Code</span>
                <span className="skill-tag highlight">Performance Optimization</span>
                <span className="skill-tag highlight">Scalable Systems</span>
                <span className="skill-tag highlight">2FA/OTP</span>
              </div>
            </div>

            <div className="skill-category">
              <h3><Star size={20} /> Real-time & Communication</h3>
              <div className="skill-tags">
                <span className="skill-tag">WebSockets</span>
                <span className="skill-tag">Socket.io</span>
                <span className="skill-tag">JSON</span>
                <span className="skill-tag">CSV</span>
              </div>
            </div>
          </div>

          <div className="skills-summary">
            <div className="summary-card">
              <span className="summary-icon">⚙️</span>
              <span className="summary-text">Backend Developer</span>
            </div>
            <div className="summary-card">
              <span className="summary-icon">🔗</span>
              <span className="summary-text">REST API Specialist</span>
            </div>
            <div className="summary-card">
              <span className="summary-icon">🗄️</span>
              <span className="summary-text">MongoDB Expert</span>
            </div>
            <div className="summary-card">
              <span className="summary-icon">🚀</span>
              <span className="summary-text">Performance Optimizer</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Projects</h2>
            <p className="section-subtitle">Some of my recent work</p>
          </div>

          <div className="projects-grid">
            <div className="project-card">
              <div className="project-icon">�</div>
              <h3>Investor Social Media Platform</h3>
              <p className="project-tech">Node.js, Express.js, MongoDB, Socket.io, Nodemailer</p>
              <p className="project-description">
                A real-time networking platform designed for investors to share insights, featuring 
                secure identity verification and low-latency communication. Developed using Node.js, 
                Express, and Socket.io. Implemented secure 2FA system using Nodemailer for OTP verification.
              </p>
              <div className="project-tags">
                <span>Node.js</span>
                <span>Socket.io</span>
                <span>REST API</span>
                <span>2FA</span>
                <span>JWT</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/alaansabu/wad-fiinall" target="_blank" rel="noopener noreferrer" className="project-link">
                  <Github size={16} /> GitHub
                </a>
              </div>
            </div>

            <div className="project-card">
              <div className="project-icon">📦</div>
              <h3>The Headless Warehouse</h3>
              <p className="project-tech">Node.js, Express.js, MongoDB, Mongoose</p>
              <p className="project-description">
                Scalable RESTful API for high-performance inventory management. Implemented full CRUD 
                operations with strict HTTP protocol compliance. Architected data models using Mongoose 
                with nested sub-schemas. Engineered advanced content negotiation for JSON and CSV formats.
              </p>
              <div className="project-tags">
                <span>REST API</span>
                <span>CRUD</span>
                <span>Mongoose</span>
                <span>Content Negotiation</span>
              </div>
              <div className="project-links">
                <a href="https://github.com/alaansabu/warehouse-API" target="_blank" rel="noopener noreferrer" className="project-link">
                  <Github size={16} /> GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Get in Touch</h2>
            <p className="section-subtitle">Let us connect and explore opportunities together</p>
          </div>

          <div className="contact-content">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>Feel free to reach out to me for opportunities, collaborations, or just to say hello!</p>
              
              <div className="contact-details">
                <div className="contact-item">
                  <Mail size={24} />
                  <div>
                    <span className="contact-label">Email</span>
                    <a href="mailto:alansabu6046@gmail.com">alansabu6046@gmail.com</a>
                  </div>
                </div>
                
                <div className="contact-item">
                  <Phone size={24} />
                  <div>
                    <span className="contact-label">Phone</span>
                    <a href="tel:+918075153674">+91 80751 53674</a>
                  </div>
                </div>
                
                <div className="contact-item">
                  <MapPin size={24} />
                  <div>
                    <span className="contact-label">Address</span>
                    <span>Kottayam, Kerala, India, 686518</span>
                  </div>
                </div>

                <div className="contact-item">
                  <Linkedin size={24} />
                  <div>
                    <span className="contact-label">LinkedIn</span>
                    <a href="https://linkedin.com/in/alan-sabu" target="_blank" rel="noopener noreferrer">alan-sabu</a>
                  </div>
                </div>

                <div className="contact-item">
                  <Github size={24} />
                  <div>
                    <span className="contact-label">GitHub</span>
                    <a href="https://github.com/alaansabu" target="_blank" rel="noopener noreferrer">alaansabu</a>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper">
              <form className="contact-form">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input type="text" id="name" name="name" placeholder="Your name" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input type="email" id="email" name="email" placeholder="Your email" required />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" placeholder="Your message" required></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary btn-full">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="logo-text">Alan Sabu</span>
              <p>Backend Developer | MERN Stack</p>
            </div>
            
            <div className="footer-socials">
              <a href="mailto:alansabu6046@gmail.com" className="social-link">
                <Mail size={20} />
              </a>
              <a href="https://linkedin.com/in/alan-sabu" target="_blank" rel="noopener noreferrer" className="social-link">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/alaansabu" target="_blank" rel="noopener noreferrer" className="social-link">
                <Github size={20} />
              </a>
              <a href="tel:+918075153674" className="social-link">
                <Phone size={20} />
              </a>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© 2026 Alan Sabu</p>

          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

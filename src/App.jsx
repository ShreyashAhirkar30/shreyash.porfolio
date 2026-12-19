import React, { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Cloud,
  Code2,
  Container,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Server,
  X,
} from "lucide-react";

const skills = [
  { name: "AWS", category: "Cloud", level: "Building", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg" },
  { name: "Azure", category: "Cloud", level: "Learning", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azure/azure-original.svg" },
  { name: "Docker", category: "Containers", level: "Building", logo: "docker" },
  { name: "Kubernetes", category: "Containers", level: "Learning", logo: "kubernetes" },
  { name: "Terraform", category: "Infrastructure", level: "Building", logo: "terraform" },
  { name: "GitHub Actions", category: "CI / CD", level: "Building", logo: "githubactions" },
  { name: "Linux", category: "Systems", level: "Building", logo: "linux" },
  { name: "Ubuntu", category: "Systems", level: "Learning", logo: "ubuntu" },
  { name: "Red Hat", category: "Systems", level: "Learning", logo: "redhat" },
  { name: "Python", category: "Automation", level: "Building", logo: "python" },
  { name: "Ansible", category: "Automation", level: "Learning", logo: "ansible" },
  { name: "Prometheus", category: "Observability", level: "Learning", logo: "prometheus" },
  { name: "Grafana", category: "Observability", level: "Learning", logo: "grafana" },
  { name: "Jenkins", category: "CI / CD", level: "Learning", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jenkins/jenkins-original.svg" },
  { name: "SonarQube", category: "Code Quality", level: "Learning", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sonarqube/sonarqube-original.svg" },
  { name: "Maven", category: "Build Tools", level: "Learning", logoUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/maven/maven-original.svg" },
  { name: "Git", category: "Version Control", level: "Learning", logo: "git" },
  { name: "Nginx", category: "Networking", level: "Learning", logo: "nginx" },
];

const projects = [
  {
    number: "01",
    name: "QuickLoan AWS Web App",
    type: "AWS WEB APPLICATION",
    description:
      "A QuickLoan web application project focused on AWS. Visit the repository for its implementation and deployment details.",
    tools: ["AWS", "Web application"],
    icon: Cloud,
    link: "https://github.com/ShreyashAhirkar30/quickloan-project-aws-webapp",
  },
  {
    number: "02",
    name: "Task Document Management",
    type: "AWS 3-TIER ARCHITECTURE",
    description:
      "A highly available task and document management application built with React, NGINX, Node.js, MySQL RDS, and Amazon S3 across a VPC with public and private tiers.",
    tools: ["AWS", "React", "Node.js", "NGINX", "MySQL RDS", "Amazon S3"],
    icon: Server,
    link: "https://github.com/ShreyashAhirkar30/task-document-webapp-3tier-aws",
  },
];

const filters = ["All", "Cloud", "Containers", "Infrastructure", "CI / CD", "Systems", "Automation", "Observability", "Code Quality", "Build Tools", "Version Control", "Networking"];

function SectionHeading({ eyebrow, title, accent }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title} <span>{accent}</span>
      </h2>
    </div>
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleSkills =
    activeFilter === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeFilter);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Shreyash home">
          SA<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? "navigation navigation-open" : "navigation"}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="pulse-dot" />
              OPEN TO ENTRY-LEVEL OPPORTUNITIES
            </div>
            <div className="hero-identity">
              <a
                className="profile-photo-link"
                href="https://github.com/ShreyashAhirkar30"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit Shreyash Ahirkar's GitHub profile"
              >
                <img
                  className="profile-photo"
                  src="https://avatars.githubusercontent.com/u/147904426?v=4"
                  alt=""
                  width="120"
                  height="120"
                />
              </a>
              <div>
                <strong>Shreyash Ahirkar</strong>
                <span>Cloud &amp; DevOps Engineer</span>
              </div>
            </div>
            <p className="hero-kicker">CLOUD ENGINEERING · DEVOPS · AUTOMATION</p>
            <h1>
              Cloud &amp;
              <br />
              <span>DevOps</span>
              <br />
              Engineer
            </h1>
            <p className="hero-description">
              I&apos;m building practical skills in AWS, Linux, Terraform,
              containers, and CI/CD. I learn by building, documenting, and
              improving real-world style projects.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View projects <ArrowRight size={17} />
              </a>
              <a className="text-link" href="#contact">
                Contact me <ArrowDown size={15} />
              </a>
            </div>
            <div className="target-roles">
              <span className="eyebrow">TARGET ROLES</span>
              <p>Junior Cloud Engineer <i /> DevOps Engineer <i /> Cloud Support Engineer</p>
            </div>
            <div className="hero-socials" aria-label="Social links">
              <a href="https://github.com/ShreyashAhirkar30" target="_blank" rel="noreferrer" aria-label="GitHub">
                <Github size={21} />
                <span>GitHub</span>
              </a>
              <a href="https://www.linkedin.com/in/shreyash-ahirkar-351518257/" target="_blank" rel="noreferrer" aria-label="Visit Shreyash Ahirkar's LinkedIn profile">
                <Linkedin size={21} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-label="Cloud and DevOps focus with featured AWS project">
            <div className="visual-glow" />
            <div className="right-focus-title">
              <span className="eyebrow">MY FOCUS</span>
              <strong>Cloud <i>&amp;</i> DevOps</strong>
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="orbit-node node-top"><Code2 size={17} /></div>
            <div className="orbit-node node-right"><Server size={17} /></div>
            <div className="orbit-node node-bottom"><Container size={17} /></div>
            <div className="cloud-core">
              <Cloud size={84} strokeWidth={1.15} />
              <span>cloud-native</span>
            </div>
            <div className="featured-project-card task-document-project-card">
              <div className="featured-project-top">
                <span className="featured-project-dot" />
                FEATURED PROJECT
              </div>
              <span className="featured-project-type">AWS · 3-TIER ARCHITECTURE</span>
              <h3>Task Document Management</h3>
              <p>A highly available React, Node.js, RDS, and S3 web application on AWS.</p>
              <a
                href="https://github.com/ShreyashAhirkar30/task-document-webapp-3tier-aws"
                target="_blank"
                rel="noreferrer"
              >
                View repository <ArrowRight size={13} />
              </a>
            </div>
            <div className="featured-project-card quickloan-project-card">
              <div className="featured-project-top">
                <span className="featured-project-dot" />
                FEATURED PROJECT
              </div>
              <span className="featured-project-type">AWS · WEB APPLICATION</span>
              <h3>QuickLoan</h3>
              <p>A quick loan web application deployment and implementation on AWS.</p>
              <a
                href="https://github.com/ShreyashAhirkar30/quickloan-project-aws-webapp"
                target="_blank"
                rel="noreferrer"
              >
                View repository <ArrowRight size={13} />
              </a>
            </div>
            <div className="visual-label label-left"><span /> automated</div>
            <div className="visual-label label-right">reliable <span /></div>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="about section-wrap" id="about">
          <SectionHeading eyebrow="PROFILE" title="Early-career engineer." accent="Ready to contribute." />
          <div className="about-grid">
            <p className="about-lead">
              I&apos;m focused on the systems behind the screen: cloud infrastructure,
              reliable deployments, and automation that makes teams more effective.
            </p>
            <div className="about-details">
              <p>
                I&apos;m developing hands-on experience with AWS, Linux, Terraform,
                Docker, Kubernetes, and GitHub Actions. I enjoy learning unfamiliar
                tools, troubleshooting issues, and explaining what I build clearly.
              </p>
              <p>
                I&apos;m looking for an entry-level opportunity where I can support
                a team, keep learning, and contribute to dependable cloud systems.
              </p>
              <a className="inline-link" href="#contact">Discuss an opportunity <ArrowRight size={15} /></a>
            </div>
          </div>
          <div className="principles">
            <article><span>01</span><h3>Practical mindset</h3><p>Turn concepts into documented, hands-on work.</p></article>
            <article><span>02</span><h3>Team-ready attitude</h3><p>Communicate clearly and learn from feedback.</p></article>
            <article><span>03</span><h3>Reliable by design</h3><p>Value automation, security, and repeatability.</p></article>
          </div>
        </section>

        <section className="skills section-wrap" id="skills">
          <SectionHeading eyebrow="MY TOOLKIT" title="The tools behind" accent="the workflow." />
          <p className="section-intro">Growing a practical toolkit for shipping and operating in the cloud.</p>
          <div className="filter-list" aria-label="Filter skills">
            {filters.map((filter) => (
              <button
                type="button"
                key={filter}
                className={activeFilter === filter ? "filter-chip filter-active" : "filter-chip"}
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="skills-grid">
            {visibleSkills.map((skill) => (
              <article className="skill-card" key={skill.name}>
                <div className="skill-card-top">
                  <span className="skill-icon">
                    <img
                      src={skill.logoUrl || `https://cdn.simpleicons.org/${skill.logo}`}
                      alt=""
                      width="23"
                      height="23"
                      loading="lazy"
                    />
                  </span>
                  <span className="skill-level"><i />{skill.level}</span>
                </div>
                <h3>{skill.name}</h3>
                <p>{skill.category}</p>
              </article>
            ))}
          </div>
          <p className="skills-note"><span>↗</span> Always learning, always building.</p>
        </section>

        <section className="projects section-wrap" id="projects">
          <SectionHeading eyebrow="PRACTICAL EXPERIENCE" title="Projects &" accent="cloud labs." />
          <div className="projects-intro">
            <p>Explore my featured AWS web application and its implementation on GitHub.</p>
            <span className="project-count">02 FEATURED PROJECTS</span>
          </div>
          <div className="project-list">
            {projects.map((project) => {
              const ProjectIcon = project.icon;
              return (
                <article className="project-card" key={project.number}>
                  <span className="project-number">{project.number}</span>
                  <div className="project-icon"><ProjectIcon size={22} /></div>
                  <div className="project-content">
                    <span className="eyebrow">{project.type}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="tag-list">
                      {project.tools.map((tool) => <span className="tag" key={tool}>{tool}</span>)}
                    </div>
                  </div>
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <ArrowUpRight size={20} />
                  </a>
                </article>
              );
            })}
          </div>
          <p className="projects-note">More projects will be added here as I build and document them.</p>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-decoration"><Cloud size={126} strokeWidth={0.75} /></div>
            <span className="eyebrow">HIRING FOR CLOUD OR DEVOPS?</span>
            <h2>Let&apos;s talk about <span>the role.</span></h2>
            <p>
              I&apos;m open to entry-level Cloud, DevOps, and Cloud Support
              opportunities. Reach out to discuss a role or ask about my projects.
            </p>
            <a className="button button-primary" href="mailto:shreyashahirkar2@gmail.com">
              <Mail size={17} /> Email Shreyash <ArrowUpRight size={16} />
            </a>
            <div className="contact-details">
              <a href="mailto:shreyashahirkar2@gmail.com">
                <Mail size={16} />
                <span>shreyashahirkar2@gmail.com</span>
              </a>
              <a href="tel:8446441886">
                <Phone size={16} />
                <span>8446441886</span>
              </a>
              <a href="https://github.com/ShreyashAhirkar30" target="_blank" rel="noreferrer">
                <Github size={16} />
                <span>GitHub profile</span>
              </a>
              <a href="https://www.linkedin.com/in/shreyash-ahirkar-351518257/" target="_blank" rel="noreferrer">
                <Linkedin size={16} />
                <span>LinkedIn profile</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#home">SA<span>.</span></a>
        <p>Designed &amp; built by Shreyash Ahirkar · {new Date().getFullYear()}</p>
        <a className="back-top" href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;

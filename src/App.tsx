import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Route, Routes } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUp,
  Cloud,
  Container,
  Mail,
  Menu,
  Moon,
  Network,
  Sun,
  Terminal,
  X,
  Code2,
  Users,
} from "lucide-react";
import {
  education,
  experience,
  profile,
  projects,
  skillGroups,
  learningRoadmap,
} from "./data/profile";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Roadmap", "roadmap"],
  ["Education", "education"],
  ["Contact", "contact"],
] as const;

const currentYear = new Date().getFullYear();

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(
    () =>
      (localStorage.getItem("portfolio-theme") as "dark" | "light") || "dark",
  );
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formError, setFormError] = useState("");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email);
    if (
      !formState.name.trim() ||
      !emailValid ||
      formState.message.trim().length < 20
    ) {
      setFormError(
        "Please enter your name, a valid email, and a message of at least 20 characters.",
      );
      return;
    }
    setFormError("");
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`Portfolio enquiry from ${formState.name}`)}&body=${encodeURIComponent(`${formState.message}\n\nFrom: ${formState.name}\nEmail: ${formState.email}`)}`;
  };

  return (
    <div className="site-shell">
      <nav className="nav" aria-label="Main navigation">
        <button
          className="brand"
          onClick={() => scrollToSection("home")}
          aria-label="Go to home"
        >
          <span className="brand-mark">PG</span>
          <span>Padigundla Ganesh</span>
        </button>
        <button
          className="icon-button menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map(([label, id]) => (
            <button
              key={id}
              onClick={() => {
                scrollToSection(id);
                setMenuOpen(false);
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          className="icon-button"
          onClick={() =>
            setTheme((current) => (current === "dark" ? "light" : "dark"))
          }
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
        >
          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </nav>

      <main>
        <section className="hero section" id="home">
          <div className="hero-grid" />
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="availability">
              <span /> Available for entry-level opportunities
            </div>
            <p className="eyebrow">HELLO, I'M</p>
            <h1>
              Padigundla <span>Ganesh</span>
            </h1>
            <h2>DevOps &amp; Cloud Engineer</h2>
            <p className="hero-copy">
              I build reliable cloud infrastructure and practical DevOps
              workflows using AWS, Terraform, containers, CI/CD, and monitoring.
            </p>
            <div className="hero-actions">
              <button
                className="button primary"
                onClick={() => scrollToSection("projects")}
              >
                View projects <ArrowDown size={17} />
              </button>
              {profile.resumeUrl ? (
                <a
                  className="button secondary"
                  href={profile.resumeUrl}
                  download
                >
                  Download resume
                </a>
              ) : (
                <button
                  className="button secondary"
                  disabled
                  title="Resume file not yet configured"
                >
                  Resume unavailable
                </button>
              )}
            </div>
            <div className="social-row">
              <a
                className="social-link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 size={18} /> GitHub
              </a>
              {profile.linkedin ? (
                <a
                  className="social-link"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Users size={18} /> LinkedIn
                </a>
              ) : (
                <span className="social-link muted">
                  <Users size={18} /> LinkedIn: update required
                </span>
              )}
            </div>
          </motion.div>
          <motion.div
            className="hero-console"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
          >
            <div className="console-bar">
              <span />
              <span />
              <span />
              <b>ganesh@cloud-engineer</b>
            </div>
            <div className="console-body">
              <p>
                <i>$</i> whoami
              </p>
              <strong>DevOps &amp; Cloud Engineer</strong>
              <p>
                <i>$</i> cat focus.yaml
              </p>
              <pre>{`cloud: AWS
iac: Terraform
containers: Docker, Kubernetes
automation: Jenkins, Ansible
observability: Prometheus, Grafana`}</pre>
              <p className="cursor">
                <i>$</i> <span />
              </p>
            </div>
          </motion.div>
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <p>01 / PROFILE</p>
            <h2>About me</h2>
          </div>
          <div className="about-grid">
            <div className="about-card">
              <h3>Engineering with reliability in mind.</h3>
              <p>
                I am an entry-level DevOps and cloud engineering candidate from
                Bengaluru, focused on infrastructure automation, container
                platforms, CI/CD, monitoring, and Linux operations.
              </p>
              <p>
                My goal is to work in a team where I can improve deployment
                reliability, learn production operations, and contribute
                practical automation.
              </p>
            </div>
            <div className="facts-grid">
              <div>
                <span>Education</span>
                <strong>B.E. Computer Science</strong>
              </div>
              <div>
                <span>Institution</span>
                <strong>Cambridge Institute of Technology</strong>
              </div>
              <div>
                <span>Graduation</span>
                <strong>May 2026</strong>
              </div>
              <div>
                <span>CGPA</span>
                <strong>7.4</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <p>02 / CAPABILITIES</p>
            <h2>Technical skills</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <motion.article
                className="skill-card skill-card-detailed"
                key={group.title}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className="skill-icon">
                  {
                    [
                      <Cloud key="cloud" />,
                      <Terminal key="terminal" />,
                      <Container key="container" />,
                      <Network key="network" />,
                    ][index % 4]
                  }
                </div>
                <h3>{group.title}</h3>
                <p className="skill-summary">{group.summary}</p>
                <p className="skill-practical">
                  <strong>How I use it</strong>
                  {group.practicalUse}
                </p>
                <div className="tag-list">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <p>03 / SELECTED WORK</p>
            <h2>Featured projects</h2>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-visual">
                  <img
                    src={project.image}
                    alt={`${project.title} architecture and workflow diagram`}
                    loading="lazy"
                  />
                  <div className="project-number">0{index + 1}</div>
                </div>
                <div className="project-content">
                  <div className="status-row">
                    <span className="status-badge">{project.status}</span>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} on GitHub`}
                      >
                        <Code2 size={19} />
                      </a>
                    )}
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p className="project-overview">{project.overview}</p>
                  <div className="tag-list">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                  <div className="project-details-grid">
                    <div>
                      <h4>Architecture flow</h4>
                      <ol className="architecture-flow">
                        {project.architecture.map((step, stepIndex) => (
                          <li key={step}>
                            <span>
                              {String(stepIndex + 1).padStart(2, "0")}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <h4>Implementation workflow</h4>
                      <ul className="workflow-list">
                        {project.workflow.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="project-responsibilities">
                    <h4>Responsibilities and scope</h4>
                    <ul>
                      {project.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="project-learned">
                    <h4>What this project demonstrates</h4>
                    <div className="learned-tags">
                      {project.learned.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                  {project.github ? (
                    <a
                      className="text-link"
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View repository <ArrowDown size={15} />
                    </a>
                  ) : (
                    <span className="text-link muted">
                      Repository link unavailable
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading">
            <p>04 / JOURNEY</p>
            <h2>Experience</h2>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article
                className="timeline-item"
                key={`${item.organization}-${item.role}`}
              >
                <div className="timeline-dot" />
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-card">
                  <p>{item.organization}</p>
                  <h3>{item.role}</h3>
                  <ul>
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility}>{responsibility}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="roadmap">
          <div className="section-heading">
            <p>05 / GROWTH PLAN</p>
            <h2>Learning roadmap</h2>
          </div>
          <div className="roadmap">
            {learningRoadmap.map((stage, index) => (
              <article className="roadmap-stage" key={stage.phase}>
                <div className="roadmap-index">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="roadmap-card">
                  <div className="roadmap-meta">
                    <strong>{stage.phase}</strong>
                    <span>{stage.period}</span>
                  </div>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading">
            <p>06 / ACADEMICS</p>
            <h2>Education</h2>
          </div>
          <article className="education-card">
            <div className="education-year">{education.period}</div>
            <div>
              <p>{education.institution}</p>
              <h3>{education.degree}</h3>
              <span>CGPA: {education.cgpa}</span>
            </div>
          </article>
        </section>

        <section className="section" id="contact">
          <div className="section-heading">
            <p>07 / CONNECT</p>
            <h2>Let's work together</h2>
          </div>
          <div className="contact-grid">
            <div>
              <h3>Open to DevOps, cloud, and infrastructure opportunities.</h3>
              <p>
                Use the form to open a configured email application, or connect
                through GitHub.
              </p>
              <div className="contact-links">
                {profile.email ? (
                  <a href={`mailto:${profile.email}`}>
                    <Mail size={18} />
                    <span>
                      <small>Email</small>
                      {profile.email}
                    </span>
                  </a>
                ) : (
                  <span className="placeholder-contact">
                    <Mail size={18} />
                    <span>
                      <small>Email</small>Update required
                    </span>
                  </span>
                )}
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Code2 size={18} />
                  <span>
                    <small>GitHub</small>PADIGUNDLA
                  </span>
                </a>
              </div>
            </div>
            {profile.email ? (
              <form className="contact-form" onSubmit={submitForm} noValidate>
                <label>
                  Name
                  <input
                    value={formState.name}
                    onChange={(event) =>
                      setFormState({ ...formState, name: event.target.value })
                    }
                    aria-label="Name"
                  />
                </label>
                <label>
                  Email
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(event) =>
                      setFormState({ ...formState, email: event.target.value })
                    }
                    aria-label="Email"
                  />
                </label>
                <label>
                  Message
                  <textarea
                    value={formState.message}
                    onChange={(event) =>
                      setFormState({
                        ...formState,
                        message: event.target.value,
                      })
                    }
                    aria-label="Message"
                    rows={5}
                  />
                </label>
                {formError && (
                  <p className="form-error" role="alert">
                    {formError}
                  </p>
                )}
                <button className="button primary" type="submit">
                  Open email draft <Mail size={17} />
                </button>
              </form>
            ) : (
              <div className="form-placeholder">
                <p>Contact form configuration required</p>
                <span>
                  Add a verified professional email before enabling email
                  submissions.
                </span>
              </div>
            )}
          </div>
        </section>
      </main>

      <footer>
        <button className="brand" onClick={() => scrollToSection("home")}>
          <span className="brand-mark">PG</span>
          <span>Padigundla Ganesh</span>
        </button>
        <p>Copyright {currentYear} Padigundla Ganesh</p>
        <button
          className={`back-to-top ${showTop ? "visible" : ""}`}
          onClick={() => scrollToSection("home")}
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      </footer>
    </div>
  );
}

function NotFound() {
  return (
    <main className="not-found">
      <p>404</p>
      <h1>Page not found</h1>
      <a
        className="button primary"
        href="/Padigundla-Ganesh-Portfolio-Website/"
      >
        Return home
      </a>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Portfolio />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

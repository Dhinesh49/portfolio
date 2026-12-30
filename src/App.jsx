import React, { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Send,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import {
  aboutParagraphs,
  certificationsList,
  educationRecord,
  profileData,
  projectsList,
  skillCategories,
} from "./data/portfolioData";

const ROLES = [
  "AI & Machine Learning Engineer in Progress.",
  "Exploring Deep Learning & Generative AI.",
  "Building Practical ML & Intelligent Systems.",
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-2 text-xs font-medium tracking-[0.2em] text-[#A0A0A0] uppercase">
        {eyebrow}
      </p>
      <h2 className="font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const currentText = ROLES[roleIndex];
    let timeout;

    if (!deleting && charIndex < currentText.length) {
      timeout = setTimeout(() => setCharIndex((prev) => prev + 1), 36);
    } else if (!deleting && charIndex === currentText.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex((prev) => prev - 1), 18);
    } else {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, roleIndex]);

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  const categoryIcons = {
    Programming: Code2,
    "Machine Learning": Sparkles,
    "Currently Exploring": FolderGit2,
    Tools: Wrench,
  };

  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#000000]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <a
            href="#"
            className="font-display text-sm font-semibold tracking-wider text-white uppercase transition-opacity hover:opacity-80"
          >
            {profileData.name}
          </a>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[#A0A0A0] transition-colors duration-200 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white transition-colors hover:border-white/40 md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0A0A0A] px-5 py-4 md:hidden">
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-1 text-sm text-[#A0A0A0] transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="border-b border-white/10 py-24 sm:py-32">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <p className="mb-4 text-xs font-medium tracking-[0.22em] text-[#A0A0A0] uppercase">
              B.E. CSE (AI &amp; ML) · 3rd Year
            </p>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              {profileData.name}
            </h1>

            <div className="mt-4 min-h-[2.25rem] sm:min-h-[2.75rem]">
              <p className="font-display text-xl font-medium text-[#E5E5E5] sm:text-2xl">
                <span>{ROLES[roleIndex].slice(0, charIndex)}</span>
                <span
                  aria-hidden="true"
                  className="cursor-blink ml-0.5 inline-block h-5 w-[2px] translate-y-0.5 bg-white sm:h-6"
                />
              </p>
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A0A0A0] sm:text-lg">
              {profileData.intro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md border border-white bg-white px-5 py-2.5 text-sm font-medium text-black transition-all duration-200 hover:bg-transparent hover:text-white"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-transparent px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:border-white hover:bg-white/5"
              >
                Contact Me
              </a>

              <div className="ml-0 flex items-center gap-2.5 sm:ml-2">
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#0A0A0A] text-[#A0A0A0] transition-all duration-200 hover:border-white hover:text-white"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#0A0A0A] text-[#A0A0A0] transition-all duration-200 hover:border-white hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About Me */}
        <section id="about" className="border-b border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="About Me"
              title="Grounded in fundamentals, building toward applied AI."
            />
            <div className="max-w-3xl space-y-5 text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
              {aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? "text-[#E5E5E5]" : ""}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="border-b border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Technical Skills"
              title="Core stack and active exploration."
              description="Languages, machine learning libraries, modern AI topics under study, and development tools."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {skillCategories.map((category) => {
                const IconComponent = categoryIcons[category.title] || Code2;
                return (
                  <div
                    key={category.title}
                    className="rounded-lg border border-white/12 bg-[#0A0A0A] p-6 transition-colors duration-200 hover:border-white/30"
                  >
                    <div className="mb-4 flex items-center gap-2.5">
                      <IconComponent className="h-4 w-4 text-white" />
                      <h3 className="font-display text-base font-semibold text-white">
                        {category.title}
                      </h3>
                    </div>

                    <ul className="flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <li
                          key={skill}
                          className="rounded border border-white/12 bg-[#000000] px-3 py-1.5 text-xs font-medium text-[#D4D4D4] transition-colors hover:border-white/35 hover:text-white"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-b border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Projects"
              title="Selected machine learning work."
              description="Hands-on implementations focused on data preparation, predictive modeling, and clean engineering structure."
            />

            <div className="grid gap-5 md:grid-cols-2">
              {projectsList.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-lg border border-white/12 bg-[#0A0A0A] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35"
                >
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A0A0A0]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="rounded border border-white/10 bg-[#000000] px-2.5 py-1 text-xs text-[#CCCCCC]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-4 border-t border-white/10 pt-4 text-xs font-medium">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-white transition-opacity hover:opacity-75"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub Repository
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#A0A0A0] transition-colors hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}

              {/* Placeholder card for upcoming projects */}
              <div className="flex flex-col justify-center rounded-lg border border-dashed border-white/20 bg-[#000000] p-6 text-left transition-colors hover:border-white/35">
                <p className="text-xs font-medium tracking-[0.18em] text-[#A0A0A0] uppercase">
                  In Progress
                </p>
                <h3 className="font-display mt-2 text-lg font-semibold text-white">
                  [Add more projects later]
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A0A0A0]">
                  New experiments and applications in neural networks, NLP, and RAG workflows will be added here as they take shape.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section id="education" className="border-b border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <SectionHeading
                  eyebrow="Education"
                  title="Academic Background"
                />
                <div className="rounded-lg border border-white/12 bg-[#0A0A0A] p-6">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-[#000000] text-white">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {educationRecord.degree}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#D4D4D4]">
                    {educationRecord.institution}
                  </p>
                  <p className="mt-3 text-xs font-medium tracking-wide text-[#A0A0A0] uppercase">
                    {educationRecord.graduation}
                  </p>
                </div>
              </div>

              <div id="certifications" className="lg:col-span-7">
                <SectionHeading
                  eyebrow="Certifications"
                  title="Courses & Credentials"
                />
                <ul className="divide-y divide-white/10 rounded-lg border border-white/12 bg-[#0A0A0A]">
                  {certificationsList.map((cert) => (
                    <li
                      key={cert.title}
                      className="flex flex-col justify-between gap-1 px-5 py-4 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center"
                    >
                      <span className="text-sm font-medium text-white">
                        {cert.title}
                      </span>
                      <span className="text-xs text-[#A0A0A0]">
                        {cert.issuer}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <SectionHeading
              eyebrow="Contact"
              title="Get in touch."
              description="Open to AI/ML learning opportunities, collaborative projects, and engineering discussions."
            />

            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center gap-3.5 rounded-lg border border-white/12 bg-[#0A0A0A] p-4 transition-colors hover:border-white/35"
                >
                  <Mail className="h-4 w-4 shrink-0 text-white" />
                  <div className="min-w-0">
                    <p className="text-xs text-[#A0A0A0]">Email</p>
                    <p className="truncate text-sm font-medium text-white">
                      {profileData.email}
                    </p>
                  </div>
                </a>

                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-lg border border-white/12 bg-[#0A0A0A] p-4 transition-colors hover:border-white/35"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-white" />
                  <div>
                    <p className="text-xs text-[#A0A0A0]">LinkedIn</p>
                    <p className="text-sm font-medium text-white">
                      linkedin.com/in/dhinesh-p-aiml
                    </p>
                  </div>
                </a>

                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-lg border border-white/12 bg-[#0A0A0A] p-4 transition-colors hover:border-white/35"
                >
                  <Github className="h-4 w-4 shrink-0 text-white" />
                  <div>
                    <p className="text-xs text-[#A0A0A0]">GitHub</p>
                    <p className="text-sm font-medium text-white">
                      github.com/dhineshp-aiml
                    </p>
                  </div>
                </a>
              </div>

              <form
                onSubmit={handleFormSubmit}
                className="space-y-4 rounded-lg border border-white/12 bg-[#0A0A0A] p-6 lg:col-span-7"
              >
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={handleFormChange}
                    placeholder="Your name"
                    className="w-full rounded-md border border-white/15 bg-[#000000] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] transition-colors focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={handleFormChange}
                    placeholder="you@example.com"
                    className="w-full rounded-md border border-white/15 bg-[#000000] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] transition-colors focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-[#D4D4D4]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={handleFormChange}
                    placeholder="Write your message..."
                    className="w-full resize-y rounded-md border border-white/15 bg-[#000000] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] transition-colors focus:border-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md border border-white bg-white px-5 py-2.5 text-sm font-medium text-black transition-all duration-200 hover:bg-transparent hover:text-white"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Send Message
                  </button>

                  {submitted && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white">
                      <Check className="h-4 w-4" />
                      Message recorded locally. Connect a form service for live delivery.
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0A0A0A] py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
          <div className="text-center sm:text-left">
            <p className="font-display text-sm font-medium text-white">
              {profileData.name}
            </p>
            <p className="mt-1 text-xs text-[#A0A0A0]">
              &copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={profileData.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-[#000000] text-[#A0A0A0] transition-colors hover:border-white hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-[#000000] text-[#A0A0A0] transition-colors hover:border-white hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-[#000000] px-3 py-2 text-xs font-medium text-white transition-colors hover:border-white"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

import RevealSection from "@/components/RevealSection";
import ProjectCards from "@/components/ProjectCards";
import SiteFooter from "@/components/SiteFooter";

const experience = [
  {
    title: <>built the production marketing site and toast pos integration for Sapa Investment Group</>,
    when: "summer 2026",
    meta: "next.js, react, vercel",
  },
  {
    title: (
      <>
        Student Ambassador for{" "}
        <a href="https://adobe.ly/UofUtah" target="_blank" rel="noopener noreferrer" className="link link--on">
          Adobe
        </a>{" "}
        at University of Utah
      </>
    ),
    when: "spring 2026",
    meta: "adobe express",
  },
];

const projects = [
  {
    title: "WeNav",
    award: "Sandia Choice Award",
    featured: true,
    tech: "Flutter, Dart, Next.js, React, TypeScript, Vercel",
    desc: "Safety-focused walking app connecting users with caregivers, built as a multi-semester capstone with a 5-person team and winner of the Sandia Choice Award. Built the Flutter live map of high-risk areas from approved user reports with text-to-speech alerts, and developed the Next.js web app and landing page deployed on Vercel.",
  },
  {
    title: "Manual Driving Simulator",
    tech: "C++, Qt, Qt Creator",
    desc: "Desktop-based driving simulator allowing real-time control of steering, acceleration, and braking. Implemented event-driven input handling using Qt’s signal–slot system and structured the application with a model–view architecture to understand separation of physics logic, rendering, and user input.",
  },
  {
    title: "Snake Client & Score Server",
    tech: "C#, .NET, MVC, SQL Server, TCP/IP, HTTP",
    desc: "Networked Snake game with a client–server architecture that records live game data to a SQL Server database. Built a lightweight HTTP server from scratch to render game history and statistics, applying MVC principles to separate networking, data models, and presentation logic.",
  },
  {
    title: "Sprite Editor",
    tech: "C++, Qt, Qt Creator, qmake",
    desc: "Desktop sprite editor supporting multi-layer editing, per-pixel drawing tools, onion skinning, and frame-based animation. Designed an event-driven GUI using Qt’s signal–slot architecture and structured the project with a model–view design for maintainability and extensibility.",
  },
  {
    title: "Personal Website",
    tech: "Next.js, React, Tailwind CSS, TypeScript",
    desc: "Developed a simple personal portfolio website using Next.js and Tailwind CSS to showcase projects and experience.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1 className="hero__name">
          <span>Danny</span> <span>Le</span>
        </h1>
        <div className="hero__foot">
          <div className="hero__links">
            <a href="/MyResume.pdf" target="_blank" rel="noopener noreferrer" className="link">Resume</a>
            <a href="https://github.com/danny-tle" target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
            <a href="https://www.linkedin.com/in/dannyle4/" target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
          </div>
          <a href="#experience" className="scroll-cue">
            <span className="scroll-cue__square" aria-hidden="true" />
            scroll
          </a>
        </div>
      </section>

      <div className="content">
        <section className="section" id="experience">
          <RevealSection className="section__label">
            <h2 className="section-heading">
              <span className="marker marker--red" aria-hidden="true" />
              Experience
            </h2>
          </RevealSection>
          <RevealSection delay={100}>
            <ul className="list">
              {experience.map((e, i) => (
                <li key={i} className="row">
                  <p className="row__when">{e.when}</p>
                  <div>
                    <p className="row__title">{e.title}</p>
                    <p className="row__meta">{e.meta}</p>
                  </div>
                </li>
              ))}
            </ul>
          </RevealSection>
        </section>

        <section className="section" id="projects">
          <RevealSection className="section__label">
            <h2 className="section-heading">
              <span className="marker marker--green" aria-hidden="true" />
              Personal Projects
            </h2>
          </RevealSection>
          <ProjectCards projects={projects} />
        </section>

        <SiteFooter />
      </div>
    </>
  );
}

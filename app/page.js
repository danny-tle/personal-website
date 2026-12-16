import RevealSection from "@/components/RevealSection";
import ProjectList from "@/components/ProjectList";
import SiteFooter from "@/components/SiteFooter";

const experience = [
  {
    title: <>built the production marketing site and toast pos integration for Sapa Investment Group</>,
    meta: "summer 2026 · next.js, react, vercel",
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
    meta: "spring 2026 · adobe express",
  },
];

const projects = [
  {
    title: "WeNav",
    award: "Sandia Choice Award",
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
      <RevealSection delay={120}>
        <section className="section">
          <h2 className="section-heading">
            Experience
          </h2>
          <ul className="list">
            {experience.map((e, i) => (
              <li key={i} className="item">
                <div className="item__row">
                  <p className="item__title">{e.title}</p>
                  <p className="item__meta">{e.meta}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </RevealSection>

      <RevealSection delay={240}>
        <section className="section">
          <h2 className="section-heading">
            Personal Projects
          </h2>
          <ProjectList projects={projects} />
        </section>
      </RevealSection>

      <RevealSection delay={360}>
        <SiteFooter />
      </RevealSection>
    </>
  );
}

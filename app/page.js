import HomeHero from "@/components/HomeHero";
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
    href: "https://wenav.company",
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
      <HomeHero />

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

        <section className="section" id="about">
          <RevealSection className="section__label">
            <h2 className="section-heading">
              <span className="marker marker--blue" aria-hidden="true" />
              About
            </h2>
          </RevealSection>
          <RevealSection delay={100}>
            <div className="about">
              <p className="about__text">
                I am currently a Computer Science major, aiming for my Mathematics minor at the
                University of Utah. I have a passion for web/app development, UI/UX design, with
                backgrounds in Human Centered Design, Computer Vision, &amp; Data Wrangling.
              </p>
              <p className="about__text">
                There is much more I have to learn. I am always looking for opportunities to expand my
                skills and grow.{" "}
                <a href="mailto:dannyle4.contact@gmail.com" className="link link--on">
                  You can connect with me at the following:
                </a>
              </p>
              <div className="icons">
                <a href="https://github.com/danny-tle" target="_blank" rel="noopener noreferrer" className="icon-link">
                  <img src="/github.svg" alt="GitHub" width={24} height={24} />
                </a>
                <a href="https://www.linkedin.com/in/dannyle4/" target="_blank" rel="noopener noreferrer" className="icon-link">
                  <img src="/linkedin.svg" alt="LinkedIn" width={24} height={24} />
                </a>
              </div>
            </div>
          </RevealSection>
        </section>

        <SiteFooter />
      </div>
    </>
  );
}

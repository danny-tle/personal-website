import RevealSection from "@/components/RevealSection";
import SiteFooter from "@/components/SiteFooter";

export default function AboutPage() {
  return (
    <>
      <RevealSection delay={0}>
        <h2 className="section-heading">hello!</h2>
      </RevealSection>

      <section className="section">
        <RevealSection delay={120}>
          <p className="about-text">
            I am currently a Computer Science major, aiming for my Mathematics minor at the
            University of Utah. I have a passion for web/app development, UI/UX design, with
            backgrounds in Human Centered Design, Computer Vision, &amp; Data Wrangling.
          </p>
        </RevealSection>

        <RevealSection delay={240}>
          <p className="about-text">
            There is much more I have to learn. I am always looking for opportunities to expand my
            skills and grow.{" "}
            <a href="mailto:dannyle4.contact@gmail.com" className="link link--on">
              You can connect with me at the following:
            </a>
          </p>
        </RevealSection>

        <RevealSection delay={360}>
          <div className="icons">
            <a href="https://github.com/danny-tle" target="_blank" rel="noopener noreferrer" className="icon-link">
              <img src="/github.svg" alt="GitHub" width={28} height={28} />
            </a>
            <a href="https://www.linkedin.com/in/dannyle4/" target="_blank" rel="noopener noreferrer" className="icon-link">
              <img src="/linkedin.svg" alt="LinkedIn" width={28} height={28} />
            </a>
          </div>
        </RevealSection>
      </section>

      <RevealSection delay={480}>
        <SiteFooter />
      </RevealSection>
    </>
  );
}

import RevealSection from "@/components/RevealSection";
import SiteFooter from "@/components/SiteFooter";

export default function AboutPage() {
  return (
    <>
      <section className="hero hero--short">
        <h1 className="hero__name">
          <span>hello!</span>
        </h1>
      </section>

      <div className="content">
        <section className="section">
          <RevealSection className="section__label">
            <h2 className="section-heading">
              <span className="marker marker--blue" aria-hidden="true" />
              About
            </h2>
          </RevealSection>

          <div>
            <RevealSection delay={100}>
              <p className="about-text">
                I am currently a Computer Science major, aiming for my Mathematics minor at the
                University of Utah. I have a passion for web/app development, UI/UX design, with
                backgrounds in Human Centered Design, Computer Vision, &amp; Data Wrangling.
              </p>
            </RevealSection>

            <RevealSection delay={220}>
              <p className="about-text">
                There is much more I have to learn. I am always looking for opportunities to expand my
                skills and grow.{" "}
                <a href="mailto:dannyle4.contact@gmail.com" className="link link--on">
                  You can connect with me at the following:
                </a>
              </p>
            </RevealSection>

            <RevealSection delay={340}>
              <div className="icons">
                <a href="https://github.com/danny-tle" target="_blank" rel="noopener noreferrer" className="icon-link">
                  <img src="/github.svg" alt="GitHub" width={28} height={28} />
                </a>
                <a href="https://www.linkedin.com/in/dannyle4/" target="_blank" rel="noopener noreferrer" className="icon-link">
                  <img src="/linkedin.svg" alt="LinkedIn" width={28} height={28} />
                </a>
              </div>
            </RevealSection>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
}

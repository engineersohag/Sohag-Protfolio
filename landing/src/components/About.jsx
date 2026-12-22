import { useState } from 'react';
import { BRAND } from '../content';

const About = () => {
  const [photoOk, setPhotoOk] = useState(true);

  return (
    <section id="about" className="scroll-mt-24 bg-white py-20 md:py-28" aria-labelledby="about-title">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="mx-auto w-full max-w-sm">
          <div className="overflow-hidden rounded-3xl bg-navy">
            {photoOk ? (
              <img
                src="/founder.webp"
                alt="Sohag Hosen, founder of SohagOps"
                width="720"
                height="720"
                className="aspect-[4/5] w-full object-cover object-top"
                onError={() => setPhotoOk(false)}
              />
            ) : (
              <div className="grid aspect-[4/5] place-items-center text-5xl font-semibold text-white" aria-hidden="true">
                SH
              </div>
            )}
          </div>
        </div>
        <div>
          <p className="kicker">The founder</p>
          <h2 id="about-title" className="section-title mt-4">
            {BRAND.founder}
          </h2>
          <p className="mt-2 text-sm font-medium text-action">{BRAND.role}</p>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
            <p>
              {BRAND.founder} founded SohagOps for growing agencies that are past the scrappy stage and stuck with tools that do not talk to each other. The work is integrations, automation, and custom software.
            </p>
            <p>
              He has designed and shipped production platforms: client portals, payment and identity integrations, and internal admin systems. That record lives in the founder portfolio, separate from this site so the business and the personal work each have a clear home.
            </p>
            <p>Based in Dhaka. Working with marketing agencies in the UK and the USA.</p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={BRAND.portfolioUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary-dark">
              Founder portfolio
            </a>
            <a href="#contact" className="btn-primary">
              Book a call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

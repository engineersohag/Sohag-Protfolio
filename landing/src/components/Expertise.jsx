import { Reveal, Tilt } from './Fx';

const Expertise = ({ skills }) => (
  <section id="expertise" className="scroll-mt-20 bg-white py-20 md:py-28" aria-labelledby="expertise-title">
    <div className="container-page">
      <Reveal>
        <p className="kicker">Expertise</p>
        <h2 id="expertise-title" className="section-title mt-4 max-w-2xl">
          Where the work usually lands.
        </h2>
      </Reveal>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, i) => (
          <Reveal as="li" key={skill.slug} delay={(i % 3) * 0.08}>
            <Tilt className="h-full" max={8}>
              <div className="card card-glow h-full p-6">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-action to-signal text-sm font-semibold text-white shadow-lg shadow-action/20">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 text-base font-semibold">{skill.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{skill.summary}</p>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

export default Expertise;

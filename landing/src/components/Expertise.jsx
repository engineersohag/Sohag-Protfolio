const Expertise = ({ skills }) => (
  <section id="expertise" className="scroll-mt-20 bg-white py-20 md:py-28" aria-labelledby="expertise-title">
    <div className="container-page">
      <p className="kicker">Expertise</p>
      <h2 id="expertise-title" className="section-title mt-4 max-w-2xl">
        Where the work usually lands.
      </h2>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill) => (
          <li key={skill.slug} className="rounded-2xl bg-paper p-6 ring-1 ring-line">
            <h3 className="text-base font-semibold">{skill.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{skill.summary}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Expertise;

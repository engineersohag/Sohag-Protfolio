const Services = ({ services }) => (
  <section id="services" className="scroll-mt-20 bg-white py-20 md:py-28" aria-labelledby="services-title">
    <div className="container-page">
      <p className="kicker">Services</p>
      <h2 id="services-title" className="section-title mt-4 max-w-2xl">
        Four ways to make the business systems work together.
      </h2>
      <div className="mt-12 divide-y divide-line border-y border-line">
        {services.map((service) => (
          <article key={service.slug} className="grid gap-6 py-8 md:grid-cols-[8rem_1fr_1fr] md:py-10">
            <p className="text-sm font-semibold tracking-wide text-action">{service.number}</p>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{service.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{service.summary}</p>
            </div>
            <ul className="space-y-2.5 text-sm text-navy">
              {service.items.map((item) => (
                <li key={item.label} className="flex items-start justify-between gap-3">
                  <span className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-signal" aria-hidden="true" />
                    {item.label}
                  </span>
                  {item.future && (
                    <span className="flex-none rounded-full bg-paper px-2 py-0.5 text-[11px] font-medium text-muted ring-1 ring-line">
                      Future
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Services;

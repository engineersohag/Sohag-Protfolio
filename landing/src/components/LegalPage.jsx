import { useEffect } from 'react';
import { BRAND } from '../content';
import { LEGAL_LINKS, LEGAL_UPDATED } from '../legal';

const WHATSAPP = `https://wa.me/8801750965595?text=${encodeURIComponent('Hi SohagOps, I need some help.')}`;

/** Support, terms, privacy and refund pages share this layout. */
const LegalPage = ({ slug, page }) => {
  useEffect(() => {
    document.title = `${page.title} · ${BRAND.name}`;
    window.scrollTo(0, 0);
  }, [page.title]);

  const isSupport = slug === 'support';

  return (
    <>
      <section className="hero-dark hero-grid relative overflow-hidden pb-16 pt-36 text-white md:pb-20 md:pt-44">
        <div className="container-page relative">
          <nav aria-label="Breadcrumb" className="text-sm text-white/50">
            <a href="/" className="hover:text-white">
              Home
            </a>
            <span className="mx-2">/</span>
            <span className="text-white/80">{page.title}</span>
          </nav>
          <p className="kicker-slash kicker-slash-dark mt-8">{page.kicker}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-6xl">{page.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{page.intro}</p>
          {!isSupport && <p className="mt-6 text-sm font-semibold text-white/45">Last updated: {page.updated || LEGAL_UPDATED}</p>}
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[1fr_300px]">
          <article className="rounded-[28px] bg-white p-6 shadow-[0_1px_0_rgb(11_26_54/0.06)] ring-1 ring-line sm:p-10">
            {page.sections.map((section) => (
              <section key={section.heading} className="legal-section">
                <h2 className="text-xl font-extrabold tracking-tight text-navy sm:text-2xl">{section.heading}</h2>
                {section.text && <p className="mt-3 leading-relaxed text-muted">{section.text}</p>}
                {section.list && (
                  <ul className="mt-4 space-y-2.5">
                    {section.list.map((item) => (
                      <li key={item} className="flex gap-3 leading-relaxed text-muted">
                        <span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-action" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.faq && (
                  <div className="mt-5 divide-y divide-line rounded-2xl ring-1 ring-line">
                    {section.faq.map((item) => (
                      <details key={item.q} className="group px-5 py-4">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-navy">
                          {item.q}
                          <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-paper text-action transition group-open:rotate-45" aria-hidden="true">
                            +
                          </span>
                        </summary>
                        <p className="mt-3 leading-relaxed text-muted">{item.a}</p>
                      </details>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[24px] bg-white p-6 ring-1 ring-line">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-navy">Support &amp; legal</p>
              <ul className="mt-4 space-y-1">
                {LEGAL_LINKS.filter((item) => !item.href.startsWith('/#')).map((item) => {
                  const current = item.href === `/${slug}`;
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        aria-current={current ? 'page' : undefined}
                        className={`block rounded-xl px-3 py-2.5 text-sm font-semibold transition ${current ? 'bg-action text-white' : 'text-muted hover:bg-paper hover:text-navy'}`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="rounded-[24px] bg-navy p-6 text-white">
              <p className="text-lg font-extrabold">Still have a question?</p>
              <p className="mt-2 text-sm leading-relaxed text-white/65">Message us and a real person will reply.</p>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#15803d] px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5">
                Chat on WhatsApp
              </a>
              <a href={`mailto:${BRAND.email}`} className="mt-3 flex items-center justify-center rounded-full border border-white/25 px-5 py-3 text-sm font-semibold transition hover:bg-white hover:text-navy">
                {BRAND.email}
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
};

export default LegalPage;

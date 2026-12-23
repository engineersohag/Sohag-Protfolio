import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SiWhatsapp } from 'react-icons/si';
import { PRODUCT_DETAILS, PRODUCT_FILTERS, PRODUCTS } from '../content';
import { Reveal } from './Fx';

/** WhatsApp chat pre-filled with the product the visitor was looking at. */
const buildSimilarLink = (product) => {
  const what = product.category ? `${product.name} (${product.category})` : product.name;
  const lines = [`Hi SohagOps, I saw ${what} on sohagops.com and I'd like something similar built for me.`];
  if (product.url) lines.push('', `Reference: ${product.url}`);
  return `https://wa.me/8801750965595?text=${encodeURIComponent(lines.join('\n'))}`;
};

const ICONS = {
  chart: 'M4 19h16M6 16l4-5 3 3 5-7M15 7h3v3',
  calendar: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4M9 14h2M13 14h2M9 17h2',
  users: 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-3.3 2.9-5.5 6.5-5.5s6.5 2.2 6.5 5.5M16 4.5a3.5 3.5 0 010 6.5M18.5 14.8c1.8.7 3 2.4 3 5.2',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z',
  play: 'M4 5h16v11H4zM10 8.5v4l3.5-2-3.5-2zM8 20h8M12 16v4',
  cap: 'M12 4L2 9l10 5 10-5-10-5zM6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6',
  trophy: 'M8 4h8v5a4 4 0 01-8 0V4zM8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M8 20h8M10 17h4',
  bag: 'M6 8h12l-1 12H7L6 8zM9 8V6a3 3 0 016 0v2',
  store: 'M4 9l1.5-5h13L20 9M4 9h16M4 9v1a2.5 2.5 0 005 0 2.5 2.5 0 005 0 2.5 2.5 0 005 0V9M5 12.5V20h14v-7.5M10 20v-4h4v4',
};

const Icon = ({ d, className = 'h-4 w-4', strokeWidth = 1.9 }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

const host = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

const ProductCard = ({ product, onOpen }) => (
  <button type="button" onClick={() => onOpen(product.slug)} className="product-card group w-full text-left" aria-haspopup="dialog">
    <div className="product-shot">
      <div className="product-bar" aria-hidden="true">
        <span className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
          <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
          <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        </span>
        <span className="product-url">
          <Icon d="M7 11V8a5 5 0 0110 0v3M5 11h14v9H5z" className="h-3 w-3" strokeWidth={2.2} />
          {host(product.url)}
        </span>
      </div>
      <div className="product-img-wrap">
        <img src={product.image} alt={`${product.name} live website`} loading="lazy" width="1200" height="576" className="product-img" />
        <span className="product-live">
          <span className="product-live-dot" /> Live
        </span>
      </div>
    </div>

    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-action/15 text-[#60a5fa] ring-1 ring-action/25 transition group-hover:bg-action group-hover:text-white">
          <Icon d={ICONS[product.icon]} className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="truncate text-lg font-extrabold tracking-tight text-white">{product.name}</h3>
          <p className="truncate text-xs font-semibold uppercase tracking-wider text-white/70">{product.category}</p>
        </div>
      </div>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-white/65">{product.summary}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {product.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-white/70">
            {tag}
          </li>
        ))}
      </ul>
      <span className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-bold text-white">
        View product details
        <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition duration-300 group-hover:bg-action">
          <Icon d="M4 12h16M14 6l6 6-6 6" className="h-4 w-4" strokeWidth={2.2} />
        </span>
      </span>
    </div>
  </button>
);

/** Full product details in a dialog: gallery, overview, features, stack, live link. */
const ProductModal = ({ slug, onClose, onStep }) => {
  const reduce = useReducedMotion();
  const product = PRODUCTS.find((p) => p.slug === slug);
  const details = PRODUCT_DETAILS[slug] || {};
  const gallery = details.gallery?.length ? details.gallery : [product.image];
  const [shot, setShot] = useState(0);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => setShot(0), [slug]);

  useEffect(() => {
    lastFocus.current = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onStep(1);
      if (event.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      lastFocus.current?.focus?.();
    };
  }, [onClose, onStep]);

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="product-modal relative max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-t-[28px] bg-white text-navy sm:rounded-[28px]"
        initial={reduce ? false : { y: 40, scale: 0.97, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={reduce ? undefined : { y: 30, scale: 0.98, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button ref={closeRef} type="button" onClick={onClose} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white text-navy shadow-lg ring-1 ring-line transition hover:rotate-90 hover:bg-navy hover:text-white" aria-label="Close product details">
          <Icon d="M6 6l12 12M18 6L6 18" className="h-5 w-5" strokeWidth={2.2} />
        </button>

        <div className="grid lg:grid-cols-[1.25fr_1fr]">
          {/* Gallery */}
          <div className="bg-paper p-4 sm:p-6">
            <div className="overflow-hidden rounded-2xl bg-white shadow-xl shadow-navy/10 ring-1 ring-line">
              <div className="product-bar">
                <span className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="product-url">
                  <Icon d="M7 11V8a5 5 0 0110 0v3M5 11h14v9H5z" className="h-3 w-3" strokeWidth={2.2} />
                  {host(product.url)}
                </span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden bg-[#f1f5f9]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={gallery[shot]}
                    src={gallery[shot]}
                    alt={`${product.name} screenshot ${shot + 1} of ${gallery.length}`}
                    className="absolute inset-0 h-full w-full object-contain"
                    initial={reduce ? false : { opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduce ? undefined : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  />
                </AnimatePresence>
                {gallery.length > 1 && (
                  <>
                    <button type="button" onClick={() => setShot((shot - 1 + gallery.length) % gallery.length)} className="gallery-nav left-3" aria-label="Previous screenshot">
                      <Icon d="M15 6l-6 6 6 6" className="h-4 w-4" strokeWidth={2.4} />
                    </button>
                    <button type="button" onClick={() => setShot((shot + 1) % gallery.length)} className="gallery-nav right-3" aria-label="Next screenshot">
                      <Icon d="M9 6l6 6-6 6" className="h-4 w-4" strokeWidth={2.4} />
                    </button>
                  </>
                )}
              </div>
            </div>
            {gallery.length > 1 && (
              <div className="mt-4 flex gap-3">
                {gallery.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setShot(i)}
                    aria-label={`Show screenshot ${i + 1}`}
                    aria-current={i === shot}
                    className={`h-16 w-24 overflow-hidden rounded-xl ring-2 transition sm:h-20 sm:w-32 ${i === shot ? 'ring-action' : 'opacity-60 ring-transparent hover:opacity-100'}`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover object-top" loading="lazy" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex items-center gap-3 pr-10">
              <span className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-action text-white">
                <Icon d={ICONS[product.icon]} className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <h3 id="product-modal-title" className="text-2xl font-extrabold tracking-tight">
                  {product.name}
                </h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{product.category}</p>
              </div>
            </div>
            <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#22c55e]/10 px-3 py-1 text-xs font-bold text-[#16a34a]">
              <span className="product-live-dot" /> Live in production
            </span>

            <p className="mt-5 leading-relaxed text-muted">{details.overview || product.summary}</p>

            {details.features?.length > 0 && (
              <>
                <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.14em] text-navy">What it does</p>
                <ul className="mt-3 space-y-2.5">
                  {details.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm leading-relaxed text-navy">
                      <span className="mt-0.5 grid h-5 w-5 flex-none place-items-center rounded-full bg-action text-white">
                        <Icon d="M5 12l5 5L20 7" className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {details.stack?.length > 0 && (
              <>
                <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.14em] text-navy">Built with</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {details.stack.map((tech) => (
                    <li key={tech} className="rounded-full bg-paper px-3 py-1 text-xs font-semibold text-navy ring-1 ring-line">
                      {tech}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:flex-col lg:pt-8 xl:flex-row">
              <a href={product.url} target="_blank" rel="noopener noreferrer" className="contact-submit flex-1 whitespace-nowrap">
                Visit live site
                <Icon d="M7 17L17 7M9 7h8v8" className="h-4 w-4" strokeWidth={2.2} />
              </a>
              <a
                href={buildSimilarLink(product)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-navy px-5 py-3 text-[15px] font-bold text-navy transition hover:bg-navy hover:text-white"
              >
                <SiWhatsapp className="h-4 w-4 flex-none text-[#25d366]" aria-hidden="true" />
                Build something similar
              </a>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-muted">
              <button type="button" onClick={() => onStep(-1)} className="inline-flex items-center gap-1.5 hover:text-action">
                <Icon d="M15 6l-6 6 6 6" className="h-4 w-4" strokeWidth={2.2} /> Previous
              </button>
              <span>
                {PRODUCTS.findIndex((p) => p.slug === slug) + 1} / {PRODUCTS.length}
              </span>
              <button type="button" onClick={() => onStep(1)} className="inline-flex items-center gap-1.5 hover:text-action">
                Next <Icon d="M9 6l6 6-6 6" className="h-4 w-4" strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

/** Live products, with real screenshots of each site and a category filter. */
const Products = () => {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState('all');
  const [openSlug, setOpenSlug] = useState(null);
  const close = useCallback(() => setOpenSlug(null), []);
  const step = useCallback(
    (dir) =>
      setOpenSlug((current) => {
        const i = PRODUCTS.findIndex((p) => p.slug === current);
        return PRODUCTS[(i + dir + PRODUCTS.length) % PRODUCTS.length].slug;
      }),
    [],
  );
  const visible = PRODUCTS.filter((product) => filter === 'all' || product.group === filter);

  return (
    <section id="products" className="relative scroll-mt-24 overflow-hidden bg-ink py-20 text-white md:py-28" aria-labelledby="products-title">
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-page relative">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="kicker-slash kicker-slash-dark">Products</p>
            <h2 id="products-title" className="mt-4 max-w-3xl text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-5xl">
              Products we built, <span className="text-[#60a5fa]">live today.</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60">
              Real platforms running in production for real customers. Every screenshot is the live site, and every card opens it.
            </p>
          </div>
          <div className="flex items-center gap-6">
            {[
              [PRODUCTS.length, 'Live products'],
              [PRODUCT_FILTERS.length - 1, 'Industries'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-4xl font-extrabold text-white">{value}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-white/70">{label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter products">
          {PRODUCT_FILTERS.map((item) => {
            const count = item.id === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.group === item.id).length;
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${active ? 'bg-action text-white' : 'bg-white/[0.06] text-white/70 ring-1 ring-white/10 hover:text-white'}`}
              >
                {item.label} <span className={active ? 'text-white/70' : 'text-white/40'}>{count}</span>
              </button>
            );
          })}
        </div>

        <motion.ul layout={!reduce} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((product, i) => (
              <motion.li
                key={product.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: reduce ? 0 : Math.min(i, 5) * 0.05 }}
                className="h-full"
              >
                <ProductCard product={product} onOpen={setOpenSlug} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <AnimatePresence>{openSlug && <ProductModal key="product-modal" slug={openSlug} onClose={close} onStep={step} />}</AnimatePresence>
    </section>
  );
};

export default Products;

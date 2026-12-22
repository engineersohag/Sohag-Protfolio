import { useState } from 'react';
import { EXAMPLE_TESTIMONIALS, EXAMPLE_VIDEO_TESTIMONIALS, TESTIMONIALS, VIDEO_TESTIMONIALS } from '../content';
import { Carousel, Marquee, Reveal } from './Fx';

/*
 * Client testimonials: two text rows that scroll in opposite directions and a
 * carousel of video feedback. Only real client words go in TESTIMONIALS and
 * VIDEO_TESTIMONIALS (content.js). The section hides itself while both are empty.
 */

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

const Stars = ({ value = 5 }) => (
  <span className="flex gap-0.5 text-[#fbbf24]" aria-label={`${value} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, i) => (
      <svg key={i} viewBox="0 0 24 24" className={`h-4 w-4 ${i < value ? '' : 'opacity-25'}`} fill="currentColor" aria-hidden="true">
        <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" />
      </svg>
    ))}
  </span>
);

const Avatar = ({ name, photo }) =>
  photo ? (
    <img src={photo} alt="" className="h-11 w-11 flex-none rounded-full object-cover ring-2 ring-white" loading="lazy" />
  ) : (
    <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-action text-sm font-extrabold text-white">{initials(name)}</span>
  );

const QuoteCard = ({ item }) => (
  <figure className="quote-card">
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2">
        <Stars value={item.rating ?? 5} />
        {item.example && <ExampleBadge />}
      </span>
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-action/20" fill="currentColor" aria-hidden="true">
        <path d="M9.5 6C6.5 7 4.5 9.6 4.5 13v5h6v-6h-3c0-2 1.1-3.6 3-4.3L9.5 6zm9 0c-3 1-5 3.6-5 7v5h6v-6h-3c0-2 1.1-3.6 3-4.3L18.5 6z" />
      </svg>
    </div>
    <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-navy">“{item.quote}”</blockquote>
    <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
      <Avatar name={item.name} photo={item.photo} />
      <span className="min-w-0">
        <span className="block truncate font-bold text-navy">{item.name}</span>
        <span className="block truncate text-xs text-muted">{[item.role, item.company].filter(Boolean).join(', ')}</span>
      </span>
      {item.product && <span className="ml-auto flex-none rounded-full bg-paper px-2.5 py-1 text-[11px] font-semibold text-action ring-1 ring-line">{item.product}</span>}
    </figcaption>
  </figure>
);

const youtubeThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

const VideoCard = ({ item }) => {
  const [playing, setPlaying] = useState(false);
  const poster = item.poster || (item.youtubeId ? youtubeThumb(item.youtubeId) : '');

  return (
    <figure className="video-card">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-navy">
        {item.example ? (
          <div className="absolute inset-0">
            {poster && <img src={poster} alt="" className="h-full w-full object-cover opacity-70" loading="lazy" />}
            <span className="absolute inset-0 bg-ink/40" />
            <span className="video-play opacity-60">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5-11-6.5z" />
              </svg>
            </span>
            <span className="absolute left-3 top-3">
              <ExampleBadge />
            </span>
          </div>
        ) : playing ? (
          item.youtubeId ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0`}
              title={`Video feedback from ${item.name}`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video className="absolute inset-0 h-full w-full bg-black object-contain" src={item.src} poster={poster} controls autoPlay playsInline />
          )
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play video feedback from ${item.name}`}>
            {poster && <img src={poster} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />}
            <span className="absolute inset-0 bg-ink/35 transition group-hover:bg-ink/20" />
            <span className="video-play">
              <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7" fill="currentColor" aria-hidden="true">
                <path d="M8 5.5v13l11-6.5-11-6.5z" />
              </svg>
            </span>
            {item.duration && <span className="absolute bottom-3 right-3 rounded-md bg-ink/80 px-2 py-0.5 text-xs font-bold text-white">{item.duration}</span>}
          </button>
        )}
      </div>
      <figcaption className="mt-4 flex items-center gap-3 px-1">
        <Avatar name={item.name} photo={item.photo} />
        <span className="min-w-0">
          <span className="block truncate font-bold text-white">{item.name}</span>
          <span className="block truncate text-xs text-white/55">{[item.role, item.company].filter(Boolean).join(', ')}</span>
        </span>
      </figcaption>
      {item.quote && <p className="mt-3 px-1 text-sm leading-relaxed text-white/70">“{item.quote}”</p>}
    </figure>
  );
};

/** Example content shows only on ?preview=testimonials and only while real lists are empty. */
const previewMode = () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('preview') === 'testimonials';

const ExampleBadge = () => <span className="example-badge">Example</span>;

const Testimonials = () => {
  const preview = previewMode();
  const quotes = TESTIMONIALS.length ? TESTIMONIALS : preview ? EXAMPLE_TESTIMONIALS.map((t) => ({ ...t, example: true })) : [];
  const videos = VIDEO_TESTIMONIALS.length ? VIDEO_TESTIMONIALS : preview ? EXAMPLE_VIDEO_TESTIMONIALS.map((v) => ({ ...v, example: true })) : [];
  if (!quotes.length && !videos.length) return null;

  const half = Math.ceil(quotes.length / 2);
  const rowA = quotes.length > 3 ? quotes.slice(0, half) : quotes;
  const rowB = quotes.length > 3 ? quotes.slice(half) : quotes;
  const showingExamples = quotes.some((q) => q.example) || videos.some((v) => v.example);

  return (
    <section id="testimonials" className="scroll-mt-24 overflow-hidden bg-paper py-20 md:py-28" aria-labelledby="testimonials-title">
      <div className="container-page">
        <Reveal className="text-center">
          <p className="kicker-slash">Client feedback</p>
          <h2 id="testimonials-title" className="display-title mx-auto mt-4 max-w-4xl">
            What our clients <span className="text-action">say</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted">In their own words, from teams we have built and run systems for.</p>
          {showingExamples && (
            <p className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-[#fef3c7] px-4 py-2 text-xs font-bold text-[#92400e]">
              Layout preview: these cards show example content, not client quotes.
            </p>
          )}
        </Reveal>
      </div>

      {quotes.length > 0 && (
        <div className="quote-rows mt-12 space-y-5">
          <Marquee reverse className="quote-marquee">
            {rowA.map((item) => (
              <QuoteCard key={`a-${item.product || item.name}-${item.quote.slice(0, 24)}`} item={item} />
            ))}
          </Marquee>
          <Marquee className="quote-marquee">
            {rowB.map((item) => (
              <QuoteCard key={`b-${item.product || item.name}-${item.quote.slice(0, 24)}`} item={item} />
            ))}
          </Marquee>
        </div>
      )}

      {videos.length > 0 && (
        <div className="container-page mt-16">
          <div className="rounded-[32px] bg-ink p-6 text-white sm:p-10">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="kicker-slash kicker-slash-dark">Video feedback</p>
                <h3 className="mt-3 text-2xl font-extrabold uppercase tracking-tight sm:text-3xl">Hear it from our clients</h3>
              </div>
              <p className="max-w-sm text-sm text-white/55">Press play to watch each client talk about the work.</p>
            </div>
            <div className="mt-8">
              <Carousel label="Video testimonials" dark itemClass="w-[88%] sm:w-[48%] lg:w-[32%]">
                {videos.map((item, i) => (
                  <VideoCard key={item.youtubeId || item.src || `example-${i}`} item={item} />
                ))}
              </Carousel>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Testimonials;

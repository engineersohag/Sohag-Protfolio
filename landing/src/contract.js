/** Pure helpers shared by the landing page and the API contract tests. */

export const resolveApiBase = (value) => String(value ?? '').trim().replace(/\/$/, '');

export const collectionFromBody = (body) => {
  if (Array.isArray(body)) return body;
  if (body && typeof body === 'object' && Array.isArray(body.data)) return body.data;
  return null;
};

const numericOrder = (record) => {
  const value = record?.sort_order ?? record?.sortOrder;
  if (value == null || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
};

export const sortRecords = (records) =>
  records
    .map((record, index) => ({ record, index }))
    .sort((a, b) => {
      const ao = numericOrder(a.record);
      const bo = numericOrder(b.record);
      if (ao == null && bo == null) return a.index - b.index;
      if (ao == null) return 1;
      if (bo == null) return -1;
      if (ao !== bo) return ao - bo;
      return a.index - b.index;
    })
    .map(({ record }) => record);

export const normalizeItems = (items) => {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => {
      if (typeof item === 'string') {
        const label = item.trim();
        return label ? { label, future: false } : null;
      }
      if (!item || typeof item !== 'object') return null;
      const label = String(item.label || item.name || '').trim();
      if (!label) return null;
      return { label, future: Boolean(item.future) };
    })
    .filter(Boolean);
};

export const normalizeService = (raw, index) => {
  if (!raw || typeof raw !== 'object') return null;
  const title = String(raw.title || '').trim();
  if (!title) return null;
  const number = String(raw.number ?? index + 1).padStart(2, '0');
  return {
    id: raw.id ?? null,
    slug: String(raw.slug || raw.id || `service-${index + 1}`),
    number,
    title,
    summary: String(raw.summary || '').trim(),
    items: normalizeItems(raw.items),
  };
};

export const normalizeProject = (raw, index) => {
  if (!raw || typeof raw !== 'object') return null;
  const title = String(raw.title || '').trim();
  const summary = String(raw.summary || raw.description || '').trim();
  if (!title || !summary) return null;
  const tags = Array.isArray(raw.tags) ? raw.tags.map((tag) => String(tag).trim()).filter(Boolean) : [];
  return {
    id: raw.id ?? null,
    slug: String(raw.slug || raw.id || `project-${index + 1}`),
    title,
    summary,
    tags,
    href: String(raw.href || raw.portfolio_path || '/#work'),
    externalUrl: String(raw.external_url || raw.externalUrl || ''),
    image: /^(https?:\/\/|\/)/.test(String(raw.image || '')) ? String(raw.image) : '',
    imageAlt: String(raw.image_alt || raw.imageAlt || ''),
  };
};

export const normalizeSkill = (raw, index) => {
  if (!raw || typeof raw !== 'object') return null;
  const name = String(raw.name || raw.title || '').trim();
  const summary = String(raw.summary || '').trim();
  if (!name || !summary) return null;
  return {
    id: raw.id ?? null,
    slug: String(raw.slug || raw.id || `skill-${index + 1}`),
    name,
    summary,
  };
};

export const normalizeCollection = (records, normalize) =>
  sortRecords(records)
    .map((record, index) => normalize(record, index))
    .filter(Boolean);

/** First validation message for a field, from a Laravel-style errors object. */
export const firstFieldError = (errors, field) => {
  const value = errors?.[field];
  if (Array.isArray(value)) return value.find((item) => typeof item === 'string' && item) || '';
  if (typeof value === 'string') return value;
  return '';
};

const absoluteUrl = (value) => (/^(https?:\/\/|\/)/.test(String(value || '')) ? String(value) : '');

/** A published testimonial from GET /api/testimonials (managed in the admin panel). */
export const normalizeTestimonial = (raw) => {
  if (!raw || typeof raw !== 'object') return null;
  const name = String(raw.name || '').trim();
  if (!name) return null;
  const youtubeId = /^[A-Za-z0-9_-]{11}$/.test(String(raw.youtube_id || '')) ? String(raw.youtube_id) : '';
  const src = absoluteUrl(raw.video_src);
  const isVideo = raw.type === 'video' && Boolean(youtubeId || src);
  const quote = String(raw.quote || '').trim();
  if (!isVideo && !quote) return null;
  const rating = Math.min(5, Math.max(1, Number.parseInt(raw.rating, 10) || 5));
  return {
    type: isVideo ? 'video' : 'text',
    name,
    role: String(raw.role || ''),
    company: String(raw.company || ''),
    product: String(raw.product || ''),
    quote,
    rating,
    photo: absoluteUrl(raw.photo_url),
    youtubeId,
    src,
    poster: absoluteUrl(raw.poster_url),
  };
};

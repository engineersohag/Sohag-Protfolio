import { withBase } from './withBase';

/** Public-folder URL for the current build (`/` locally, `/bd/` in production). */
export const publicUrl = (path) => withBase(import.meta.env.BASE_URL, path);

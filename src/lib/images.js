/** Map a local /project/*.png screenshot to its optimised WebP copy. */
export const optimizedSrc = (src = '') => {
  const match = src.match(/^\/project\/([^/]+)\.png$/i);
  return match ? `/project/optimized/${match[1]}.webp` : null;
};

/**
 * Lets any "Discuss this…" button pre-select a project type in the contact
 * form. The value is stored for forms that mount later and broadcast for a
 * form that is already on screen.
 */
const KEY = 'contact:projectType';
export const PREFILL_EVENT = 'contact:prefill';

export const requestContactPrefill = (projectType) => {
  try {
    sessionStorage.setItem(KEY, projectType);
  } catch {
    /* storage unavailable */
  }
  window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail: { projectType } }));
};

export const consumeContactPrefill = () => {
  try {
    const value = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return value;
  } catch {
    return null;
  }
};

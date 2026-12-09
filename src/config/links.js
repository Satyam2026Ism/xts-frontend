// Google Form intake URL for candidate registration (/candidates "Fill The Form" buttons).
// Can also be overridden via VITE_CANDIDATE_FORM_URL at build time.
export const CANDIDATE_FORM_URL =
  import.meta.env.VITE_CANDIDATE_FORM_URL ||
  'https://docs.google.com/forms/d/e/1FAIpQLScBGHbbHeIfYDzavycwXuSbUKQ-rmorvCXdftkbEZGcBJBTAw/viewform?usp=header'

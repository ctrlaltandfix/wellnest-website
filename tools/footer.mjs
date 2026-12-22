// WellNest ships both pre-rendered footer HTML and React's live year.
// Match the brand and year together so unrelated copyright notices survive.
export function formatFooter(text) {
  return text
    .replace(/© (?:<!-- -->)?(?=\d{4}(?:<!-- -->)? WellNest\b)/g, "")
    .replaceAll('`© `,new Date().getFullYear(),` WellNest.', 'new Date().getFullYear(),` WellNest.');
}

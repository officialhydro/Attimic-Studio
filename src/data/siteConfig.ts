/**
 * Central configuration for ATTIMIC Creative Studio.
 * Replace placeholder contact details and form endpoint before production deployment.
 */
export const siteConfig = {
  brandName: 'ATTIMIC',
  businessName: 'ATTIMIC Creative Studio',
  tagline: 'An independent creative studio building distinctive advertising creatives and visual experiences for modern brands.',
  contact: {
    // Placeholder email — replace with official ATTIMIC studio email before launch
    email: 'hello@attimic.studio',
    isPlaceholderEmail: true,
    // Social links — replace with official ATTIMIC URLs before launch
    instagram: '',
    whatsappNumber: '+919477918404',
    whatsappUrl: 'https://wa.me/919477918404',
    behance: '',
    linkedin: '',
  },
  form: {
    // Set VITE_CONTACT_ENDPOINT in .env (e.g. Formspree, Netlify Forms, or custom API)
    endpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  },
  copyrightYear: new Date().getFullYear(),
};

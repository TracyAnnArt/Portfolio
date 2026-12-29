/** Records a resume open in Google Analytics (no-op if the tag is blocked or missing). */
export function trackResumeOpen(source: 'nav' | 'about' | 'footer') {
  window.gtag?.('event', 'resume_open', { link_location: source, file_name: 'Resume_Tracy_Ann_Jacot_dec_2026.docx.pdf' });
}

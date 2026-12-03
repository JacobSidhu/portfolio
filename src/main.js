// Entry script, loaded from index.html. Styles are linked separately in <head>.
import { initPages } from './scripts/pages.js';
import { initContactForm } from './scripts/contact-form.js';

initPages();
initContactForm();

// Resolve the PDF for both native module previews and Vite's hashed build assets.
const certificateUrl = new URL('./assets/courses/simplilearn-google-cloud.pdf', import.meta.url).href;
document.querySelectorAll('[data-certificate]').forEach(link => {
  link.href = certificateUrl;
});

const courseProvider = document.getElementById('course-provider');
const courseCards = document.querySelectorAll('.courses-content [data-provider]');
function filterCourses() {
  const selected = courseProvider.querySelector('input:checked');
  courseProvider.querySelector('[data-provider-label]').textContent = selected.nextElementSibling.textContent;
  courseCards.forEach(card => {
    card.hidden = selected.value !== 'all' && card.dataset.provider !== selected.value;
  });
}
courseProvider.addEventListener('change', () => {
  filterCourses();
  courseProvider.open = false;
  courseProvider.querySelector('summary').focus();
});
document.addEventListener('click', event => {
  if (!courseProvider.contains(event.target)) courseProvider.open = false;
});
courseProvider.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    courseProvider.open = false;
    courseProvider.querySelector('summary').focus();
  }
});
filterCourses();

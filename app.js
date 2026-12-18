// Hash router: each <section data-page> is a "folder". Without JS all sections simply show.
const pages = [...document.querySelectorAll('[data-page]')];
const links = [...document.querySelectorAll('.links a')];
const path = document.querySelector('#path');
const baseTitle = document.title;

function route() {
  const id = location.hash.replace(/^#\/?/, '');
  const page = pages.find(p => p.dataset.page === id) || pages[0];
  const dir = page === pages[0] ? '' : page.dataset.page;
  pages.forEach(p => (p.hidden = p !== page));
  links.forEach(a => a.toggleAttribute('aria-current', a.hash === '#/' + dir));
  path.textContent = dir && '/' + dir;
  document.title = dir ? `${dir}/ · ${baseTitle}` : baseTitle;
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();

// Filter chips on the experience listing.
const chips = [...document.querySelectorAll('.chip')];
chips.forEach(chip => chip.addEventListener('click', () => {
  const tag = chip.dataset.tag;
  chips.forEach(c => c.classList.toggle('is-on', c === chip));
  document.querySelectorAll('[data-tags]').forEach(r => (r.hidden = tag !== 'all' && r.dataset.tags !== tag));
}));

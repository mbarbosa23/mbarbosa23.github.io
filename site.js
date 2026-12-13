const menu = document.querySelector('.menu-button');
const navigation = document.querySelector('#site-nav');
const compact = matchMedia('(max-width: 760px)');

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('is-open');
}

menu.hidden = false;
menu.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('is-open');
  menu.setAttribute('aria-expanded', String(isOpen));
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
compact.addEventListener('change', closeMenu);

const filters = document.querySelector('.filters');
if (filters) {
  const buttons = [...filters.querySelectorAll('button')];
  const papers = [...document.querySelectorAll('.paper')];
  const status = document.querySelector('#filter-status');

  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;

    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    let count = 0;
    for (const paper of papers) {
      const matches = button.dataset.filter === 'all' || paper.dataset.authorship === button.dataset.filter;
      paper.hidden = !matches;
      if (matches) count++;
    }
    status.textContent = `${count} publications shown.`;
  });
}

const printButton = document.querySelector('#print-cv');
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
}

const bibliography = document.querySelector('#bibliography-controls');
if (bibliography) {
  const search = document.querySelector('#publication-search');
  const year = document.querySelector('#publication-year');
  const authorship = document.querySelector('#publication-authorship');
  const status = document.querySelector('#bibliography-status');
  const papers = [...document.querySelectorAll('#journal-publications .paper')];

  const normalize = (value) => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
  const searchable = new Map(papers.map((paper) => [
    paper,
    normalize(paper.textContent + ' ' + paper.querySelector('a').href),
  ]));
  const years = [...new Set(papers.map((paper) => paper.dataset.year))].sort((a, b) => b - a);
  for (const value of years) year.add(new Option(value, value));

  function filterBibliography() {
    const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    for (const paper of papers) {
      const matches = (!year.value || paper.dataset.year === year.value)
        && (!authorship.value || paper.dataset.authorship === authorship.value)
        && terms.every((term) => searchable.get(paper).includes(term));
      paper.hidden = !matches;
      if (matches) count++;
    }
    status.textContent = count === 0
      ? 'No journal publications match these filters.'
      : `${count} of ${papers.length} journal publications`;
  }

  bibliography.hidden = false;
  search.addEventListener('input', filterBibliography);
  year.addEventListener('change', filterBibliography);
  authorship.addEventListener('change', filterBibliography);
  filterBibliography();
}

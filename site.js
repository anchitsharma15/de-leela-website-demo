const data = window.deLeelaMenu;
const featured = document.querySelector('#featured');
const list = document.querySelector('#dish-list');
const categoryBar = document.querySelector('#categories');
const search = document.querySelector('#dish-search');
const status = document.querySelector('#menu-status');
const more = document.querySelector('#show-more');
let active = 'All';
let limit = 12;

function textElement(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

for (const [name, photo, alt, position] of data.featured) {
  const figure = document.createElement('figure');
  figure.className = 'feature';
  const image = new Image();
  image.src = photo;
  image.alt = alt;
  image.loading = 'lazy';
  if (position) image.style.objectPosition = position;
  const caption = document.createElement('figcaption');
  caption.className = 'glass feature-label';
  caption.append(textElement('h3', name));
  figure.append(image, caption);
  featured.append(figure);
}

const buttons = ['All', ...Object.keys(data.categories)].map(category => {
  const button = textElement('button', category);
  button.type = 'button';
  button.addEventListener('click', () => {
    active = category;
    limit = 12;
    render();
  });
  categoryBar.append(button);
  return button;
});

function render() {
  const query = search.value.toLocaleLowerCase().trim();
  const grouped = Object.entries(data.categories).filter(([category]) => active === 'All' || category === active);
  const dishes = grouped.flatMap(([category, rows]) => rows.map(([name, price]) => ({ name, price, category })));
  const matching = dishes.filter(({name, category}) => (name + ' ' + category).toLocaleLowerCase().includes(query));
  const rows = matching.slice(0, limit).map(({name, price, category}) => {
    const item = document.createElement('div');
    item.className = 'dish';
    const description = document.createElement('div');
    description.append(textElement('strong', name), textElement('small', category));
    item.append(description, textElement('span', price === 'As per MRP' ? price : price.split(' / ').map(part => '₹' + part).join(' / '), 'dish-price'));
    return item;
  });
  list.replaceChildren(...rows);
  if (!matching.length) list.append(textElement('p', 'No dishes match this search.'));
  status.textContent = 'Showing ' + rows.length + ' of ' + matching.length + ' dishes.';
  more.hidden = matching.length <= limit;
  for (const button of buttons) button.setAttribute('aria-pressed', String(button.textContent === active));
}

search.addEventListener('input', () => {
  limit = 12;
  render();
});
more.addEventListener('click', () => {
  const previousLimit = limit;
  limit += 12;
  render();
  const firstNewDish = list.children[previousLimit];
  if (firstNewDish) {
    firstNewDish.tabIndex = -1;
    firstNewDish.focus({preventScroll:true});
    firstNewDish.scrollIntoView({block:'nearest'});
  }
});

for (const [title, source] of data.pages) {
  const link = document.createElement('a');
  link.href = source;
  link.target = '_blank';
  link.rel = 'noopener';
  const image = new Image();
  image.src = source;
  image.alt = '';
  image.loading = 'lazy';
  link.append(image, document.createTextNode(title));
  document.querySelector('#menu-pages').append(link);
}

const navLinks = document.querySelectorAll('nav a');
const updateNavigation = () => {
  for (const link of navLinks) {
    if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
};
window.addEventListener('hashchange', updateNavigation);
updateNavigation();
render();

const navGlass = document.querySelector('.nav');
if (window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  navGlass.addEventListener('pointermove', event => {
    const bounds = navGlass.getBoundingClientRect();
    navGlass.style.setProperty('--shine', (event.clientX - bounds.left) + 'px');
  });
  navGlass.addEventListener('pointerleave', () => navGlass.style.removeProperty('--shine'));
}

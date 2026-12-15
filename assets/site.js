'use strict';
const photo = document.querySelector('#photo');
const cards = [...document.querySelectorAll('.shot')];
let selected;

function openPhoto(card) {
  selected = card;
  const image = photo.querySelector('img');
  image.src = card.dataset.full;
  image.alt = card.querySelector('img').alt;
  photo.querySelector('strong').textContent = card.querySelector('strong').textContent;
  if (!photo.open) photo.showModal();
}

function step(amount) {
  const visible = cards.filter(card => !card.hidden);
  openPhoto(visible[(visible.indexOf(selected) + amount + visible.length) % visible.length]);
}

for (const card of cards) card.addEventListener('click', () => openPhoto(card));
for (const control of photo.querySelectorAll('[data-step]')) {
  control.addEventListener('click', () => step(Number(control.dataset.step)));
}
photo.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') step(-1);
  if (event.key === 'ArrowRight') step(1);
});
const filters = [...document.querySelectorAll('.filter')];
for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const item of filters) item.setAttribute('aria-pressed', String(item === filter));
    for (const card of cards) card.hidden = filter.textContent !== 'All' && card.dataset.category !== filter.textContent;
  });
}
document.querySelector('.credit-open').addEventListener('click', () => document.querySelector('#credits').showModal());
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
}
const form = document.querySelector('form');
const output = form.querySelector('output');
for (const option of document.querySelectorAll('.choose')) {
  option.addEventListener('click', () => {
    form.elements.shoot.value = option.dataset.type;
    output.hidden = true;
  });
}
form.addEventListener('input', () => { output.hidden = true; });
form.addEventListener('submit', event => {
  event.preventDefault();
  const {shoot, date, venue} = form.elements;
  const when = date.value ? ' on ' + new Intl.DateTimeFormat('en-IN',{dateStyle:'long',timeZone:'UTC'}).format(date.valueAsDate) : '';
  const where = venue.value.trim() ? ' in ' + venue.value.trim() : '';
  output.textContent = 'Hi, I’m planning a ' + shoot.value.toLowerCase() + ' shoot' + when + where + '. Could you share your availability and packages?';
  output.hidden = false;
});

const search = document.querySelector('#search');
const cards = [...document.querySelectorAll('.card')];
const count = document.querySelector('#result-count');
const empty = document.querySelector('#no-results');
function filterCards() {
  const q = search.value.trim().toLocaleLowerCase('ja');
  let shown = 0;
  cards.forEach(card => {
    const haystack = (card.innerText + ' ' + card.dataset.search).toLocaleLowerCase('ja');
    const match = !q || haystack.includes(q);
    card.hidden = !match;
    if (match) shown++;
  });
  count.textContent = `${shown} 件`;
  empty.hidden = shown !== 0;
}
search.addEventListener('input', filterCards);
document.addEventListener('keydown', e => {
  if (e.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
    e.preventDefault(); search.focus();
  }
});

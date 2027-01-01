'use strict';
(() => {
 const select = (q) => document.querySelector(q);
 const many = (q) => Array.from(document.querySelectorAll(q));
 const chooser = select('#languages');
 document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && chooser.open) {
   chooser.open = false;
   chooser.querySelector('summary').focus();
  }
 });
 document.addEventListener('click', e => {
  if (!chooser.contains(e.target)) chooser.open = false;
 });
 if (location.protocol === 'file:') {
  for (const a of many('a[data-file]')) a.href = a.dataset.file;
 }
 const options = many('.swatches button');
 const panels = many('.film');
 function showFilm(index, focus) {
  options.forEach((entry, i) => {
   entry.setAttribute('aria-pressed', i === index ? 'true' : 'false');
   panels[i].hidden = i !== index;
  });
  if (focus) options[index].focus({preventScroll:true});
 }
 options.forEach((b,i) => {
  b.addEventListener('click', () => showFilm(i, false));
  b.addEventListener('keydown', e => {
   const dest = {ArrowLeft:(i+options.length-1)%options.length, ArrowRight:(i+1)%options.length, Home:0, End:options.length-1}[e.key];
   if (Number.isInteger(dest)) {
    e.preventDefault();
    showFilm(dest, true);
   }
  });
 });
 showFilm(0,false);
 document.documentElement.classList.add('js');
})();

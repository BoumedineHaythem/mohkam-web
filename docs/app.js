// The verse: choosing a word shows its reading. Arrow keys move along the verse.
const words = [...document.querySelectorAll('.word')];
const readings = [...document.querySelectorAll('.reading')];

function choose(i) {
  words.forEach((w, k) => w.setAttribute('aria-pressed', String(k === i)));
  readings.forEach((r, k) => { r.hidden = k !== i; });
}
words.forEach((w, i) => {
  w.addEventListener('click', () => choose(i));
  w.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
    const next = step && words[i + step];
    if (!next) return;
    e.preventDefault();
    next.focus();
    choose(i + step);
  });
});

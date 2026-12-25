(() => {
  const root = document.querySelector('.panels');
  if (!root) return;
  const panels = [...root.querySelectorAll('.panel')];
  const prev = root.querySelector('.prev'), next = root.querySelector('.next');
  const count = root.querySelector('.count'), bar = root.querySelector('.bar i');
  const dots = root.querySelector('.dots');
  const pad = n => String(n).padStart(2, '0');
  let now = 0;
  function show(i) {
    now = Math.max(0, Math.min(i, panels.length - 1));
    panels.forEach((p, n) => p.classList.toggle('on', n === now));
    [...dots.children].forEach((d, n) => n === now ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current'));
    const focused = document.activeElement;
    prev.disabled = now === 0;
    next.disabled = now === panels.length - 1;
    if (focused === prev && prev.disabled) next.focus();
    if (focused === next && next.disabled) prev.focus();
    count.textContent = pad(now + 1) + ' / ' + pad(panels.length);
    bar.style.width = (now + 1) / panels.length * 100 + '%';
  }
  panels.forEach((_, n) => {
    const d = document.createElement('button');
    d.type = 'button';
    d.setAttribute('aria-label', (n + 1) + 'ページ目');
    d.onclick = () => show(n);
    dots.append(d);
  });
  prev.onclick = () => show(now - 1);
  next.onclick = () => show(now + 1);
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'ArrowLeft') show(now - 1);
    if (e.key === 'ArrowRight') show(now + 1);
  });
  document.documentElement.classList.add('js');
  show(0);
})();

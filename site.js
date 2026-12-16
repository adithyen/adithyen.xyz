const bench = document.querySelector('[data-bench]');
if (bench) {
  const slides = Array.from(bench.querySelectorAll('[data-slide]'));
  const controls = bench.querySelector('.bench-controls');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  controls.hidden = slides.length < 2;
  controls.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    const step = Number(button.dataset.step);
    slides[index].hidden = true;
    index = (index + step + slides.length) % slides.length;
    const next = slides[index];
    next.hidden = false;
    if (!reducedMotion.matches) {
      next.querySelector('.photo-paper').animate(
        [
          { opacity: 0.5, transform: 'translateX(' + step * 12 + 'px) rotate(-4deg)' },
          { opacity: 1, transform: 'translateX(0) rotate(-6deg)' },
        ],
        { duration: 210, easing: 'cubic-bezier(.15,.8,.25,1)' },
      );
    }
    bench.querySelector('[data-announcement]').textContent = next.querySelector('.bench-caption').innerText;
  });
}

for (const button of document.querySelectorAll('[data-copy]')) {
  const original = button.innerHTML;
  const status = document.getElementById('copy-status');
  let timeout;
  button.hidden = false;
  button.addEventListener('click', async () => {
    clearTimeout(timeout);
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'Copied';
      status.textContent = button.dataset.copy + ' copied to clipboard.';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(button.previousElementSibling.querySelector('span'));
      button.textContent = 'Selected';
      status.textContent = 'Username selected. Use your device’s copy command.';
    }
    timeout = setTimeout(() => {
      button.innerHTML = original;
      status.textContent = '';
    }, 2200);
  });
}

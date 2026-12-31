// Each diagram retains its own selected detail level; the existing gallery uses its updated link and alt text.
document.querySelectorAll('[data-diagram-viewer]').forEach(figure => {
  const link = figure.querySelector(':scope > a');
  const image = link.querySelector('img');
  const options = [...figure.querySelectorAll('.diagram-options button')];
  options.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const { src, width, height, alt } = button.dataset;
    image.width = Number(width);
    image.height = Number(height);
    image.alt = alt;
    image.src = src;
    link.href = src;
    options.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  }));
});

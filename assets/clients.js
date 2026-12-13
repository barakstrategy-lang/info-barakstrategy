/* Client-logo strip: pause/resume control (WCAG 2.2.2). Also pauses on hover and keyboard focus via CSS. */
{
  const he = (document.documentElement.lang || '').startsWith('he');
  const btn = document.getElementById('clients-pause');
  const box = document.querySelector('.clients');
  if (btn && box) {
    const label = p => p ? (he ? 'הפעלה' : 'Play') : (he ? 'השהיה' : 'Pause');
    btn.addEventListener('click', () => {
      const paused = box.classList.toggle('paused');
      btn.setAttribute('aria-pressed', String(paused));
      btn.textContent = label(paused);
    });
  }
}

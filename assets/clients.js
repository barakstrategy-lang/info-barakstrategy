/* Client-logo strip: copies the list so the loop is seamless, and adds a pause/play control (WCAG 2.2.2).
   The strip also pauses on hover and on keyboard focus (CSS). */
{
  const he = (document.documentElement.lang || '').startsWith('he');
  const tracks = document.querySelectorAll('.clients .track');
  if (tracks.length === 2) tracks[1].innerHTML = tracks[0].innerHTML;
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


(() => {
  const click = document.getElementById('snd-click');
  document.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('click', () => { try { click.currentTime = 0; click.play(); } catch(e){} });
  });
})();

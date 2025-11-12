
(() => {
  const log = document.getElementById('log');
  const youEl = document.getElementById('you');
  const botEl = document.getElementById('bot');
  const clk = document.getElementById('clk');
  const hands = ['가위','바위','보'];

  function judge(p, b){
    if(p===b) return '비김';
    if((p==='가위'&&b==='보')||(p==='바위'&&b==='가위')||(p==='보'&&b==='바위')) return '승리!';
    return '패배';
  }

  document.querySelectorAll('[data-p]').forEach(btn => {
    btn.addEventListener('click', () => {
      clk.currentTime=0; clk.play();
      const p = btn.dataset.p;
      const b = hands[(Math.random()*3)|0];
      const r = judge(p,b);
      youEl.textContent = p;
      botEl.textContent = b;
      const li = document.createElement('div');
      li.textContent = `당신 ${p} vs 봇 ${b} → ${r}`;
      log.prepend(li);
    });
  });
})();

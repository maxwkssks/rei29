
(() => {
  const stage = document.getElementById('stage');
  const scoreEl = document.getElementById('score');
  const timeEl = document.getElementById('time');
  const ok = document.getElementById('ok');
  const clk = document.getElementById('clk');
  const startBtn = document.getElementById('start');

  const goods = ['🍎','⭐','💎','🌟','🍀'];
  const bads  = ['💣','🪤','🔥','⚠️'];

  let timer=null, remain=30, score=0, spawnInt=null;

  function spawn(){
    const good = Math.random() < 0.7;
    const el = document.createElement('div');
    el.className = 'item' + (good ? '' : ' bad');
    el.textContent = good ? goods[(Math.random()*goods.length)|0] : bads[(Math.random()*bads.length)|0];
    el.style.left = Math.max(4, Math.random()*(stage.clientWidth-60))+'px';
    stage.appendChild(el);

    const speed = 1 + Math.random()*2;
    let y = -40;
    const fall = () => {
      y += speed;
      el.style.top = y + 'px';
      if(y > stage.clientHeight){
        stage.removeChild(el);
        return;
      }
      el._tick = requestAnimationFrame(fall);
    };
    el._tick = requestAnimationFrame(fall);

    el.addEventListener('click', () => {
      clk.currentTime=0; clk.play();
      cancelAnimationFrame(el._tick);
      stage.removeChild(el);
      score += good ? 10 : -7;
      scoreEl.textContent = score;
      if(good){ ok.currentTime=0; ok.play(); }
    });
  }

  function start(){
    if(timer) return;
    score=0; remain=30; scoreEl.textContent=score; timeEl.textContent=remain;
    stage.innerHTML='';
    spawnInt = setInterval(spawn, 500);
    timer = setInterval(() => {
      remain--; timeEl.textContent=remain;
      if(remain<=0){
        clearInterval(timer); clearInterval(spawnInt);
        timer=null; spawnInt=null;
        alert('종료! 점수: '+score);
        localStorage.setItem('minifun_click_best', Math.max(score, +localStorage.getItem('minifun_click_best')||0));
      }
    }, 1000);
  }

  startBtn.addEventListener('click', start);
})();

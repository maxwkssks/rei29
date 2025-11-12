
(() => {
  const canvas = document.getElementById('board');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const restart = document.getElementById('restart');

  const COLS = 10, ROWS = 20, SIZE = 24;
  const colors = ['#000', '#4ea8ff','#67d3ff','#4ade80','#facc15','#fb7185','#a78bfa','#f472b6'];
  const shapes = [
    [],
    [[1,1,1,1]],
    [[2,0,0],[2,2,2]],
    [[0,0,3],[3,3,3]],
    [[4,4],[4,4]],
    [[0,5,5],[5,5,0]],
    [[0,6,0],[6,6,6]],
    [[7,7,0],[0,7,7]]
  ];

  let grid, piece, dropCounter=0, dropInterval=700, lastTime=0, score=0, over=false;

  function resetGrid(){ grid = Array.from({length:ROWS},()=>Array(COLS).fill(0)); }
  function newPiece(){
    const t = 1 + (Math.random()*7|0);
    const m0 = shapes[t].map(r=>r.slice());
    // normalize to square matrix for rotation
    const N = Math.max(m0.length, m0[0].length);
    const m = Array.from({length:N},()=>Array(N).fill(0));
    for(let y=0;y<m0.length;y++)for(let x=0;x<m0[0].length;x++) m[y][x]=m0[y][x];
    piece = { x:3, y:0, m };
  }
  function collide(g, p){
    for(let y=0;y<p.m.length;y++)for(let x=0;x<p.m[y].length;x++){
      if(p.m[y][x]!==0 && (g[y+p.y] && g[y+p.y][x+p.x])!==0) return true;
    } return false;
  }
  function merge(g, p){
    p.m.forEach((row, y)=>row.forEach((v, x)=>{ if(v) g[y+p.y][x+p.x]=v; }));
  }
  function rotate(m){
    const N = m.length, res = Array.from({length:N},()=>Array(N).fill(0));
    for(let y=0;y<N;y++)for(let x=0;x<N;x++) res[x][N-1-y]=m[y][x];
    return res;
  }
  function sweep(){
    let lines=0;
    outer: for(let y=ROWS-1;y>=0;y--){
      for(let x=0;x<COLS;x++){ if(grid[y][x]===0) continue outer; }
      grid.splice(y,1);
      grid.unshift(Array(COLS).fill(0));
      y++; lines++;
    }
    if(lines>0){
      score += [0,40,100,300,1200][lines];
      scoreEl.textContent = score;
    }
  }
  function drawCell(x,y,v){
    ctx.fillStyle = v? colors[v]: '#0d1420';
    ctx.fillRect(x*SIZE,y*SIZE,SIZE-1,SIZE-1);
  }
  function draw(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++) drawCell(x,y,grid[y][x]);
    piece.m.forEach((row, y)=>row.forEach((v, x)=>{ if(v) drawCell(x+piece.x,y+piece.y,v); }));
  }
  function drop(){
    piece.y++;
    if(collide(grid,piece)){ piece.y--; merge(grid,piece); sweep(); newPiece();
      if(collide(grid,piece)){ over=true; alert('게임 오버! 점수: '+score); localStorage.setItem('minifun_tetris_best', Math.max(score, +localStorage.getItem('minifun_tetris_best')||0)); reset(); } }
  }
  function update(t=0){
    const dt = t - lastTime; lastTime = t;
    dropCounter += dt;
    if(dropCounter > dropInterval){ drop(); dropCounter = 0; }
    draw();
    requestAnimationFrame(update);
  }
  function move(dir){
    piece.x += dir;
    if(collide(grid,piece)) piece.x -= dir;
  }
  function hardRotate(){
    const m = rotate(piece.m);
    const old = piece.m;
    piece.m = m;
    if(collide(grid,piece)) piece.m = old;
  }
  function reset(){
    score=0; scoreEl.textContent=score;
    resetGrid(); newPiece(); over=false;
  }

  document.addEventListener('keydown', e=>{
    if(over) return;
    if(e.key==='ArrowLeft')  move(-1);
    if(e.key==='ArrowRight') move(+1);
    if(e.key==='ArrowDown')  drop();
    if(e.key==='ArrowUp')    hardRotate();
  });
  restart.addEventListener('click', reset);

  reset();
  update();
})();

// match.js — 짝 맞추기 미니게임
document.addEventListener('DOMContentLoaded', () => {
  const board = document.getElementById("board");
  const triesEl = document.getElementById("tries");
  const restartBtn = document.getElementById("restart");

  const clickSound = document.getElementById("clk");
  const clearSound = document.getElementById("ok");

  let firstCard = null;
  let secondCard = null;
  let lockBoard = false;
  let tries = 0;
  let score = 0;

  // 색상 8쌍 (16장)
  const colors = [
    "#ff3b30","#ff3b30",
    "#34c759","#34c759",
    "#007aff","#007aff",
    "#ff9500","#ff9500",
    "#af52de","#af52de",
    "#ffcc00","#ffcc00",
    "#00c7be","#00c7be",
    "#8e8e93","#8e8e93"
  ];

  function shuffle(arr){
    for(let i=arr.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [arr[i],arr[j]]=[arr[j],arr[i]];
    }
    return arr;
  }

  function createBoard(){
    board.innerHTML = "";
    shuffle([...colors]).forEach(color=>{
      const card = document.createElement("div");
      card.className = "card";
      card.dataset.color = color;
      card.innerHTML = `
        <div class="face front"></div>
        <div class="face back" style="background:${color}"></div>
      `;
      card.addEventListener("click", onFlip);
      board.appendChild(card);
    });
    tries=0; score=0;
    triesEl.textContent = tries;
  }

  function onFlip(){
    if(lockBoard || this === firstCard) return;
    try { clickSound && clickSound.play(); } catch(e){}
    this.classList.add("flip");

    if(!firstCard){ firstCard=this; return; }

    secondCard=this; lockBoard=true;
    tries++; triesEl.textContent = tries;
    checkMatch();
  }

  function checkMatch(){
    const isMatch = firstCard.dataset.color === secondCard.dataset.color;
    if(isMatch){
      try { clearSound && clearSound.play(); } catch(e){}
      firstCard.removeEventListener("click", onFlip);
      secondCard.removeEventListener("click", onFlip);
      score++;
      if(score === colors.length/2){
        setTimeout(()=>alert(`🎉 완료! 총 시도: ${tries}`),300);
      }
      resetTurn();
    }else{
      setTimeout(()=>{
        firstCard.classList.remove("flip");
        secondCard.classList.remove("flip");
        resetTurn();
      }, 700);
    }
  }

  function resetTurn(){
    [firstCard,secondCard]=[null,null];
    lockBoard=false;
  }

  restartBtn.addEventListener("click", ()=>{
    try { clickSound && clickSound.play(); } catch(e){}
    createBoard();
  });

  createBoard();
});

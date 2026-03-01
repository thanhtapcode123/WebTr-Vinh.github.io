document.addEventListener("DOMContentLoaded", ()=>{
  const track = document.querySelector(".strip-track");
  const next = document.querySelector(".next");
  const prev = document.querySelector(".prev");

  if(!track) return;

  let x = 0;

  next.onclick = ()=>{
    x += 240;
    track.scrollTo({ left:x, behavior:"smooth" });
  };

  prev.onclick = ()=>{
    x -= 240;
    if(x < 0) x = 0;
    track.scrollTo({ left:x, behavior:"smooth" });
  };
});
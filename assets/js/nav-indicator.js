const menu = document.getElementById("menu");
const items = menu.querySelectorAll("li");
const indicator = document.createElement("div");

indicator.className = "indicator";
menu.appendChild(indicator);

function moveIndicator(el){
  const rect = el.getBoundingClientRect();
  const menuRect = menu.getBoundingClientRect();
  indicator.style.left = rect.left - menuRect.left + "px";
  indicator.style.width = rect.width + "px";
}

// set theo trang hiện tại
items.forEach(li=>{
  const a = li.querySelector("a");
  if(a.href === window.location.href){
    moveIndicator(li);
  }
});

// hover
items.forEach(li=>{
  li.addEventListener("mouseenter", ()=>moveIndicator(li));
});
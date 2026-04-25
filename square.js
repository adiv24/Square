let squareArea = document.querySelector("#squarearea");
let squareCount = parseInt(Math.random()*21) + 30;
window.onload = function(){
  for(let i = 0; i < squareCount; i++){
    addSquare();
  }
}
function getRandomColor(){
  let letters = "0123456789ABCDEF";
  let color = "#";
  for(let i = 0; i < 6; i++){
    color += letters.charAt(parseInt(Math.random()*letters.length));
  }
  return color;
}
function addSquare(){
  let square = document.createElement("div");
  square.className = "square";
  let size = parseInt(Math.random()*11) + 45 + "px";
  square.style.width = size;
  square.style.height = size;
  square.style.left = parseInt(Math.random()*650) + "px";
  square.style.top = parseInt(Math.random()*250) + "px";
  square.style.backgroundColor = getRandomColor();
  squareArea.append(square);
  square.onclick = function(){
    if(square.style.zIndex == 1){
      square.remove();
    } else {
      document.querySelectorAll(".square").forEach(s => s.style.zIndex = 0);
      square.style.zIndex = 1;
    }
  }
}
function changeColors(){
  let squares = document.querySelectorAll(".square");
  squares.forEach(square => square.style.backgroundColor = getRandomColor());
}
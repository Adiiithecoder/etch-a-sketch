const container = document.querySelector('#container');

function createGrid(size) {
  const squareSize = 960 / size;

  for(let i = 0; i < size * size; i++) {
      const square = document.createElement('div');
      square.classList.add("grid-square");
      square.style.width = squareSize + "px";
      square.style.height = squareSize + "px";
      
      square.addEventListener("mouseover", function() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
      });
      
      container.appendChild(square);
  }
}
createGrid(16);
const button = document.querySelector('#btn');

button.addEventListener("click", function() {
  const newSize = prompt("Enter number of squares per side (max 100):");
  
  container.innerHTML = "";
  
  createGrid(newSize);
});
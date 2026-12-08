const body = document.getElementById("main");
const btnBody = document.getElementById("btnBody");

let colorsArray = ["red", "blue", "green", "yellow", "cyan", "pink"];

const changeBody = (colors) => {
  const index = Math.floor(Math.random() * colors.length);
  body.style.backgroundColor = colors[index];
};

btnBody.addEventListener("click", () => changeBody(colorsArray));

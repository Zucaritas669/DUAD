const text = document.getElementById("text");
const changeBtn = document.getElementById("change_btn");

const colors = ["red", "blue", "green", "orange", "purple"];
let lastIndex = -1;

changeBtn.addEventListener("click", () => {
  let index = Math.floor(Math.random() * colors.length);

  if (index === lastIndex) {
    index = (index + 1) % colors.length;
  }
  lastIndex = index;
  text.style.color = colors[index];
});

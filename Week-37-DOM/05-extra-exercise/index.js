const number = document.getElementById("number");
const addBtn = document.getElementById("add");
const removeBtn = document.getElementById("remove");
const message = document.getElementById("message");

let count = 0;

const incrementNum = () => {
  count += 1;
  number.textContent = count;
  message.textContent = "";
};

const decrementNum = () => {
  if (count > 0) {
    count -= 1;
    number.textContent = count;
  } else {
    message.textContent = "Invalid action";
  }
};

addBtn.addEventListener("click", incrementNum);
removeBtn.addEventListener("click", decrementNum);

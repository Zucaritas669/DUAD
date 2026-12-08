const number = 18;

const evenNumber = () => {
  console.log("The number is even!");
};
const oddNumber = (item) => {
  console.log("The number is odd!");
};
const checkNumber = (number, evenCallback, oddCallback) => {
  if (number % 2 === 0) {
    evenCallback();
  } else {
    oddCallback();
  }
};

checkNumber(number, evenNumber, oddNumber);

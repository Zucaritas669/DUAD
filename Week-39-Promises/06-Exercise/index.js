const createPromise = (word, time) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(word), time);
  });
};

const sentence = [];
const addWord = (word) => sentence.push(word);
const promises = [
  createPromise("very", 300).then(addWord),
  createPromise("dogs", 100).then(addWord),
  createPromise("cute", 400).then(addWord),
  createPromise("are", 200).then(addWord),
];

Promise.all(promises).then(() => {
  const text = sentence.join(" ");
  console.log(text);
});

/*
 node Week-39-Promises\06-Exercise\index.js
 */

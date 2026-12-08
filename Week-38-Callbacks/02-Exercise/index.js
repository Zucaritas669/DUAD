const fs = require("fs");
const path = require("path");

fs.readFile(path.join(__dirname, "file_one"), "utf-8", (err, data1) => {
  fs.readFile(path.join(__dirname, "file_two"), "utf-8", (err, data2) => {
    const words1 = data1.trim().split(/\r?\n/);
    const words2 = data2.trim().split(/\r?\n/);
    const matchWords = words1.filter((word) => words2.includes(word));

    console.log(matchWords);
  });
});

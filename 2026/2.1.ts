const fs = require("node:fs");

let input = fs.readFileSync("./input.txt", { encoding: "utf-8" });

const program = input;
const pattern = "roygbv";
let position = 0;
let acumDistance = 0;

for (const letter of program) {
  const idxOfNext = pattern.indexOf(letter);

  if (idxOfNext > position) {
    acumDistance += idxOfNext - position;
  } else {
    acumDistance += pattern.length - position + idxOfNext;
  }

  position = idxOfNext;
}

const fs = require("node:fs");

let input = fs.readFileSync("./input.txt", { encoding: "utf-8" });

const PATTERN = "roygbv";

const program = input;

let position = 0;
let acumDistance = 0;

for (const letter of program) {
  const idxOfNext = PATTERN.indexOf(letter);

  if (idxOfNext > position) {
    acumDistance += idxOfNext - position;
  } else {
    acumDistance += PATTERN.length - position + idxOfNext;
  }

  position = idxOfNext;
}

console.log(acumDistance);

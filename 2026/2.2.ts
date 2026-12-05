const fs = require("node:fs");

let input = fs.readFileSync("./input.txt", { encoding: "utf-8" });

const PATTERN = "roygbv";

let position = 0;
let acumDistance = 0;

const idxByLetter = {
  r: 0,
  v: 1,
  b: 3,
  g: 4,
  y: 5,
  o: 6,
} as const;
type Letter = keyof typeof idxByLetter;

let program: string = (input as string).trim();

function sortLetters() {
  const strArray = Array.from(program) as unknown as Letter[];

  for (let i = 0; i < strArray.length; i++) {
    let currValue = idxByLetter[strArray[i]];

    for (let j = 0; j < strArray.length; j++) {
      let nextValue = idxByLetter[strArray[j]];

      if (currValue <= nextValue) {
        const tmp = strArray[i];
        strArray[i] = strArray[j];
        strArray[j] = tmp;
        currValue = nextValue;
      }
    }
  }

  return strArray;
}

program = sortLetters().join("");
console.log(program);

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

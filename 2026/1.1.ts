const fs = require("node:fs");

let input = fs.readFileSync("./input.txt", { encoding: "utf-8" });

const ids: string[] = input.split("\n");

const idMap = new Map();
for (const id of ids) {
  if (!idMap.get(id)) {
    idMap.set(id, 1);
  } else {
    idMap.set(id, idMap.get(id) + 1);
  }
}

type Pair = {
  key: string;
  value: number;
};

const mostRepeatedPairs: [Pair, Pair, Pair] = [
  { key: "-1", value: -Infinity },
  { key: "-1", value: -Infinity },
  { key: "-1", value: -Infinity },
];

function shiftPairs(newHigherPair: { key: string; value: number }) {
  const tmp1 = mostRepeatedPairs[0];
  const tmp2 = mostRepeatedPairs[1];

  mostRepeatedPairs[0] = newHigherPair;
  mostRepeatedPairs[1] = tmp1;
  mostRepeatedPairs[2] = tmp2;
}

for (const [key, value] of idMap) {
  if (mostRepeatedPairs[0].value <= value) {
    shiftPairs({ key, value });
  }
}

function multiplyIDs(pairs: Pair[]) {
  let multiplication = 1;

  for (const pair of pairs) {
    multiplication *= Number(pair.key);
  }

  return multiplication;
}

console.log(mostRepeatedPairs);
console.log(multiplyIDs(mostRepeatedPairs));

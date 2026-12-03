const fs = require("node:fs");

let input = fs.readFileSync("./input.txt", { encoding: "utf-8" });

const ids: string[] = input.split("\n");

const idMap = new Map();
for (const id of ids) {
  if (!id) continue;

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

const leastRepeatedPairs: [Pair, Pair, Pair] = [
  { key: "", value: Infinity },
  { key: "", value: Infinity },
  { key: "", value: Infinity },
];

function getIdxOfOneLower(value: number): number | undefined {
  for (let i = 0; i < leastRepeatedPairs.length; i++) {
    if (leastRepeatedPairs[i].value > value) return i;
  }
}

for (const [key, value] of idMap) {
  const idx = getIdxOfOneLower(value);

  if (idx === undefined) continue;

  leastRepeatedPairs[idx] = { key, value };
}

function multiplyIDs(pairs: Pair[]) {
  let multiplication = 1;

  for (const pair of pairs) {
    multiplication *= Number(pair.key);
  }

  return multiplication;
}

console.log(multiplyIDs(leastRepeatedPairs));

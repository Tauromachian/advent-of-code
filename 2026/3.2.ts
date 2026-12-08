const fs = require("node:fs");

let input = fs.readFileSync("./input.txt", { encoding: "utf-8" });

const FOREST: string[] = input.split("\n");
type Coordinate = {
  y: number;
  x: number;
};

function getSecondCoordinate(
  start: Coordinate,
  forest: string[],
): Coordinate[] {
  const coordinates: Coordinate[] = [];

  for (let y = start.y + 1; y < forest.length; y++) {
    for (let x = 0; x <= start.x; x++) {
      if (forest[y][x] === ".") continue;

      coordinates.push({ y, x });
    }
  }

  return coordinates;
}

function countSquares(start: Coordinate, forest: string[]): number {
  const coordinatesDown = getSecondCoordinate(start, forest);

  let count = 0;

  for (const c2 of coordinatesDown) {
    const offsetX = Math.abs(c2.y - start.y);
    const offsetY = Math.abs(c2.x - start.x);

    const c3 = { y: start.y + offsetY, x: start.x + offsetX };
    const c4 = { y: c2.y + offsetY, x: c2.x + offsetX };

    const value1 = forest?.[c3.y]?.[c3.x];
    const value2 = forest?.[c4.y]?.[c4.x];

    if (value1 == undefined || value2 == undefined) continue;
    if (value1 === "#" && value2 === "#") count++;
  }

  return count;
}

let count = 0;
for (let y = 0; y < FOREST.length; y++) {
  for (let x = 0; x < FOREST[y].length; x++) {
    if (FOREST[y][x] === ".") continue;

    count += countSquares({ y, x }, FOREST);
  }
}

console.log(count);

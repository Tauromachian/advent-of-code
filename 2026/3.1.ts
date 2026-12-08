const fs = require("node:fs");

let input = fs.readFileSync("./input.txt", { encoding: "utf-8" });

const FOREST: string[] = input.split("\n");
type Coordinate = {
  y: number;
  x: number;
};

function getCoordinatesDown(
  start: Coordinate,
  forest: string[],
): Coordinate[] {
  const coordinatesDown = [];

  for (let y = start.y + 1; y < forest.length; y++) {
    const element = forest[y][start.x];

    if (!element || element === ".") continue;

    coordinatesDown.push({ y, x: start.x });
  }

  return coordinatesDown;
}

function countSquares(start: Coordinate, forest: string[]): number {
  const coordinatesDown = getCoordinatesDown(start, forest);

  let count = 0;

  for (const coordinate of coordinatesDown) {
    const offsetY = coordinate.y - start.y;
    const x = start.x + offsetY;

    if (!forest[coordinate.y][x] || forest[coordinate.y][x] === ".") continue;
    if (!forest[start.y][x] || forest[start.y][x] === ".") continue;
    count++;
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

const fs = require("node:fs");

let input = fs.readFileSync("./input.txt", { encoding: "utf-8" });

const FOREST: string[] = input.split("\n");

type Coordinate = {
  x: number;
  y: number;
};

type Square = {
  coordinate1?: Coordinate;
  coordinate2?: Coordinate;
  coordinate3?: Coordinate;
  coordinate4?: Coordinate;
};

function getSquaresWithLeftDownVertex(start: Coordinate, forest: string[]) {
  const squares: Square[] = [];

  for (let y = start.y + 1; y < forest.length; y++) {
    if (forest[y][start.x] === ".") continue;

    squares.push({
      coordinate1: start,
      coordinate2: { x: start.x, y },
    });
  }

  return squares;
}

function getSquaresRightDownVertex(
  forest: string[],
  squares: Square[],
) {
  const squaresWithRightDownVertex = [];

  for (const square of squares) {
    if (!square.coordinate2?.x || !square.coordinate2?.y) continue;

    for (let x = square.coordinate2.x + 1; x < forest[0].length; x++) {
      if (forest[square.coordinate2.y][x] === "#") {
        squaresWithRightDownVertex.push({
          ...square,
          coordinate3: { x: x, y: square.coordinate2?.y },
        });
      }
    }
  }

  return squaresWithRightDownVertex;
}

function buildSquares(start: Coordinate, forest: string[]) {
  var incompleteSquares = getSquaresWithLeftDownVertex(start, forest);

  incompleteSquares = getSquaresRightDownVertex(
    forest,
    incompleteSquares,
  );

  const finishedSquares: Square[] = [];

  for (const square of incompleteSquares) {
    if (!square.coordinate3?.x) continue;

    if (forest[start.y][square.coordinate3.x] === ".") continue;

    finishedSquares.push({
      ...square,
      coordinate4: { x: square.coordinate3.x, y: start.y },
    });
  }

  return finishedSquares;
}

const squares: Square[] = [];
for (let y = 0; y < FOREST.length; y++) {
  for (let x = 0; x < FOREST[y].length; x++) {
    if (FOREST[y][x] === ".") continue;

    squares.push(...buildSquares({ x, y }, FOREST));
  }
}

let squareCount = 0;
for (const square of squares) {
  const firstDistance = square.coordinate2.y - square.coordinate1.y;
  const secondDistance = square.coordinate3.x - square.coordinate2.x;
  const thirdDistance = square.coordinate3.y - square.coordinate4.y;
  const forthDistance = square.coordinate4.x - square.coordinate1.x;

  if (
    firstDistance === secondDistance && secondDistance === thirdDistance &&
    thirdDistance === forthDistance
  ) {
    squareCount++;
  }
}

console.log(squareCount);

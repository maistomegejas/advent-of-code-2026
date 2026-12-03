import { readInput } from "../shared/input.ts";
import { Vec2 } from "../shared/vector.ts";

const grid =
    readInput(import.meta.dirname)
        .trim()
        .split("\r\n")
        .map(x => x.split(""));


const treeCoords = getTreeCoords(grid);
const squareCount = calculateSquares(treeCoords);

console.log(squareCount);


function calculateSquares(treeCoords: [number, number][]): number {
    const squares = new Set<string>();

    for (let i = 0; i < treeCoords.length; i++) {
        for (let j = 0; j < treeCoords.length; j++) {
            if (i == j) continue;

            const mainCorner = treeCoords[i];
            const tryCorner = treeCoords[j];

            const vec = new Vec2(
                (tryCorner[0] - mainCorner[0]),
                (tryCorner[1] - mainCorner[1])
            );

            const anotherVector = vec.rotate90();
            const anotherVector2 = anotherVector.add(vec);

            const c1 = grid[mainCorner[0] + anotherVector.x]?.[mainCorner[1] + anotherVector.y] ?? ".";
            const c2 = grid[mainCorner[0] + anotherVector2.x]?.[mainCorner[1] + anotherVector2.y] ?? ".";

            if (c1 === "#" && c2 === "#") {
                const squareCoords = [
                    mainCorner,
                    tryCorner,
                    [
                        mainCorner[0] + anotherVector.x,
                        mainCorner[1] + anotherVector.y
                    ],
                    [
                        mainCorner[0] + anotherVector2.x,
                        mainCorner[1] + anotherVector2.y
                    ]
                ];

                squares.add(squareCoords.sort().toString());
            }
        }
    }

    return squares.size;
}

function getTreeCoords(grid: string[][]): [number, number][] {
    let treeCoords: [number, number][] = [];

    for (const [i, row] of grid.entries()) {
        for (const [j, c] of row.entries()) {
            if (c === '#')
                treeCoords.push([i, j]);
        }
    }

    return treeCoords;
}



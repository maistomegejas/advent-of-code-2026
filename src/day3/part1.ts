import { readInput } from "../shared/input.ts";

const grid =
    readInput(import.meta.dirname)
        .trim()
        .split("\r\n")
        .map(x => x.split(""));


const squareCount = calculateSquares(grid);

console.log(squareCount);


function calculateSquares(grid: string[][]): number {
    let squareCount = 0;

    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[i].length - 1; j++) {
            // upper left corner
            if (grid[i][j] === '#') {
                // look for upper right corners
                for (let k = j + 1; k < grid[i].length; k++) {
                    if (grid[i][k] === '#') {
                        const topLeftCornerCoords = [i, j];
                        const topRightCornerCoords = [i, k];
                        const edgeLength = k - j;

                        // check if square
                        if (
                            (i + edgeLength) <= grid.length - 1
                            &&
                            grid[i + edgeLength][j] === '#'
                            &&
                            grid[i + edgeLength][j + edgeLength] === '#'
                        ) {
                            squareCount++;
                        }

                    }
                }
            }

        }
    }

    return squareCount;
}
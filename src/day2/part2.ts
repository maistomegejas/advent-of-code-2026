import { readInput } from "../shared/input.ts";

const instructions =
    readInput(import.meta.dirname)
        .trim()
        .split("");

const letterToDistanceMap = new Map<string, number>([
    ["r", 6], ["v", 5], ["b", 4], ["g", 3], ["y", 2], ["o", 1],
]);

const rearrangedInstructions = instructions.sort((a, b) => {
    return letterToDistanceMap.get(b)! - letterToDistanceMap.get(a)!;
});

const pattern = ['r', 'o', 'y', 'g', 'b', 'v'];

function findDistanceToNextWaypoint(travelDistance: number, instruction: string): number {
    const pos = travelDistance % 6;
    const instructionPos = pattern.indexOf(instruction);

    let distanceToTravel: number = 0;

    if (instructionPos > pos) {
        distanceToTravel = instructionPos - pos;
    } else if (instructionPos < pos) {
        distanceToTravel = 6 - pos + instructionPos;
    } else {
        distanceToTravel = 6;
    }

    return distanceToTravel;
}

let travelDistance: number = 0;

for (const instruction of rearrangedInstructions) {
    travelDistance += findDistanceToNextWaypoint(travelDistance, instruction);
}

console.log(travelDistance);


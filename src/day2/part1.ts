import { readInput } from "../shared/input.ts";

const instructions =
    readInput(import.meta.dirname)
        .trim()
        .split("");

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

for (const instruction of instructions) {
    travelDistance += findDistanceToNextWaypoint(travelDistance, instruction);
}

console.log(travelDistance);


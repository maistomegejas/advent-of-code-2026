import { readInput } from "../shared/input.ts";

const barcodes =
    readInput(import.meta.dirname)
        .trim()
        .split("\r\n");

const colors = "roygbv";

let instructions = 0;

for (const barcode of barcodes) {
    instructions += findFewestInstructions(barcode);
}

console.log(instructions);

// dumb brute force idgaf

function findFewestInstructions(barcode: string): number {
    let instructions = 1;
    let foundOptimal = false;

    while (!foundOptimal && instructions <= barcode.length) {
        const sequence = barcode.slice(0, instructions);

        let allPossibleSequences: string[] = getAllPossibleSequences(sequence);

        for (const sequence of allPossibleSequences) {
            foundOptimal = true;

            for (let i = 0; i < barcode.length; i++) {
                if (barcode[i] === '?') continue;
                if (barcode[i] != sequence[i % sequence.length]) {
                    foundOptimal = false;
                    break;
                }
            }

            if (foundOptimal) return instructions;
        }

        instructions++;
    }

    return instructions;
}

function getAllPossibleSequences(barcode: string): string[] {
    if (barcode.indexOf("?") === -1) return [barcode];
    let seqs: string[] = [];

    for (let i = 0; i < colors.length; i++) {
        seqs.push(...getAllPossibleSequences(barcode.replace('?', colors[i])));
    }

    return seqs;
}


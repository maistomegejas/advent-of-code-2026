import { readFileSync } from "node:fs";
import { join } from "node:path";

// No AI run

const input: string = readFileSync(join(import.meta.dirname, "input.txt"), "utf-8");

const idList: number[] = input.split("\r\n").map((id: string) => Number(id));

// doing it manually 
// cause searching for the proper way on stackoverflow is too cognitively demanding
// (can't use AI)

const countMap: Map<number, number> = new Map();

idList.forEach((item: number) => {
    if (countMap.has(item)) {
        let currentCount: number = countMap.get(item)!;
        countMap.set(item, currentCount + 1)
    }
    else {
        countMap.set(item, 1)
    }
});


const countList: [number, number][] = Array.from(countMap).sort((a: [number, number], b: [number, number]) => {
    return a[1] - b[1];
});

const topThreeIds: number[] = countList.slice(0, 3).map((id: [number, number]) => id[0]);

const answer: number = topThreeIds.reduce((acc: number, curr: number) => {
    return acc * curr;
}, 1);

console.log(answer);
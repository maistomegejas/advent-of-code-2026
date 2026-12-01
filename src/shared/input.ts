import { readFileSync } from "node:fs";
import { join } from "node:path";

export function readInput(directory: string): string {
    return readFileSync(join(directory, "input.txt"), "utf8");
}
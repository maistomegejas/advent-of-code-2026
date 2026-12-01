import { readFileSync } from "fs";
import { join } from "path";

const input: string = readFileSync(join(import.meta.dirname, "input.txt"), "utf-8");

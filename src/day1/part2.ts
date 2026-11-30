import { readFileSync } from "fs";
import { join } from "path";

const input = readFileSync(join(import.meta.dirname, "input.txt"), "utf-8");

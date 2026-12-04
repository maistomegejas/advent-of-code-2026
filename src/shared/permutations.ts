export function generateAllPossiblePermutations(remaining: string, current: string = ""): string[] {
    if (remaining.length == 0) return [current];

    let perms: string[] = [];

    for (let i = 0; i < remaining.length; i++) {
        let start: string = remaining.slice(0, i);
        let mid: string = remaining[i];
        let end: string = remaining.slice(i + 1);

        let morePerms = generateAllPossiblePermutations(start + end, current + mid);

        perms.push(...morePerms);
    }

    return perms;
}

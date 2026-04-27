const cToF = (c: number): number => (c * 9/5) + 32;

const fToC = (f: number): number => (f - 32) * 5/9;

console.log(cToF(0));
console.log(fToC(100));
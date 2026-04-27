// 1. Type first
type Trainee = { name: string; age: number; vertical: string; };

// 2. Definitions second
const trainee1: Trainee = { name: "Alice", age: 24, vertical: "Frontend" };
const trainee2: Trainee = { name: "Bob", age: 27, vertical: "Backend" };

// 3. Console logs last
console.log(`Trainee 2 is ${trainee2.name}...`);
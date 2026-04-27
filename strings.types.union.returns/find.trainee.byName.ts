interface Trainee {
  id: number;
  name: string;
  email: string;
}

/**
 * Finds a trainee in an array by their name.
 */
function findByName(ts: Trainee[], name: string): Trainee | undefined {
  return ts.find(trainee => trainee.name === name);
}

const trainees: Trainee[] = [
  { id: 1, name: "Alice Smith", email: "alice@example.com" },
  { id: 2, name: "Bob Jones", email: "bob@example.com" }
];

const result = findByName(trainees, "Alice Smith");

if (result) {
  console.log(`Found: ${result.email}`);
} else {
  console.log("Trainee not found.");
}
function findById(ts: Trainee[], id: number): Trainee | undefined {
  return ts.find(t => t.id === id);
}
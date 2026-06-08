const [, , ...args] = process.argv;
const [a, b] = args;
if (!a || !b) {
  console.error("Please provide two numbers as arguments");
  process.exit(1);
}
const sum = (a, b) => Number(a) + Number(b);
console.log(sum(a, b));
process.exit(0);

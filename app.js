const [, , ...args] = process.argv;

if (args.length === 0) {
  console.error("❌ Error: Please provide some numbers to add up.");
  process.exit(1);
}

const prod = args.reduce((tot, num) => tot * Number(num), 1);
console.log(`The product is: ${prod}`);

function delay(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, ms); // Wake up and resolve the promise after 'ms' time
  });
}

async function runSequence() {
  console.log("Sequence started...");

  await delay(3000); // 1. Wait 3 seconds
  console.log("f1");

  await delay(3000); // 2. Wait another 3 seconds
  console.log("f2");

  await delay(3000); // 3. Wait a final 3 seconds
  console.log("f3");
}

// Execute our clean sequence!
runSequence();

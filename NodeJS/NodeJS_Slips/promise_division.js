function divideNumbers(numerator, denominator) {
    return new Promise((resolve, reject) => {
        if (denominator === 0) {
            reject(new Error("Division by zero is not allowed!"));
        } else {
            resolve(numerator / denominator);
        }
    });
}

console.log("--- Testing Promise Division ---");

// Test Case 1: Valid division
divideNumbers(20, 5)
    .then(result => {
        console.log(`Success: 20 / 5 = ${result}`);
    })
    .catch(error => {
        console.error(`Error: ${error.message}`);
    });

// Test Case 2: Division by zero
divideNumbers(10, 0)
    .then(result => {
        console.log(`Success: 10 / 0 = ${result}`);
    })
    .catch(error => {
        console.error(`Error: ${error.message}`);
    });

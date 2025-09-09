function add(a, b, c, d) {

    a = (typeof a !== 'undefined') ? a : 0;
    b = (typeof b !== 'undefined') ? b : 0;
    c = (typeof c !== 'undefined') ? c : 0;
    d = (typeof d !== 'undefined') ? d : 0;
    
    return a + b + c + d;
}

function subtract(a = 0, b = 0, c = 0, d = 0) {
    return a - b - c - d;
}

function multiply(...numbers) {
    if (numbers.length === 0) return 0;
    
    return numbers.reduce((product, num) => {
        const value = (num === undefined || num === null) ? 1 : num;
        return product * value;
    }, 1);
}

function divide() {
    if (arguments.length === 0) return 0;
    
    let result = arguments[0];
    
    for (let i = 1; i < arguments.length; i++) {
        if (arguments[i] === 0) {
            throw new Error("Division by zero is not allowed");
        }
        const divisor = (arguments[i] === undefined) ? 1 : arguments[i];
        result /= divisor;
    }
    
    return result;
}

console.log("add(2, 3):", add(2, 3)); // 5
console.log("add(1):", add(1)); // 1
console.log("add():", add()); // 0
console.log("add(1, 2, 3, 4):", add(1, 2, 3, 4)); // 10

console.log("\nsubtract(10, 2):", subtract(10, 2)); // 8
console.log("subtract(20):", subtract(20)); // 20
console.log("subtract():", subtract()); // 0
console.log("subtract(100, 10, 5, 2):", subtract(100, 10, 5, 2)); // 83

console.log("\nmultiply(2, 3):", multiply(2, 3)); // 6
console.log("multiply(4):", multiply(4)); // 4
console.log("multiply():", multiply()); // 0
console.log("multiply(2, 3, 4):", multiply(2, 3, 4)); // 24
console.log("multiply(2, undefined, 5):", multiply(2, undefined, 5)); // 10

console.log("\ndivide(20, 2):", divide(20, 2)); // 10
console.log("divide(100):", divide(100));  // 100
console.log("divide(100, 2, 5):", divide(100, 2, 5)); // 10
console.log("divide(64, 2, 2, 2):", divide(64, 2, 2, 2)); // 8
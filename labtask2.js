function SolveThis(obj) {
    let res = {}; // result object

    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            let value = obj[key];

            switch (key) {
                case "sum":
                    res[key] = value.reduce((a, b) => a + b, 0);
                    break;
                case "max":
                    res[key] = Math.max(...value);
                    break;
                case "min":
                    res[key] = Math.min(...value);
                    break;
                case "round":
                    res[key] = value.map(v => Math.round(v));
                    break;
                case "abs":
                    res[key] = value.map(v => Math.abs(v));
                    break;
                case "ceil":
                    res[key] = value.map(v => Math.ceil(v));
                    break;
                case "floor":
                    res[key] = value.map(v => Math.floor(v));
                    break;
                case "random":
                    res[key] = Math.random(); // random number between 0 and 1
                    break;
                default:
                    res[key] = "Unknown operation!";
            }
        }
    }

    return res;
}

// ----------------------
// TESTING
// ----------------------
console.log(SolveThis({ sum: [3, 2, 4], max: [2, 4, 3, 5], min: [5, 3, 4, 3] }));
// { sum: 9, max: 5, min: 3 }

console.log(SolveThis({ round: [2.3, 3.7], abs: [-3, -5, 7], ceil: [2.1, 4.5], floor: [5.8, 7.2] }));
// { round: [2, 4], abs: [3, 5, 7], ceil: [3, 5], floor: [5, 7] }

console.log(SolveThis({ random: [] }));
// { random: some random number }

// 1137. N-th Tribonacci Number

/**
 * @param {number} n
 * @return {number}
 */
var tribonacci = function(n) {
    const numbers = [0, 1, 1];

    for (let i = 3; i <= n; i++) {
        numbers[i] = numbers[i - 1] + numbers[i - 2] + numbers[i - 3];
    }

    return numbers[n];
};

// Examples
console.log(
    tribonacci(4), // Output: 4
)

console.log(
    tribonacci(25), // Output: 1389537
)
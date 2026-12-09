function sumAll(numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total;
}
console.log(sumAll([1, 2, 3, 4, 5])); // Output: 15

function findMax(numbers) {
    if (numbers.length === 0) {
        return null; // Return null for empty array
    } 
    let max = numbers[0];  
    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }
    return max;
}
console.log(findMax([1, 2, 3, 4, 5])); // Output: 5
console.log(findMax([])); // Output: null

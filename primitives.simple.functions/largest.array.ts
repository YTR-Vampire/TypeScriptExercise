function largest(arr: number[]): number {
    if (arr.length === 0) {
        throw new Error("Cannot find the largest element of an empty array");
    }

    return Math.max(...arr);
}

function largestManual(arr: number[]): number {
    if (arr.length === 0) throw new Error("Array is empty");
    
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

console.log(largest([10, 5, 20, 8]));
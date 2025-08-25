function minMax(arr) {
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    return [min, max];
}
arr = [5, 20, 40, 600, 6]
console.log(minMax(arr));

function sumOfCubes(arr) {
    let sum = 0
    for (let i = 0; i < arr.length; i++) {
        sum = sum + Math.pow(arr[i], 3);
    }
    return sum;
}
arr = [1, 5, 9];
console.log(sumOfCubes(arr));

function isSpecialArray(arr) {
    z = (arr, x) => x % 2 == 0 && arr % 2 === 0 || x % 2 !== 0 && arr % 2 !== 0
    return arr.every(z)
}
arr[2, 7, 4, 9, 6, 1, 6, 3]
console.log(isSpecialArray(arr))


function countTrue(arr) {
    count = 0
    for (let i = 0; i < arr.length; i++) {
        if arr[i] === true count = count + 1
    }
    return count
}
arr = [true, false, false, true, false]
console.log(countTrue(arr))
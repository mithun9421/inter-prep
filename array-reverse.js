
let array = [10, 20, 30, 40, 50];

// With new array
// let reverseArray = [];
// for(let i = 0; i < array.length; i++) {
//     reverseArray.push(array[array.length - 1 - i]);
// }

// console.log(reverseArray);

// no new array
let swaps = parseInt(array.length/2);
for(let i = 0; i < swaps; i++) {
    let temp = array[i];
    array[i] = array[array.length - 1 - i];
    array[array.length - 1 - i] = temp;
}

console.log(array);
const array = [3, 8, 2, 10, 7, 20, -10];

let evenArray = [];
let evenSum = 0;

for(let i = 0; i < array.length; i++) {
    if(array[i] % 2 == 0) {
        evenArray.push(array[i]);
        evenSum = evenSum + array[i];
    }
}

console.log(evenArray, evenArray.length, evenSum);
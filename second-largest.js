const array = [12, 8, 25, 5, 17, 20];

let largest = array[0];
let secondLargest = Number.NEGATIVE_INFINITY;

for(let i = 0; i < array.length; i++) {
    if(array[i] > largest) {
        secondLargest = largest;
        largest = array[i]
    } else if(array[i] > secondLargest) {
        secondLargest = array[i];
    }
}

console.log(largest, secondLargest);
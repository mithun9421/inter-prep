const array = [15, 3, 27, 9, 18, 41, 2];

let greatest = array[0];
let smallest = array[0];

for(let i = 0; i < array.length; i++) {
    if(greatest < array[i]) {
        greatest = array[i];
    }
    if(smallest > array[i]) {
        smallest = array[i];
    }
}

console.log("greatest, smallest", greatest, smallest)

const array = [3, 8, 2, 10, 7, 20, -10];

let max = array[0];

for(let i = 1; i < array.length; i++) {
    if(max < array[i]) {
        max = array[i];
    }
}

console.log(max);
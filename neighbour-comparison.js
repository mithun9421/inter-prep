const array = [2, 10, 8, 10, 15];

let valid = true;
for(let i = 0; i < array.length; i++) {
    if(array[i] > array[i+1]) {
        valid = false;
        break;
    }
}

console.log(valid)
const arr = [0, 1, 0, 3, 12];

let next = 0;
for(let i = 0; i < arr.length; i++) {
    if(arr[i] != 0) {
        arr[next] = arr[i];
        next++;
    }
}

while(next < arr.length) {
    arr[next] = 0;
    next++;
}

console.log(arr);
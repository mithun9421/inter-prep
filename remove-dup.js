const arr = [2, 5, 2, 8, 5, 5, 10];

let seen = {};
let result = [];

for (let num of arr) {
    if (!seen[num]) {
        seen[num] = true;
        result.push(num);
    }
}

console.log(result);
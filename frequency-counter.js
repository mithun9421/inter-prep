const array = [2, 5, 2, 8, 5, 5, 10];

let dict = {}

// for(let num of array) {
//     if(num in dict) {
//         dict[num] = dict[num] + 1
//     } else {
//         dict[num] = 1
//     }
// }

for(let num of array) {
    dict[num] = (dict[num] || 0) + 1;
}

console.log(dict)
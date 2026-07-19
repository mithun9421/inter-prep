let nums = [1, 2, 3, 1, 2, 4, 3];
// let numSet = new Set(nums);
// console.log(nums, numSet);
// nums.length == numSet.size
//   ? console.log("input array does not contain any duplicate number. ")
//   : console.log("Duplicates");

const hashMap = new Map();
nums.forEach((number, idx) => {
  let existingCOunt = hashMap.get(number);
  if (existingCOunt) {
    hashMap.set(number, ++existingCOunt);
  } else {
    hashMap.set(number, 1);
  }
});

let repeatArrs = new Set();
hashMap.forEach((value, key) => {
  if (value > 1) {
    repeatArrs.add(key);
  }
});

repeatArrs.size > 0
  ? console.log(repeatArrs, " repeated again and again")
  : console.log("No dupcs");

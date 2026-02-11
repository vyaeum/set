const set = new Set([1, 2, 3]);

console.log(set.has(3));
console.log(set.has(4));

set.add(4);
set.add(5);

console.log(set.has(4));
console.log(set.has(5));

for (let value of set) {
  console.log(value);
}

let sum = 0;

for (let value of set) {
  sum += value;
}

console.log("Сумма:", sum);

set.delete(2);

console.log(set);

set.clear();

console.log(set);

// -

const arr = [1, 4, 8, 7, 1, 1, 1, 4, 3, 5, 6];

const uniqNumbers = [...new Set(arr)];

console.log(uniqNumbers);

const arr1 = [1, 2, 3, 3, 4, 5, 6];
const arr2 = [7, 7, 8, 9, 10, 11, 11];

const combined = [...new Set([...arr1, ...arr2])];

console.log(combined);

// -

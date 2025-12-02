import reduce from "../reduce.js"

const items = [1, 2, 3, 4, 5, 5];

const sum = reduce(items, (acc, curr) => acc + curr, 0);

console.log(sum)


import find from "../find.js";

const items = [1, 2, 3, 4, 5, 5];

const findnum = find(items, (num) => num > 2);
const firsteven = find(items, (num) => num % 2 === 0);

console.log(findnum);
console.log(firsteven);
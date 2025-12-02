import filter from "../filter.js";

const items = [1, 2, 3, 4, 5, 5];

const even_numbers = filter(items, (num) => num % 2 === 0);

console.log(even_numbers);

import map from "../map.js"

const items = [1, 2, 3, 4, 5, 5];

const multipliedBy2 = map(items, (item, index) => {
    return 2 * item;
});

console.log(multipliedBy2); // [ 2, 4, 6, 8, 10, 10 ]


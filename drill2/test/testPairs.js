import pairs from "../pairs.js";

const testObject = { name: 'Bruce Wayne', age: 36, location: 'Gotham' };

const objectPairs = pairs(testObject);

console.log(objectPairs);
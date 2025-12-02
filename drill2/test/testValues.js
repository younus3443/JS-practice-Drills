import values from "../values.js";

const testObject = { name: 'Bruce Wayne', age: 36, location: 'Gotham' };

const allValues = values(testObject);

console.log(allValues);
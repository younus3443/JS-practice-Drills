import defaults from "../defaults.js";

const testObject = { name: 'Bruce Wayne', age: 36, location: 'Gotham' };

const defaultProps = { name: "Unknown", city: "Banglore" };

const result = defaults(testObject, defaultProps);

console.log(result);
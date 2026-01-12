import mapObject from "../mapObject.js";

const testObject = { name: "Bruce Wayne", age: 36, location: "Gotham" };

const newObj = mapObject(testObject, (value) => {
    return "New " + value;
});

console.log(newObj);

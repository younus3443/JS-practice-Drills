import flatten from "../flatten.js";


const nestedArray = [1, [2], [[3]], [[[4]]]];

const flatarray = flatten(nestedArray)

console.log(flatarray)
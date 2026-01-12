import each from "../each.js"

const items = [1, 2, 3, 4, 5, 5];

each(items, function (item, index) {
    console.log(`The value at index: ${index} is ${item}`)
})

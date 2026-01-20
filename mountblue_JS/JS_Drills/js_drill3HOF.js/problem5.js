const arrayOfObjects = require("./js_drill3")

function problem5(arrayOfObjects) {
    if (!Array.isArray(arrayOfObjects)) {
        throw new Error("arrayOfObjects must be an array")

    }
    if (arrayOfObjects.length === 0) {
        throw new Error("arrayOfObjects Inventory is empty");
    }

    const allAges = arrayOfObjects.reduce((accumulator, person) => {
        accumulator.push(person.age)
        return accumulator
    }, [])
    return allAges

}
console.log(problem5(arrayOfObjects))

module.exports = problem5
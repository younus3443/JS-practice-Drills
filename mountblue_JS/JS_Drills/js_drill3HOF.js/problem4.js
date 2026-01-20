const arrayOfObjects = require('./js_drill3')

function problem4(arrayOfObjects) {
    if (!Array.isArray(arrayOfObjects)) {
        throw new Error("arrayOfObjects must be an array")

    }
    if (arrayOfObjects.length === 0) {
        throw new Error("arrayOfObjects Inventory is empty");
    }

    const nameAndcity = arrayOfObjects.filter((_, index) => index == 2).map((person) => [person.name, person.city]).flat()

    return nameAndcity

}
console.log(problem4(arrayOfObjects))

module.exports = problem4
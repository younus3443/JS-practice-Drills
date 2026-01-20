const arrayOfObjects = require("./js_drill3")

function problem2(arrayOfObjects) {
    if (!Array.isArray(arrayOfObjects)) {
        throw new Error("arrayOfObjects must be an array")

    }
    if (arrayOfObjects.length === 0) {
        throw new Error("arrayOfObjects Inventory is empty");
    }

    const age30 = arrayOfObjects.filter((person) => person.age === 30).reduce((accumulator, person) => {
        accumulator.push(...person.hobbies)
        return accumulator
    }, [])
    return age30

}
console.log(problem2(arrayOfObjects))

module.exports = problem2
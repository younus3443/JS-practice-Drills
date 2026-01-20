const arrayOfObjects = require("./js_drill3")

function problem1(arrayOfObjects) {
    if (!Array.isArray(arrayOfObjects)) {
        throw new Error("arrayOfObjects must be an array")

    }
    if (arrayOfObjects.length === 0) {
        throw new Error("arrayOfObjects Inventory is empty");
    }

    const emails = arrayOfObjects.reduce((accumulator, person) => {
        accumulator.push(person.email)
        return accumulator

    }, [])
    return emails


}
console.log(problem1(arrayOfObjects))

module.exports = problem1
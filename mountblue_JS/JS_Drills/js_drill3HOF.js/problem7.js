const arrayOfObjects = require("./js_drill3")

function problem7(arrayOfObjects) {
    if (!Array.isArray(arrayOfObjects)) {
        throw new Error("arrayOfObjects must be an array")

    }
    if (arrayOfObjects.length === 0) {
        throw new Error("arrayOfObjects Inventory is empty");
    }

    const namesAndEmails = arrayOfObjects.filter((person) => person.age == 25).reduce((accumulator, person) => {
        accumulator.push(...[person.name, person.email])
        return accumulator

    }, [])
    return namesAndEmails

}
console.log(problem7(arrayOfObjects))
module.exports = problem7
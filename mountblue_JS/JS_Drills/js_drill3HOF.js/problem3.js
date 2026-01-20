const arrayOfObjects = require('./js_drill3')

function problem3(arrayOfObjects) {
    if (!Array.isArray(arrayOfObjects)) {
        throw new Error("arrayOfObjects must be an array")

    }
    if (arrayOfObjects.length === 0) {
        throw new Error("arrayOfObjects Inventory is empty");
    }

    const studentName = arrayOfObjects.filter((person) => person.isStudent == true && person.country === "Australia").reduce((accumulator, person) => {
        accumulator.push(person.name)
        return accumulator
    }, [])
    return studentName


}
console.log(problem3(arrayOfObjects))
module.exports = problem3
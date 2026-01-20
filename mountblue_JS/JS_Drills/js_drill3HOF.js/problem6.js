const arrayOfObjects = require("./js_drill3")

function problem6(arrayOfObjects) {
    if (!Array.isArray(arrayOfObjects)) {
        throw new Error("arrayOfObjects must be an array")

    }
    if (arrayOfObjects.length === 0) {
        throw new Error("arrayOfObjects Inventory is empty");
    }

    const firstHobby = arrayOfObjects.reduce((accumulator, person) => {
        if (!accumulator[person.name]) {
            accumulator[person.name] = ''
        }
        accumulator[person.name] = person.hobbies[0]
        return accumulator
    }, {})
    return firstHobby

}
console.log(problem6(arrayOfObjects))
module.exports = problem6
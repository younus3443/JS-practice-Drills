const arrayOfObjects = require("./js_drill3")

function problem8(arrayOfObjects) {
    if (!Array.isArray(arrayOfObjects)) {
        throw new Error("arrayOfObjects must be an array")

    }
    if (arrayOfObjects.length === 0) {
        throw new Error("arrayOfObjects Inventory is empty");
    }

    const cityAndCountry = arrayOfObjects.reduce((accumulator, person) => {
        if (!accumulator[person.name]) {
            accumulator[person.name] = {}
        }
        accumulator[person.name] = { "city": person.city, "country": person.country }
        return accumulator
    }, {})
    return cityAndCountry



}
console.log(problem8(arrayOfObjects))
module.exports = problem8
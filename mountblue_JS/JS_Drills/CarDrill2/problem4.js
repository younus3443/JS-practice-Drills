const inventory = require("./inventory")

function problem4(inventory) {
    if (!Array.isArray(inventory)) {
        throw new Error("inventory must be an array")
    }
    if (inventory.length === 0) {
        throw new Error("inventory is an empty")
    }
    const result = inventory.map((car) => car.car_year)
    return result

}
console.log(problem4(inventory))
module.exports = problem4
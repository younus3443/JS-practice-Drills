const inventory = require("./inventory")

function problem6(inventory) {
    if (!Array.isArray(inventory)) {
        throw new Error("inventory must be an array")
    }
    if (inventory.length === 0) {
        throw new Error("inventory is an empty")
    }

    const result = inventory.filter((car) => car.car_make == "BMW" || car.car_make === "Audi")
    return JSON.stringify(result)


}
console.log(problem6(inventory))
module.exports = problem6
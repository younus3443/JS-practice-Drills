const inventory = require("./inventory")

function problem2(inventory) {
    if (!Array.isArray(inventory)) {
        throw new Error("inventory must be an array ")
    }
    if (inventory.length === 0) {
        throw new Error("inventory is an empty")
    }
    const result = inventory.filter((car) => car.id == inventory.length).map((car) => `Last car is a ${car.car_make} ${car.car_model}`)[0]
    return result

}
console.log(problem2(inventory))
module.exports = problem2
const inventory = require('./inventory')

function problem3(inventory) {
    if (!Array.isArray(inventory)) {
        throw new Error("inventory must be an array ")
    }
    if (inventory.length === 0) {
        throw new Error("inventory is an empty")
    }
    const result = inventory.map((car) => car.car_model).sort()
    return result

}
console.log(problem3(inventory))
module.exports = problem3
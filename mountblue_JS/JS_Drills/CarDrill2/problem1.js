const inventory = require("./inventory")

function problem1(inventory) {
    if (!Array.isArray(inventory)) {
        throw new Error("inventory must be an array ")
    }
    if (inventory.length === 0) {
        throw new Error("inventory is an empty")
    }
    return inventory.filter((car) => car.id == 33).map((car) => `Car 33 is a ${car.car_year} ${car.car_make} ${car.car_model}`)[0]


}
console.log(problem1(inventory))
module.exports = problem1
const inventory = require("./inventory")
const problem4 = require("./problem4")

function problem5() {
    if (!Array.isArray(inventory)) {
        throw new Error("inventory must be an array")
    }
    if (inventory.length === 0) {
        throw new Error("inventory is an empty")
    }
    const years = problem4(inventory)
    return years.filter((year) => year < 2000).length


}
console.log(problem5())
module.exports = problem5
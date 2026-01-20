const data = require("./js_drill1")

function problem3(data) {

    if (typeof data !== "object" || data === null) {
    throw new Error("data must be an object");
    }

    if (data.length === 0) {
        throw new Error("data is empty");
    }

    const nameArray = data.data.reduce((accumulator, person) => {
        accumulator.push(`${person.name[0]} ${person.name[1]}`)
        return accumulator

    }, [])
    return nameArray


}
console.log(problem3(data))
module.exports = problem3
const data = require("./js_drill1")

function problem1(data) {

    if (typeof data !== "object" || data === null) {
    throw new Error("data must be an object");
    }

    if (data.length === 0) {
        throw new Error("data is empty");
    }

    return data.data.reduce((accumulator, person) => {

        let role = person.hr[0]
        if (!accumulator[role]) {
            accumulator[role] = []
        }
        accumulator[role].push(`${person.name[0]} ${person.name[1]}`)
        return accumulator
    }, {})

}
console.log(problem1(data))
module.exports = problem1
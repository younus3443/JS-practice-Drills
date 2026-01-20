const data = require("./js_drill1")

function problem2(data) {
    
    if (typeof data !== "object" || data === null) {
    throw new Error("data must be an object");
    }

    if (data.length === 0) {
        throw new Error("data is empty");
    }

    const avg = data.data.reduce((accumulator, person) => {

        const role = person.hr[0]
        const salary = Number(person.hr[1].replace(/[$,]/g, ""))

        if (!accumulator[role]) {
            accumulator[role] = { total: 0, count: 0 }
        }
        accumulator[role].total += salary
        accumulator[role].count++

        return accumulator
    }, {})

    const averageSalary = Object.entries(avg).reduce((acc, [role, info]) => {
        acc[role] = Math.round(info.total / info.count)
        return acc
    }, {})
    return averageSalary


}
console.log(problem2(data))

module.exports = problem2
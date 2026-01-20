const users = require("./js_drill4")

function problem2(users) {
    if (typeof users !== "object" || users === null) {
        throw new Error("data must be an object");
    }

    if (users.length === 0) {
        throw new Error("data is empty");
    }

    const usersGermany = Object.entries(users).reduce((accumulator, [name, user]) => {
        if (user.nationality === "Germany") {
            accumulator.push(name)
        }
        return accumulator
    }, [])
    return usersGermany

}
console.log(problem2(users))

module.exports = problem2
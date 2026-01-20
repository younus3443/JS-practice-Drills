const users = require("./js_drill4")

function problem4(users) {
    if (typeof users !== "object" || users === null) {
        throw new Error("data must be an object");
    }

    if (users.length === 0) {
        throw new Error("data is empty");
    }

    const groupUser = Object.entries(users).reduce((accumulator, [name, user]) => {
        if (!accumulator[user.desgination]) {
            accumulator[user.desgination] = []
        }
        accumulator[user.desgination].push(name)

        return accumulator
    }, {})
    return groupUser

}
console.log(problem4(users))

module.exports = problem4
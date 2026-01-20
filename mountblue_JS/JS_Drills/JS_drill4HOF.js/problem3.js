const users = require("./js_drill4")

function problem3(users) {
    if (typeof users !== "object" || users === null) {
        throw new Error("data must be an object");
    }

    if (users.length === 0) {
        throw new Error("data is empty");
    }

    const usersMasters = Object.entries(users).reduce((accumulator, [name, user]) => {
        if (user.qualification.includes("Master")) {
            accumulator.push(name)
        }
        return accumulator

    }, [])
    return usersMasters

}
console.log(problem3(users))

module.exports = problem3
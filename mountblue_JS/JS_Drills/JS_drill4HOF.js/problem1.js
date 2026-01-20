const users = require('./js_drill4')

function problem1(users) {
    if (typeof users !== "object" || users === null) {
        throw new Error("data must be an object");
    }

    if (users.length === 0) {
        throw new Error("data is empty");
    }

    const videoGamePlayer = Object.entries(users).reduce((accumulator, [name, user]) => {
        if (user.interests.some((interest) => interest.includes("Video"))) {
            accumulator.push(name)
        }
        return accumulator
    }, [])
    return videoGamePlayer

}
console.log(problem1(users))
module.exports = problem1
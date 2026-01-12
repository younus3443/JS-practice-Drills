function keys(obj) {
    if (typeof (obj) !== "object") {
        throw new TypeError("Expected an object.")
    }

    let keysArray = [];

    for (let key in obj) {
        keysArray.push(key)
    }
    return keysArray;
}

export default keys;
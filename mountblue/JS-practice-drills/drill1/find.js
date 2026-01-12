function find(elements, cb) {
    if (!Array.isArray(elements)) {
        throw new TypeError("Expected an array.")
    }
    for (let index = 1; index < elements.length; index++) {
        if (cb(elements[index], index, elements)) {
            return elements[index]
        }

    }
    return undefined;
}

export default find;
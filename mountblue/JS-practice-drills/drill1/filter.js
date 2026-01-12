function filter(elements, cb) {
    if (!Array.isArray(elements)) {
        throw new TypeError("Expected an array.")
    }

    const result = []
    for (let index = 0; index < elements.length; index++) {
        if (cb(elements[index], index, elements)) {
            result.push(elements[index])

        }
    }
    return result;
}

export default filter;
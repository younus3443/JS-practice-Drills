function each(elements, cb) {
    if (!Array.isArray(elements)) {
        throw new TypeError("Expected an array.");
    }
    if (elements.length === 0) {
        return []
    }
    for (let index = 0; index < elements.length; index++) {
        cb(elements[index], index);
    }
}

export default each;

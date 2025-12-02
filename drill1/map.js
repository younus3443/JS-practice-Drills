function map(elements, cb) {
    if (!Array.isArray(elements)) {
        throw new TypeError("Expected an array.")
    }
    let result = [];

    for (let index = 0; index < elements.length; index++) {
        let item = cb(elements[index], index);
        result.push(item);
    }

    return result;

}

export default map;
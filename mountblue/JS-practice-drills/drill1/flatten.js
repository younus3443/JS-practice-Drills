function flatten(elements) {

    if (!Array.isArray(elements)) {
        throw new TypeError("Expected an array")
    }
    if (elements.length === 0) {
        return []
    }
    let Flattenarray = [];

    for (let index = 0; index < elements.length; index++) {
        if (Array.isArray(elements[index])) {
            Flattenarray = [...Flattenarray, ...flatten(elements[index])]

        } else {
            Flattenarray.push(elements[index])
        }
    }
    return Flattenarray

}

export default flatten;
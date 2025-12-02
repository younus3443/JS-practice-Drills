
function reduce(elements, cb, startingValue) {
    if (!Array.isArray(elements)) {
        throw new TypeError("Expected an array.")

    };
    if (elements.length === 0 && startingValue == null)
        throw new TypeError("Reduce of empty array with no initial value.");
    let accumulator = startingValue;
    for (let index = 0; index < elements.length; index++) {
        if (accumulator == null) {
            accumulator = elements[index];
        } else {
            accumulator = cb(accumulator, elements[index], index);
        }
    }
    return accumulator;
}

export default reduce;
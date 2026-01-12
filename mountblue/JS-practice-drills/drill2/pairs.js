function pairs(obj) {
    if (typeof obj !== "object" || obj === null) {
        throw new TypeError("Expected an object")
    }
    const result = [];
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            result.push([key, obj[key]]);
        }
    }
    return result;
}

export default pairs;
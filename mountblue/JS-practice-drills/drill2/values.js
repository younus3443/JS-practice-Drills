function values(obj) {
    if (typeof obj !== "object" || obj === null) {
        throw new Error("Expected an object.");
    }

    let valueArray = [];

    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            const value = obj[key];
            if (typeof value !== "function") {
                valueArray.push(value);
            }
        }
    }

    return valueArray;
}

export default values;

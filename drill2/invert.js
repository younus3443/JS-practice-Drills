function invert(obj) {
    if (typeof obj !== "object" || obj === null) {
        throw new TypeError("Expected an object.");
    }

    const newObj = {};

    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            const value = obj[key];
            if (newObj.hasOwnProperty(value)) {
                newObj[value].push(key);
            } else {
                newObj[value] = [key];
            }
        }
    }

    return newObj;
}

export default invert;

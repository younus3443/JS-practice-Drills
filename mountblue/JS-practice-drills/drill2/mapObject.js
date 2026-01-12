import keys from "./keys.js";

function mapObject(obj, cb) {
    if (typeof obj !== "object" || Array.isArray(obj) || obj == null) {
        throw new TypeError("Expected an Object.");
    }

    let keysArr = keys(obj);
    let newObj = {};

    for (let index = 0; index < keysArr.length; index++) {
        newObj[keysArr[index]] = cb(obj[keysArr[index]]);
    }

    return newObj;
}

export default mapObject;


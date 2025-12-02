function defaults(obj, defaultProps) {
    if (typeof obj !== "object" || obj === null) {
        throw new TypeError("Expected an object")
    }
    for (let key in defaultProps) {
        if (obj[key] === undefined) {
            obj[key] = defaultProps[key]
        }

    }
    return obj;
}

export default defaults;
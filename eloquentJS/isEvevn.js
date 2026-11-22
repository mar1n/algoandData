function isEven(value) {
    if(value < 0) {
        return isEven(value + 2)
    }
    if(value === 0) {
        return true
    }
    if(value === 1) {
        return false;
    }
    return isEven(value - 2)
}

isEven(-1)
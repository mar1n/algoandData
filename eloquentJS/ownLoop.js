function loop(value, testFn, updateFn, bodyFn) {
    if(testFn(value)) {
        bodyFn(value);
        loop(updateFn(value), testFn, updateFn, bodyFn)
    } else {
        return false;
    }
}

loop(3, n => n > 0, n => n - 1, console.log)
let arrays = [[1,2,3],[4,5],[6]]

function flattening(arr) {
    let result;
    result = arr.reduce((a,b) => a.concat(b));
    return result;
}

console.log(flattening(arrays))
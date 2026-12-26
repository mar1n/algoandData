function deepEqual(obj1, obj2) {
    let result = false;
    let keys = Object.keys(obj1);
    for (let i = 0; i < keys.length; i++) {
        if (typeof obj1[keys[i]] === 'object' && typeof obj2[keys[i]] === 'object') {
            result = deepEqual(obj1[keys[i]], obj2[keys[i]])
            if (!result) {
                return result;
            }
        } else {
            if (obj1[keys[i]] === obj2[keys[i]]) {
                return true;
            } else {
                return false
            }
        }

    }
    return true;
}

let obj = {
    here: {
        is: "an"
    },
    object: 2
};
console.log(deepEqual(obj, obj));
// → true
//console.log(deepEqual(obj, {here: 1, object: 2}));
// → false
// console.log(deepEqual(obj, {
//     here: {
//         is: "an"
//     },
//     object: 2
// }));
// true
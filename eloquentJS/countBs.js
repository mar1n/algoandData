function countBs(characters, letter) {
    let counter = 0;
    for(let i = 0; i < characters.length; i++) {
        if(characters[i] === letter) counter++
        console.log(characters[i])
    }
    return counter;
}

countBs("laalllrrtt", "t")
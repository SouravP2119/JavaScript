function nonRepeatedChar(str) {
    let result = {};
    for (let char of str) {
        if(str.indexOf(char) === str.lastIndexOf(char)) {
            result = char;
            break;
        }
    }
    return result;
}

console.log(nonRepeatedChar("swiss"));
function countCharacter(str, char) {
    let count = 0;
    for (let i=0;i<str.length;i++){
        if (str[i]=== char){
            count++;
        }
    }
    return count;
}
console.log(countCharacter("Banana", "a")); // 3

function countEachCharacter(str) {
    let  charCount = {};

    for(let char of str){
        charCount[char] = (charCount[char] || 0) +1;
    }
    return charCount;
}

console.log(countEachCharacter("Banana")); // { B: 1, a: 3, n: 2 }
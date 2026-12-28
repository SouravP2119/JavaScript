function countVowels(str) {
    let count = 0;
    
    for (char of str.toLowerCase()) {
        if("aeiou".includes(char)) {
            count++;
        }
    }
    return count;
}

console.log(countVowels("Playwright"));
function palindrome(str) {
    let reversed = "";
    for (let i=str.length-1;i>=0;i--){
        reversed+=str[i];
    }
    if(reversed === str) {
        console.log(str + " is a palindrome word");
    }

}
palindrome("madam");
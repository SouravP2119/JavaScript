let arr = [12, 13, 45, 10, 14];

let largest = arr[0];

for(let i=1;i<=arr.length;i++){
    if(arr[i]>largest){
        largest = arr[i];
    }
}

console.log(largest);
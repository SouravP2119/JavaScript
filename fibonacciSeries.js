function fibonacciSeries(num){
    let a = 0;
    let b = 1;
    
    for(let i=0;i<num;i++){
        console.log(a);

        let temp = a+b;
        a = b;
        b = temp;
    }
}

fibonacciSeries(10);
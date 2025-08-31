function squareNumber(n) {

    let digits = n.toString();

   
    let result = "";
    for (let i = 0; i < digits.length; i++) {
        let d = Number(digits[i]); 
        result += (d * d).toString(); 
    }

    
    return Number(result);
}


console.log(squareNumber(3221)); 
console.log(squareNumber(3219)); 

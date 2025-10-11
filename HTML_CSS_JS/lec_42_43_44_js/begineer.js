// Write a function that returns the square of a number.

{
    let square = (num) => {
    return num*num;
};

let ans = square(5);
console.log(ans)
}


// Write a function that adds two numbers and returns the result.

{
    let sum = (x,y) => {
    return x+y;
};

let finalAns = sum(5,6);
console.log(finalAns)


// Write a function to convert Celsius to Fahrenheit.

let celcius = (x) => {
    let ans = (x*(9/5))+32;
    return ans;
}

let fahrenheit = celcius(0);
console.log(fahrenheit)
}


// Write a function to check if a number is even or odd.

{
    let check = (n) => {
    if(n%2 === 0 ){
        console.log("The given number is even")
    }
    else{
        console.log("The give number is odd")
    }
}

let num = check(3)
console.log(num)

}


// Write a function that returns the maximum of three numbers.

{
    let max = (a,b,c) => {
    if(a>b && a>c){
        console.log(a,"is greater among them.")
    }
    else if(b>a && b>c){
        console.log(b, "is greater among them.")
    }
    else{
        console.log(c,"is greater among them")
    }
}

let check = max(99,5,4)
console.log((check))
}
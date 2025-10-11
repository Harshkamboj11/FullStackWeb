// Use map() to double the numbers in an array.


{
    let array = [1,2,3,4,5,6,7]

    let double = array.map((number) => {
        return number*2
    })

    console.log(double)
}



{
    let array = [12,3,2,55,4,10]

    let final = array.filter((num) => {
            return num>10
    })

    console.log(final)
}


// Use reduce() to calculate the total of an array.


{
    let array = [1,2,3,4,5,6]

    let sum = array.reduce((acc,curr) => {
        return acc+curr
    })

    console.log(sum)
}



// Use forEach() to print all values of an array.

{
    let array = [1,2,3,4,5,6,7]

    let print = array.forEach((element) => {
        console.log(element)
    });   
}



// Use find() to get the first element greater than 50.


{
    let array = [4,67,45,33,1,66]

    let greater = array.find((element) => {
        return element>50
    })

    console.log(greater)
}
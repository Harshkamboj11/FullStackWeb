// Write a function that returns the sum of all numbers in an array.

let array = [1,2,3];

let sum = () => {
    let ans = 0 
    for(let i in array){
        ans += array[i];
    }

    return ans
}

let output = sum()
console.log(output)


// Write a function to find the largest number in an array.


let arr = [1,2,34,4,6,100000]
let min = arr[0]

function greatest(){
    for(let i in arr){
        if(min<arr[i]){
            min = arr[i]
        }
    }

    return min
}

let maxArr = greatest()
console.log(maxArr)


// Write a function that checks if a given element exists in an array.

let demo = [1,2,3,45,5,6,7,7,6,6555]
let target = 55
function existence(){
    for(let i in demo){
        if(target === demo[i]){
            console.log("This element is present in the array")
            break
        }
            else{
                console.log("This element is not present in the array")
                break
            }
    }
}

existence()


// Write a function that returns a new array with only even numbers from a given array.

{
    let array1 = [1,2,3,4,5,6,7,8,9,10]

    function checkEven(){
            let array2 = []
            for(let i in array1){
                if(array1[i] % 2 === 0){
                    array2.push(array1[i])
                }
            }

            console.log('The even elements of the array is ',array2)
    }

    checkEven();
}
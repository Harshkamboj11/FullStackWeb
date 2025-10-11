// Create an array of 5 fruits and log them one by one.

let fruits = ['Mango','Apple','Banana','Litchi','Guava']

for(let fruit in fruits){
    console.log(fruits[fruit])
}


// Find the length of an array.

let array = [1,2,3,4,5,6,67,7,5,3,2,32,5,54,'SVGDefsElement','SVGDefsElement']

console.log(array.length)


// Access the first and last elements of an array.

let arr = [1,2,3,4,5,6,7]

// last element
console.log(arr[arr.length - 1])

// first element
console.log(arr[0])


// Add an element to the end of an array.

let demo = [1,2,3,5,6]

demo.push(55)

console.log(demo)


// Remove the first element of an array.

let another = [1,2,3,4,5,6]

another.shift()

console.log(another)



// 🛒 Shopping Cart Total


let cart = [1200, 450, 320, 980, 1500];
let total = 0
for(let i in cart){
    total += cart[i]
}

console.log("The total of your cart will be",total)



// 🍕 Menu Filter


let menu = ["Pizza", "Burger", "Pasta", "Salad", "Pizza", "Sandwich"];
let uniqueMenu = [...new Set(menu)];
console.log(uniqueMenu)



// 🧾 Bill Discounts

let bills = [1000, 2500, 600, 800, 3000];

let discount = () => {
    for(let i in bills){
        if(bills[i]>1000){
            bills[i] = bills[i] - (bills[i]*0.1)
        }
    }

    return bills
}

console.log(discount())



// 🎬 Movies by Rating

let ratings = [4.5, 5, 3.8, 4.2, 5, 2.9, 4.9];
// let number = 0

// for(let i in ratings){
//     if(ratings[i] === 5){
//         number++
//     }
// }

let number = ratings.filter((rating) => {
    return rating === 5
}).length;

console.log(number)



// ✈️ Flight Seats


let seats = [5, 10, 15 , 20, 25, 30];

let check = seats.filter((seat) => {
    return seat===15
}).length

if(check === 1){
    console.log("Yes the seat is booked")
}
else{
    console.log("The seat is empty")
}




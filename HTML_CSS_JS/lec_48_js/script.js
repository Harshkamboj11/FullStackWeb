// User Profile Class (Social Media App)
// Create a class UserProfile with:

// Properties: username, bio, followers (default to 0)

// A method follow() that increases followers by 1

// A method getDetails() that returns user details in a string

class userProfile{
    constructor(username = "",bio = "", followers = 0){
        this.username = username;
        this.bio = bio;
        this.followers= followers

    }

    follow(){
        return this.followers++;
    }

    getdetails(){
        console.log(this.username+","+this.bio);
        console.log(this.followers)
    }
}

let user1 = new userProfile()
user1.username = "Kartiffy"
user1.bio = "We sell Kitchen Gadgets."
user1.follow()
user1.getdetails()



// Product Listing (E-commerce App)
// Create a class Product with:

// Properties: name, price, stock (default to 10)

// A method sell(quantity) that reduces stock

// A method isAvailable() that returns true/false


class product{
    constructor(name=10,price=10,stock=10){
        this.name=name;
        this.price=price;
        this.stock=stock;
    }

    // i can also use if conditions as quantity < stock then stock -= quantity
    sell(quantity = 0){
        this.stock -= quantity
        console.log(this.stock)
    }

    isavailable(){
        console.log(this.stock>0 ? true : false);
    }
}

let p1 = new product("Mini chopper" , 599)
p1.sell()
p1.isavailable()



// Movie Booking (Ticket App)
// Create a MovieTicket class:

// Properties: movieName, seatsLeft, language (default to "Hindi")

// Method bookTicket(count) to reduce seats

// Method getTicketSummary() to return a string with movie info


class movieticket{
    constructor(moviename = "Kallu kalia" , seatsleft = 100 , Language = "Hindi"){
        this.moviename = moviename
        this.seatsleft = seatsleft
        this.Language = Language
    }

    bookticket(count){
        if(count<=this.seatsleft){
            this.seatsleft -= count
            console.log(`You have ${this.seatsleft} seat/seats left`)
        }
    }

    getticketsummary(){
        console.log(`The name of the movie is ${this.moviename} and the language of the movie is ${this.Language}`)
    }
}


let ticket1 = new movieticket("Fighter" , 5);
ticket1.bookticket(5);
ticket1.getticketsummary();



// Bank Account (Finance App)
// Class BankAccount:

// Properties: name, balance (default = 0)

// Method deposit(amount)

// Method withdraw(amount)

// Method getBalance()



class BankAccount{
    constructor(name = "" , balance = 0){
        this.name = name
        this.balance = balance
    }

    deposit(amount){
        this.balance += amount
    }

    withdraw(amount){
        if (amount<=this.balance){
            this.balance-=amount
        }
        else{
            console.log("You don't have sufficient funds to withdraw")
        }
    }

    getbalance(){

        console.log(`Your updated balance is ${this.balance}`)
    }
}


let user = new BankAccount()
user.deposit(50000)
// user.deposit(1010)
// user.getbalance()


user.withdraw(50000)
user.getbalance()



// Order System (Food Delivery App)
// Create a class Order:

// Properties: itemName, quantity, pricePerItem

// Method getTotalAmount(discount = 0) → uses default parameter for discount

// Calculates total after applying discount (percentage)


class order{
    constructor(ItemName = "" , Quantity , PricePerItem){
        this.ItemName = ItemName
        this.Quantity = Quantity
        this.PricePerItem = PricePerItem
    }

    getTotalAmount(discount = 0){
        if(discount>0){
            console.log("Discount =", (discount/100)*this.PricePerItem)
            console.log("Final price of the item is ", this.PricePerItem-((discount/100)*this.PricePerItem))
        }
        else{
            console.log("You have no discount")
        }
    }
}


let order1 = new order("Burger", 5, 50)
order1.getTotalAmount()

order1.getTotalAmount(10)



// Employee Record (Company Management System)
// Class Employee:

// Properties: name, role, salary (default ₹30,000)

// Method promote(newRole, hike = 5000) → update role and salary

// Method getInfo()



class Employee{
    constructor(Name = "", Role = "", Salary = 30000){
        this.Name = Name
        this.Role = Role
        this.Salary = Salary
    }

    promote(newrole = "" , hike = 5000){
        this.Role = newrole
        this.Salary += hike
    }

    getInfo(){
        console.log(`Name of the employee is ${this.Name}, Role is ${this.Role} and The salary Hiked to ${this.Salary}`)
    }
}


let employee = new Employee("Harsh", "SDE-1")
employee.promote("Cofounder" , 10000)
employee.getInfo()



// Create a class Cart for an online store

// Add items using method addItem(name, price, quantity = 1)

// Store all items in an array

// Method getCartTotal() to return total price

// Method showCart() to return a list of items with quantity and price



let friends = [
  { name: "Harsh", paid: 0 },
  { name: "Ravi", paid: 0 },
  { name: "Mohit", paid: 0 }
];


function addFriend(newName){
    let found = false 

    for (let i = 0; i < friends.length; i++) {
        if(friends[i].name !== newName){
            friends.push({name: newName, paid: 0})
            console.log("Added...")
            found = true
            break;
        }
    }
    if(!found){
        console.log("The Name already exists")
    }
}

function recordPayment(Name,amount){
    let exist = false
    for (let i = 0; i < friends.length; i++) {
        if(friends[i].name === Name){
            friends[i].paid += amount
            exist = true
            console.log(`Amount updated to ${friends[i].name}....`)
        }
    }
    

    if(!exist){
        console.log("This Friend does not exist in the list..")
    }
}

recordPayment("Harsh",500)
recordPayment("Ravi",10)
console.log(" ")

function calculateSplit(){

    
    let totalExpense = 0
    let totalPerson = friends.length
    for (let i = 0; i < friends.length; i++) {
        totalExpense += friends[i].paid
    }

    let splittedExpense = totalExpense/totalPerson

    console.log("\n💸 Balances:\n");
    friends.forEach((person) => {
        let balance = person.paid - splittedExpense;

        if (balance > 0) {
            console.log(`${person.name} will receive ₹${balance.toFixed(2)}`);
        } else if (balance < 0) {
            console.log(`${person.name} needs to pay ₹${Math.abs(balance).toFixed(2)}`);
        } else {
            console.log(`${person.name} is settled ✅`);
        }
    });
}

calculateSplit()
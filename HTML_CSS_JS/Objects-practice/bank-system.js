let accounts = [
  {
    name: "Harsh",
    accountNumber: "A001",
    balance: 0,
    transactions: []
  },
  {
    name: "Anshika",
    accountNumber: "A002",
    balance: 0,
    transactions: []
  }
];

function createAccount(Name){
    let userExist = false
    for (let i = 0; i < accounts.length; i++) {
        if(accounts[i].name !== Name){
            accounts.push({name: Name,accountNumber: "A00",balance:0,transactions: []})
            console.log("Account created Successfully....")
            userExist = true
            break;
        }
    }
    if(!userExist){
        console.log("User Name already existed")
    }
}

function deposit(Name,Amount){
    let userExist = false

    for (let i = 0; i < accounts.length; i++) {
        if(accounts[i].name.toLowerCase() == Name.toLowerCase() && Amount > 0){
            accounts[i].balance += Amount
            accounts[i].transactions.push(`Credited✅:  ${Amount}`)
            console.log("Balance Updated...")
            userExist = true
            break
        }
    }

    if(!userExist){
        console.log("User Not available in the data...")
    }
}


function withdraw(Name,Amount){
    let userExist = false

    for (let i = 0; i < accounts.length; i++) {
        if(accounts[i].name.toLowerCase() == Name.toLowerCase() && Amount <= accounts[i].balance){
            accounts[i].balance -= Amount
            accounts[i].transactions.push(`Debited❌:  -${Amount}`)
            console.log("Withdrawl successfull...")
            console.log("Balance Updated...")
            userExist = true
            break
        }
    }

    if(!userExist){
        console.log("Insufficient funds....")
    }
}



function showtransactions(Name){
    let userExist = false

    for (let i = 0; i < accounts.length; i++) {
        if(accounts[i].name.toLowerCase() == Name){
            console.log(accounts[i].transactions)
        }
    }

    if(!userExist){
        console.log("Account not found.....")
    }
}


function getSummary(Name){
    let personExist = false;

    accounts.forEach((person) => {
        if (person.name.toLowerCase() === Name.toLowerCase()) {
            console.log("🏦 Account Summary");
            console.log("-------------------------");
            console.log(`👤 Name         : ${person.name}`);
            console.log(`🔢 Acc Number   : ${person.accountNumber}`);
            console.log(`💰 Balance      : ₹${person.balance}`);
            console.log("📒 Transactions :");

            person.transactions.forEach((txn, index) => {
                console.log(`   ${index + 1}. ${txn}`);
            });

            console.log("-------------------------");
            personExist = true;
        }
    });

    if (!personExist) {
        console.log("🚫 Account holder does not exist.");
    }

}
deposit("harsh",2000)
deposit("harsh",100)
withdraw("harsh",500)
getSummary("Harsh")

let transactions = [
    
];


let item = document.getElementById("itemInput")
let amount = document.getElementById("amountInput")
let addBtn = document.getElementById("addTransactionBtn")
let loader = document.getElementById("loader")
let transactionList = document.getElementById("transactionList")

addBtn.addEventListener("click", () => {

    loader.style.display = "none"

    //adding the values to the list
    if(item.value !== "" && amount.value !== ""){

        transactions.push({name: item.value, amount: amount.value})
        item.value = ""
        amount.value = ""
        loader.style.display = "flex"
        renderList()
    }
    else{
        alert("Fill the fields")
    }
    console.log(transactions)

});


function renderList(){
    loader.style.display = "flex";

    setTimeout(() => {

        transactionList.innerHTML = ""

        transactions.forEach((transaction) => {
        let div = document.createElement("div");
        div.classList.add("transaction");

        if (transaction.amount > 0) {
            div.classList.add("income");
        } else {
            div.classList.add("expense");
        }

        div.innerHTML = `${transaction.name} ${transaction.amount}`;

        let btn = document.createElement("button");
        btn.classList.add("delete-btn");
        btn.innerText = "❌";

        div.appendChild(btn);
        transactionList.appendChild(div);
        });

        loader.style.display = "none";
    }, 2000);

    // loader.style.display = "none"
    
}
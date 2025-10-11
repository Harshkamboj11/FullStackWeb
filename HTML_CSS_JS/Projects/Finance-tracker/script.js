const form = document.getElementById("transactionForm");
const description = document.getElementById("desc");
const amount = document.getElementById("amount");
const balanceEl = document.getElementById("balance");
const list = document.getElementById("transactionList");


let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
function saveToLocalStorage(){
    localStorage.setItem("transaction", JSON.stringify(transactions))
}

function updateBalance(){
    const balance = transactions.reduce((acc,tx) => acc+tx.amount,0)
    balanceEl.textContent = total.toFixed(2)
}


function renderTransactions(){
    list.innerHTML = ""

    transactions.forEach((tx,index) => {
        
    });
}
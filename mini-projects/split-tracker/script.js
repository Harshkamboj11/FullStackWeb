let friends = [
    {name : "Harsh", paid: 0},
    {name : "Ravi", paid: 500},
    {name : "Mohit", paid: 0}
]

let nameInp = document.getElementById("nameInput")
let amountinpt = document.getElementById("amountInput")
let addBtn = document.getElementById("addBtn")
let frndList = document.getElementById("friendList")

addBtn.addEventListener("click", () => {
    function addFriend(){
        if(nameInp.value !== "" && !isNaN(amountinpt.value)){
            let exist = false 

            for (let i = 0; i < friends.length; i++) {
                if(friends[i].name.toLowerCase() === nameInp.value.toLowerCase()){
                    exist = true
                    break
                }
            }

            if(!exist){
                friends.push({name: nameInp.value, paid: amountinpt.value})
                amountinpt.value = ""
                nameInp.value = ""
                renderList()
                calculateSplit()
            }
            else{
                console.log("Friend already exist")
                amountinpt.value = ""
                nameInp.value = ""
            }
        }
    }
    addFriend()
    console.log(friends)
})


function renderList(){
    frndList.innerHTML = ""

    friends.forEach((friend) => {
        let div = document.createElement("div")
        div.classList.add("list-item")
        div.textContent = `${friend.name} - ₹${friend.paid}`;
        frndList.appendChild(div)
    });
}


function calculateSplit(){
    let total = 0

    friends.forEach((friend) => {
        total += Number(friend.paid)
    })

    let Split = total / friends.length
    summary.innerHTML = "";

    friends.forEach((friend) => {
        let balance = Number(friend.paid) - Split
        let summary = document.getElementById("summary")
        let p = document.createElement("p")
        p.classList.add("result")

        if(balance > 0){
            p.textContent = `${friend.name} will receive ₹${balance.toFixed(2)}`;
            p.style.color = "green";
        }
        else if(balance < 0){
            p.textContent = `${friend.name} needs to pay ₹${Math.abs(balance).toFixed(2)}`;
            p.style.color = "red";
        }
        else{
            p.textContent = `${friend.name} is settled ✅`;
            p.style.color = "gray";
        }

        summary.appendChild(p)
    });
}


let inventory = [
  { name: "Rice", quantity: 10 },
  { name: "Oil", quantity: 3 },
  { name: "Sugar", quantity: 7 }
];


function addNewItem(newName, newQuantity){
    inventory.push({name: newName, quantity: newQuantity})
}

addNewItem("banana", 0)


function updateInventory(Name, Quantity){
    let found = false

    for(let i = 0;i<inventory.length; i++){
        if(inventory[i].name === Name){
            inventory[i].quantity += Quantity
            found = true;
            break;
        }
    }
    if(!found){
            console.log("This item is not in the inventory....")
        }
}
updateInventory("banana", 10)



function deleteItem(Name){
    let found = false

    for (let i = 0; i < inventory.length; i++) {
        if(inventory[i].name === Name){
            inventory.splice(i,1)
            found = true;
            break;
        }
    }
    if(!found){
            console.log("The item is not in the inventory....")
        }
}


function displayInventory(products){
    if(products.quantity > 5){
        console.log(`${products.name} - Qty: ${products.quantity} ✅`)
    }
    else{
        console.log(`${products.name} - Qty: ${products.quantity} ⚠️ Low Stock`)
    }
}

inventory.forEach(((products) => {
    displayInventory(products)
}))
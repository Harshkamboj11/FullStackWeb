// 👨‍💼 Employee Lookup


let employee = {
  name: "Ravi",
  position: "Manager",
  salary: 80000
};

let str = (employee) => {
    return console.log(employee.name,"is working as",employee.position,"and earns $",employee.salary)
}

str(employee)



// 📦 Inventory Check


let inventory = {
  apples: 10,
  bananas: 5,
  oranges: 8,
};


if("grapes" in inventory){
    console.log("yes grapes are there")
}
else{
    console.log("Grapes are not there")
}
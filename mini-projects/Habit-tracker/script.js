let habits = [
    {
        name: "Walking",
        status: "Pending",
        completed: false
    },
    {
        name: "Dancing",
        status: "Pending",
        completed: false
    },
    {
        name: "Texting",
        status: "Pending",
        completed: false
    }
]


let habitBtn = document.getElementById("addHabitBtn")
let habitInput = document.getElementById("habitInput")
let habitList = document.getElementById("habitList")

habitBtn.addEventListener("click", () => {
    if(habitInput.value != ""){
         habits.push({name: habitInput.value, status: "pending", completed: false})
         renderHabits()
    }

    console.log(habits)
})


function renderHabits() {
    habitList.innerHTML = ""; // clear list before re-rendering

    habits.forEach((habit, index) => {
        let div = document.createElement("div");
        div.classList.add("habit-card");
        
        div.innerHTML = `
            <p><strong>Habit:</strong> ${habit.name}</p>
            <p><strong>Status:</strong> ${habit.status}</p>
        `;

        if(habit.completed){
            div.style.color = "green"
        }

        let btn = document.createElement("button");
        btn.id = 'delete-btn';
        btn.innerText = "❌";

        let btn2 = document.createElement("button");
        btn2.id = 'done-btn';
        btn2.innerText = "✅";

        // 👇 delete button logic
        btn.addEventListener("click", () => {
            habits.splice(index, 1); // remove that habit from array
            renderHabits(); // re-render list
        });


        btn2.addEventListener("click", () => {
            div.style.color = "green"
            habit.completed = true
            renderHabits()
            summaryShow()
        })


        div.appendChild(btn2);
        div.appendChild(btn);
        habitList.appendChild(div);
        summaryShow()
    });
}


function summaryShow(){
    let summary = document.getElementById("summary")
    let number = 0
    let total = habits.length

    for (let i = 0; i < habits.length; i++) {
        if(habits[i].completed === true){
            number += 1
        }
    }

    summary.innerText = `You’ve completed ${number} out of ${total} habits today.`
    console.log(number)
}
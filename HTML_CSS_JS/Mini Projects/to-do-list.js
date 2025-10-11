class Task{
    constructor(){
        this.tasks = []
    }

    addTask(title,priority = "Low",tag = "General"){
        this.tasks.push({
            title: title,
            isCompleted : false,
            priority : priority,
            tag : tag
        })

        console.log("Task added",title)
    }


    Completetask(title){
        let completed = false
        for(let task of this.tasks){
            if(title == task.title){
                completed = true
                task.isCompleted = true
                console.log("Task added....")
            }
        }

        if(!completed){
            console.log("This Task do not exists in the list...")
        }
    }



    deleteTask(title){
        let taskexist = false
        for (const index in this.tasks){
            for(let task of this.tasks){
            if(title == task.title){
                taskexist = true
                
                this.tasks.splice(index,1)

                console.log("Task removed successfully")
            }
        }
        }

        if(!taskexist){
            console.log("This task already not in the list")
        }
    }


    filterBytag(tag){
        let tagexist = false
        for (let task of this.tasks) {
            if(tag == task.tag){
                tagexist = true
                console.log(`📌 ${task.title} | Priority: ${task.priority} | Tag: ${task.tag} | Done: ${task.isCompleted}`);
            }
        }

        if(!tagexist){
            console.log("This tag does not exist")
        }
    }


    getCompletedTask(){
        console.log("The Completed Tasks are : ")
        for (const task of this.tasks) {
            if (task.isCompleted === true) {
                console.log(`📌 ${task.title} | Priority: ${task.priority} | Tag: ${task.tag} | Done: ${task.isCompleted}`);
                // break;
            }
        }
    }

    showAllTasks() {
        for (let task of this.tasks) {
            console.log(`📌 ${task.title} | Priority: ${task.priority} | Tag: ${task.tag} | Done: ${task.isCompleted}`);
        }
    }
}

let todo = new Task()
todo.addTask("Buy Milk", "Low", "Personal")
todo.addTask("Learn JS", "High", "Learning")
todo.Completetask("Buy Milk")
// todo.Completetask("Learn JS")
// todo.deleteTask("Buy Milk")
todo.getCompletedTask()

// todo.filterBytag("Learning")
// todo.showAllTasks()

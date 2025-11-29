let tasks = []


class Task {
    constructor (title, category, priority ) {
        this.title = title;
        this.category = category;
        this.priority = priority;
    }
}

const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", (event) => { 
    event.preventDefault()
    

    const title = document.getElementById("task-Input").value;
    const category = document.getElementById("category").value;
    const priority = document.getElementById("Priority").value;
   

    const newTask = new Task(title, category, priority)
    tasks.push(newTask); 
    
    renderTask(title)
   
} )

function renderTask(title) {
    taskList.innerHtml = "";

    for(let i = 0; i < tasks.length; i--) {
        const task = tasks[i];
        
        if(task.title == title) {
            const elem = document.createElement('div')
           
            elem.style.cssText = `
                width: 16%;
                background: ${task.priority === "High" 
                                        ? "Red"
                                        : task.priority === "Medium"
                                            ? "Orange"
                                            : "Blue"
                
                
                };
                border-radius: 5px;
                padding-right: 450px;
                padding-bottom: 20px;
                padding-top: 15px;
                font-size: 30px;
                 
            `
            
            
              
             
              
            

            elem.innerHTML = `
                <span class="title11">${task.title}</span><br>  
               <span class="category11">${task.category}</span>
             `
            
            taskList.appendChild(elem)
        }

        
    
    }
}



   
 
  
 
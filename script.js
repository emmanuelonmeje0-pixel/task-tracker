let task = []


class Task {
    constructor (title, category, priority ) {
        this.title = title;
        this.category = category;
        this.priority = priority;
    }
}

const addBtn = document.getElementById("add-btn");

addBtn.addEventListener("click", () => {
    console.log("button clicked")

    const title = document.getElementById("task-Input").value;
   console.log(title);

   const category = document.getElementById("category").value;
   console.log(category);
    
   const priority = document.getElementById("Priority").value;
   console.log(priority);
    
    
} )
   
 
  
 
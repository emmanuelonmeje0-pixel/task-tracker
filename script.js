const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function() {
    const taskText = taskInput.value.trim()
   document.createElement("<li>");

   if (taskText === "") {
    alert("please type something");
    return;

   }

   const li = document.createElement("li");
   li.textContent = taskText;
   taskList.appendChild(li);
   taskInput.value = "";
   
});
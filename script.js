const tasks = [
  {id: 1, task: "Task 1", status: "todo"},
  {id: 2, task: "Task 2", status: "completed"},
  {id: 3, task: "Task 3", status: "inProgress"},
  {id: 4, task: "Task 4", status: "todo"},
  {id: 5, task: "Task 5", status: "completed"}
];

const todoList = document.querySelector("#todoList");

const taskRadioButtons = document.getElementsByName("task");

function displayTask(data){
    const filterTask = data === "All" ? tasks:  tasks.filter((task)=> task.status === data)
    const taskList = filterTask.map((task)=> `
    <li>
        <div>
            <p><strong>ID: </strong> ${task.id}</p>
            <p><strong>Task: </strong> ${task.task}</p>
            <p><strong>Status: </strong> ${task.status}</p>
        </div>
        <hr/>
    </li>
`);

todoList.innerHTML = taskList.join("");
}
displayTask("All")

taskRadioButtons.forEach((radioBtn)=>{
    radioBtn.addEventListener("change",()=>{
        displayTask(radioBtn.value)
    })
})
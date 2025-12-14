//add a new task to the task list
function addTask(tasks,task){
    tasks.push(task);
    console.log(`${task} has been added. But not saved.`);
}

//logs all the tasks to the console.
function listTasks(tasks){
    console.log("Current Task List:");
    tasks.forEach(item => {console.log(`- ${item}`)});
}
module.exports = {addTask, listTasks};
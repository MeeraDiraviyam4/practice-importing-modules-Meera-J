const fs = require('fs');

//saves new tasks to tasks.json file by appending them to the array.
function saveTasks(filePath,tasks){
    fs.writeFileSync(filePath, JSON.stringify(tasks,null,2), 'utf-8');
    console.log(`New tasks have been saved.`);
    } 

    //getting task list from tasks.json.  Using try catch in case task list is empty
    //or file cannot be found.  If empty app will progress and new tasks will be written using saveTasks
function loadTasks(filePath){
    try{
    const getList = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(getList);
    } catch (err){
        console.log("Failed to load existing tasks, or file is empty.");
        return [];
    }
}

module.exports = {saveTasks,loadTasks};
//module imports
const taskManager = require('./taskManager.js');
const fileHandler = require('./fileHandler.js');
const path = require('path');

//defining file path to task list
const filePath = path.join(process.cwd(), "tasks.json");

//loading and logging existing tasks
let tasks = fileHandler.loadTasks(filePath);
taskManager.listTasks(tasks);

//add new tasks to list
taskManager.addTask(tasks, "Feed the cats.");
taskManager.addTask(tasks, "Water the plants.");
taskManager.addTask(tasks, "Complete your Assignmet");
taskManager.listTasks(tasks);

//saving new tasks to file
fileHandler.saveTasks(filePath, tasks);
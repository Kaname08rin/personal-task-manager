// PERSONAL TASK MANAGER

const tasks = [
  {
    id: 2,
    title: "N1 lesson 1",
    description: "Japanese class N1",
    category: "Japanese Language",
    priority: "High",
    completed: true,
  },
  {
    id: 3,
    title: "N1 lesson 2",
    description: "Japanese class N1",
    category: "Japanese Language",
    priority: "Low",
    completed: false,
  },
  {
    id: 4,
    title: "N1 lesson 3",
    description: "Japanese class N1",
    category: "Japanese Language",
    priority: "Medium",
    completed: false,
  },
];

//display task and remind the urgent items

function displayTask(task) {
  console.log("Task: " + task.title);
  console.log("Priority: " + task.priority);
  console.log("Category: " + task.category);

  if (task.completed === true) {
    console.log("Status: Completed");
  } else {
    console.log("Status: Pending");
  }

  if (task.priority === "High") {
    console.log("Priority Level: Urgent");
  } else if (task.priority === "Medium") {
    console.log("Priority Level: Normal");
  } else {
    console.log("Priority Level: Low");
  }

  if (task.priority === "High" && task.completed === false) {
    console.log("Reminder: High priority task still pending");
  }

  if (task.priority === "High" || task.priority === "Medium") {
    console.log("This task needs attention");
  }

  if (!task.completed) {
    console.log("Reminder: This task is not completed.");
  }

  if (task.id > 3) {
    console.log("Task ID is greater than 3");
  }

  console.log("---------------------------");
}

const newTask = {
  id: 5,
  title: "N1 lesson 5",
  description: "Japanese class N1",
  category: "Japanese Language",
  priority: "Medium",
  completed: false,
};

tasks.push(newTask);

console.log("Total tasks: " + tasks.length);

tasks.forEach(function (task) {
  displayTask(task);
});

//pending tasks

const pendingTasks = tasks.filter(function (task) {
  return task.completed === false;
});

console.log("Pending tasks:");
pendingTasks.forEach(function (task) {
  displayTask(task);
});

//select a task
const selectedTask = tasks.find(function (task) {
  return task.id === 4;
});

console.log("Selected tasks:");
console.log(selectedTask);

// High-priority tasks
const highPriorityTasks = tasks.filter(function (task) {
  return task.priority === "High";
});

console.log("High-priority tasks");
highPriorityTasks.forEach(function (task) {
  displayTask(task);
});

// Completed tasks
const completedTasks = tasks.filter(function (task) {
  return task.completed === true;
});

console.log("Completed tasks:");
completedTasks.forEach(function (task) {
  displayTask(task);
});

// searchedTasks

const searchedTask = tasks.find(function (task) {
  return task.id === 1;
});

console.log("Searched task:");
console.log(searchedTask);

// get the titles

const taskTitles = tasks.map(function (task) {
  return task.title;
});

console.log("Task titles: ");
console.log(taskTitles);

// count completed tasks
const completedCount = tasks.reduce(function (total, task) {
  if (task.completed === true) {
    return total + 1;
  }
  return total;
}, 0);

console.log("Completed tasks: " + completedCount);

// count pending tasks
const pendingCount = tasks.reduce(function (total, task) {
  if (task.completed === false) {
    return total + 1;
  }

  return total;
}, 0);

console.log("Pending tasks: " + pendingCount);

// get each task's priority
const taskPriority = tasks.map(function (task) {
  return task.priority;
});

console.log("Task priority: ");
console.log(taskPriority);

// count the number of high priority
const highPriorityCount = tasks.reduce(function (total, task) {
  if (task.priority === "High") {
    return total + 1;
  }

  return total;
}, 0);

console.log("High Priority: " + highPriorityCount);

// Count all available tasks
const availableTaskCount = tasks.reduce(function (total, task) {
  return total + 1;
}, 0);

console.log("Available tasks: " + availableTaskCount);

// Confirm that the original tasks array has no changes
tasks.forEach(function (task) {
  displayTask(task);
});

// Check the High-priority tasks
const hasHighPriority = tasks.some(function (task) {
  return task.priority === "High";
});

console.log("Has high priority task: " + hasHighPriority);

// Check whether all tasks are completed
const allCompleted = tasks.every(function (task) {
  return task.completed === true;
});

console.log("Are all tasks completed? " + allCompleted);

// Check if there are pending tasks
const hasPendingTasks = tasks.some(function (task) {
  return task.completed === false;
});

console.log("Are there pending tasks? " + hasPendingTasks);

// Check if all tasks have category
const allHaveCategory = tasks.every(function (task) {
  return task.category !== "";
});

console.log("Do all tasks have a category? " + allHaveCategory);

//Check if one task has Medium priority
const mediumPriority = tasks.some(function (task) {
  return task.priority === "Medium";
});

console.log("Is there one task with Medium priority? " + mediumPriority);

//Check whether all tasks have priority set to "High", "Medium", or "Low".
const allPrioritySet = tasks.every(function (task) {
  return (
    task.priority === "High" ||
    task.priority === "Medium" ||
    task.priority === "Low"
  );
});

console.log(
  "Are all tasks priority already set to High, Medium or Low? " +
    allPrioritySet,
);

//sort tasks by ID (ascending)

tasks.sort(function (a, b) {
  return a.id - b.id;
});

tasks.forEach(function (task) {
  console.log(task.id + " - " + task.title);
});

// sort tasks by ID (descending)

tasks.sort(function (a, b) {
  return b.id - a.id;
});

tasks.forEach(function (task) {
  console.log(task.id + " - " + task.title);
});

// sort tasks alphabetically by title

tasks.sort(function (a, b) {
  return a.title.localeCompare(b.title);
});

tasks.forEach(function (task) {
  console.log(task.title);
});

//reverse the task order

tasks.reverse();

tasks.forEach(function (task) {
  console.log(task.id + " - " + task.title);
});

const priorities = ["High", "Medium", "Low"];

console.log(priorities.includes("High"));
console.log(priorities.includes("Urgent"));

console.log(priorities.indexOf("Medium"));
console.log(priorities.indexOf("Low"));
console.log(priorities.indexOf("Urgent"));

// connected to task.map()
console.log(taskTitles.includes("N1 lesson 3"));
console.log(taskTitles.includes("N1 lesson 10"));

console.log(taskTitles.indexOf("N1 lesson 5"));
console.log(taskTitles.indexOf("N1 lesson 10"));

const validCategories = ["Programming", "Japanese Language", "Personal"];

console.log(validCategories.includes("Japanese Language")); //case sensitive
console.log(validCategories.includes("Work"));
console.log(validCategories.indexOf("Personal"));
console.log(validCategories.indexOf("Work"));

const tasksNew = tasks.slice(1, 3);
console.log(tasksNew);
console.log(tasks);

const tasks1 = tasks.slice();

const tasks1Remove = tasks1.splice(1, 1);
console.log("--------------------------------\n");
console.log(tasks1Remove);
console.log("--------------------------------\n");
console.log(tasks1);

const tasks2 = tasks.slice();

const newTasks2Item = {
  id: 6,
  title: "N1 lesson 6",
  description: "Japanese class N6",
  category: "Japanese Language",
  priority: "Low",
  completed: false,
};

tasks2.splice(1, 0, newTasks2Item);
console.log("--------------------------------\n");
console.log(newTasks2Item);
console.log("--------------------------------\n");
console.log(tasks2);

const tasks3 = tasks.slice();

tasks3.splice(1, 1, newTasks2Item);
console.log(tasks3);

//more slice and splice

const firstTasks = tasks.slice(0, 2);
console.log(firstTasks);
console.log("--------------------------------\n");

const lastTasks = tasks.slice(2, 4);
console.log(lastTasks);
console.log("--------------------------------\n");

const tasks4 = tasks.slice();

tasks4.splice(0, 1);
console.log(tasks4);
console.log("--------------------------------\n");
console.log(tasks);

const tasks5 = tasks.slice();
tasks5.splice(4, 0, newTasks2Item);
console.log(tasks5);

// concat and spread operator

const programmingTasks = ["Learn JavaScript", "Practice Node.js"];
const personalTasks = ["Cleanroom", "Buy groceries"];

const allTasks = programmingTasks.concat(personalTasks);
console.log(allTasks);
console.log(programmingTasks);
console.log(personalTasks);

const newAllTasks = [...programmingTasks, ...personalTasks];
console.log(newAllTasks);

const japaneseTasks = ["Review vocabulary", "Practice grammar"];
const allTasks2 = newAllTasks.concat(japaneseTasks);
console.log(allTasks2);
console.log(japaneseTasks);

//
const workTasks = ["Create Flowchart", "Submit DTR"];
const studyTasks = ["Complete Lesson 12", "Mimo for Today"];
const homeTasks = ["Wash Dishes", "Fold clothes"];

const dashboardTasks = [...workTasks, ...studyTasks, ...homeTasks];
console.log(dashboardTasks);
console.log(workTasks);
console.log(studyTasks);
console.log(homeTasks);

// toLowerCase() and toUpperCase()

const taskTitle = "Complete JavaScript Lesson";
console.log(taskTitle);
console.log(taskTitle.toLowerCase());
console.log(taskTitle.toUpperCase());

const searchInput = " Node.js ";
console.log(searchInput);
console.log(searchInput.trim());

const taskTitle1 = "Learn JavaScript and Node.js";
console.log(taskTitle1.includes("JavaScript"));
console.log(taskTitle1.includes("Python"));
console.log(taskTitle1.includes("javascript"));

const taskTitle2 = "LearnJavaScript";
const searchText = "JAVA";
console.log(taskTitle2.toLowerCase().includes(searchText.toLowerCase()));

const taskTitle3 = "Practice JavaScript Array Methods";
const searchInput1 = " javascript ";
const trimSearchInput = searchInput1.trim();
const lowerSearchInput = trimSearchInput.toLowerCase();
const lowerTaskTitle = taskTitle3.toLowerCase();
console.log(lowerTaskTitle.includes(lowerSearchInput));
console.log(lowerSearchInput);
console.log(taskTitle3);
console.log(searchInput1);

//replace(), replaceAll(),startWith(),endWith()

const taskTitle4 = "Learn JavaScript";
const updatedTaskTitle4 = taskTitle4.replace("JavaScript", "Node.js");
console.log(taskTitle4);
console.log(updatedTaskTitle4);

const taskDescription =
  "Study JavaScript, practice JavaScript, and review JavaScript";
const updatedTaskDescription = taskDescription.replaceAll(
  "JavaScript",
  "Node.js",
);
console.log(updatedTaskDescription);
console.log(taskDescription);

const category = "Programming";
console.log(category.startsWith("Pro"));
console.log(category.startsWith("pro"));

const fileName = "personal-task-manager.js";
console.log(fileName.endsWith(".js"));
console.log(fileName.endsWith(".html"));

const taskDescription2 = "Practice JavaScript every day";
const updatedTaskDescription2 = taskDescription2.replace(
  "JavaScript",
  "Node.js",
);
const reminder = "review task, review task, review task";
const updatedReminder = reminder.replaceAll("review", "complete");

const category2 = "Programming";
console.log(category2.startsWith("Pro"));
const fileName2 = "tasks.json";
console.log(fileName2.endsWith(".json"));

console.log(taskDescription2);
console.log(updatedTaskDescription2);
console.log(reminder);
console.log(updatedReminder);

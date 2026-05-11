const fs = require('fs');
const { Command } = require('commander');
const program = new Command();
const path = require("path");
const filepath = path.join(__dirname,"todos.json");
if(!fs.existsSync("todos.json")){
    fs.writeFileSync(filepath, JSON.stringify([]));
}
function readTodos() {
  const data = fs.readFileSync(filepath, 'utf-8');
  return JSON.parse(data);
}
function writeTodos(todos) {
  fs.writeFileSync(filepath, JSON.stringify(todos, null, 2));
}
program
  .name('todo-cli')
  .description('CLI to do file based tasks')
  .version('0.8.0');

program.command('add <task>')
  .description('Count the number of lines in a file')
  .action((task) => {
    const todo = readTodos();
    const ob = {id:Date.now(), task, done:false};
    todo.push(ob);
    writeTodos(todo);
    console.log("added '${task}'");
  });
program
  .command('delete <id>')
  .description('Delete a todo by ID')
  .action((id) => {
    let todos = readTodos();
    const newTodos = todos.filter(todo => todo.id !== parseInt(id));
    if (todos.length === newTodos.length) {
      console.log('⚠️ No todo found with that ID.');
    } else {
      writeTodos(newTodos);
      console.log('🗑️ Todo deleted successfully.');
    }
  });
program
  .command('done <id>')
  .description('Mark a todo as done')
  .action((id) => {
    const todos = readTodos();
    const todo = todos.find(t => t.id === parseInt(id));
    if (!todo) {
      console.log('⚠️ No todo found with that ID.');
      return;
    }
    todo.done = true;
    writeTodos(todos);
    console.log(`🎉 Marked as done: "${todo.task}"`);
  });
program.parse(process.argv);
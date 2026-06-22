const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

let todos = [
  { id: 1, text: "Learn Node.js" },
  { id: 2, text: "Build a Todo App" }
];

function renderPage() {
  const todoItems = todos
    .map(
      todo => `
      <li>
        ${todo.text}
        <form action="/delete/${todo.id}" method="POST" style="display:inline;">
          <button type="submit">Delete</button>
        </form>
      </li>
    `
    )
    .join("");

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <title>Todo App</title>
    <style>
      body {
        font-family: Arial, sans-serif;
        max-width: 600px;
        margin: 40px auto;
      }
      input {
        padding: 8px;
        width: 70%;
      }
      button {
        padding: 8px 12px;
      }
      li {
        margin: 10px 0;
      }
    </style>
  </head>
  <body>
    <h1>Todo Pranav Waghmare Application</h1>

    <form action="/add" method="POST">
      <input
        type="text"
        name="todo"
        placeholder="Enter a todo"
        required
      />
      <button type="submit">Add</button>
    </form>

    <ul>
      ${todoItems}
    </ul>
  </body>
  </html>
  `;
}

app.get("/", (req, res) => {
  res.send(renderPage());
});

app.post("/add", (req, res) => {
  const text = req.body.todo?.trim();

  if (text) {
    todos.push({
      id: Date.now(),
      text
    });
  }

  res.redirect("/");
});

app.post("/delete/:id", (req, res) => {
  const id = Number(req.params.id);

  todos = todos.filter(todo => todo.id !== id);

  res.redirect("/");
});

app.get("/health", (req, res) => {
  res.json({
    status: "UP",
    uptime: process.uptime(),
    node: process.version,
    memory: process.memoryUsage(),
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Todo app running on http://localhost:${PORT}`);
});

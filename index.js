const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5005;

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("OK");
});

let users = [];

app.post("/api/register", (req, res) => {
  console.log("Регистрация:", req.body);
  const { login, password, firstName, lastName } = req.body;
  if (!login || !password) {
    return res.status(400).json({ error: "Логин и пароль обязательны" });
  }
  if (users.find((u) => u.login === login)) {
    return res.status(400).json({ error: "Логин занят" });
  }
  const newUser = {
    id: Date.now(),
    login,
    password,
    firstName: firstName || "",
    lastName: lastName || "",
  };
  users.push(newUser);
  res.json({ message: "OK", userId: newUser.id });
});

app.post("/api/login", (req, res) => {
  const { login, password } = req.body;
  const user = users.find((u) => u.login === login && u.password === password);
  if (!user) {
    return res.status(401).json({ error: "Неверный логин или пароль" });
  }
  res.json({ message: "OK", userId: user.id, firstName: user.firstName });
});

app.get("/api/user/:id", (req, res) => {
  const user = users.find((u) => u.id == req.params.id);
  if (!user) return res.status(404).json({ error: "Не найден" });
  res.json({ firstName: user.firstName, lastName: user.lastName });
});

app.listen(PORT, () => {
  console.log(`✅ Сервер запущен на http://localhost:${PORT}`);
  console.log(`   Регистрация: POST http://localhost:${PORT}/api/register`);
});

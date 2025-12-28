const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Render backend işləyir 🚀");
});

app.post("/users", (req, res) => {
  res.json({
    message: "POST işləyir",
    body: req.body
  });
});

app.put("/users/:id", (req, res) => {
  res.json({
    message: "PUT işləyir",
    id: req.params.id,
    body: req.body
  });
});

app.delete("/users/:id", (req, res) => {
  res.json({
    message: "DELETE işləyir",
    id: req.params.id
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server işləyir:", PORT);
});

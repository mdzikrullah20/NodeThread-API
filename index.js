const express = require("express");

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "NodeThread API is running!"
  });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
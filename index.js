const express = require("express");

const app = express();
app.get("/", (req, res) => {
  res.send("working now");
  res.end();
});
app.listen(4000, () => {
  console.log("working now");
});

const express = require("express");
const cors = require("cors");
const data = require("./data.json");

const app = express();

app.use(cors());
app.use(express.static("public"));

app.get("/search/pincode/:code", (req, res) => {
  const result = data.find(item => item.pincode == req.params.code);

  if (result) {
    res.json(result);
  } else {
    res.json({ message: "No area found" });
  }
});

app.get("/search/area/:name", (req, res) => {
  const result = data.find(item =>
    item.area.toLowerCase() === req.params.name.toLowerCase()
  );

  if (result) {
    res.json(result);
  } else {
    res.json({ message: "No pincode found" });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
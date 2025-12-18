const express = require("express");
const mongoose = require("mongoose");
const route = require("./routes/route");
const app = express();
const path = require("path");

// DB Connection
mongoose
  .connect(
    "mongodb+srv://tomarbalram10005_db_user:Chutiya0751@balram.r4ycncz.mongodb.net/Blog-Management2"
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err, "DB Connection Failed"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/", route);

app.listen(3500, (err) =>
  err ? console.log(err) : console.log("Server is Running at Port 3500")
);

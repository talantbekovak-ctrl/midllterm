const mongoose = require("mongoose");
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send("Server работает")
})

async function start() {
    mongoose.connect("mongodb+srv://talantbekova_db:rfclk_1@cluster0.i6jumu1.mongodb.net/?appName=Cluster0")
    app.listen(5000, () => {
        console.log("Сервер запущен на порту 5000")
      })
}

start()


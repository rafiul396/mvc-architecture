const express = require("express")
const cors = require("cors")

const connectDB = require("./config/db") 
const userRoutes = require("./routes/user.routes")


const app = express();

app.use(cors())
app.use(express.json())

app.use("/api/users", userRoutes)

connectDB();

app.get("/", (req, res) => {
    res.send("My API is running")
})

module.exports = app;
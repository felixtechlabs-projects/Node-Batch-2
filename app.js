const express = require('express');
const cors = require('cors'); // cross origin resource sharing
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const todoRoute = require("./routes/todo.route");
const userRoute = require("./routes/user.route");
require('dotenv').config()

const app = express(); 
app.use(cors());
app.use(bodyParser.json());

mongoose.connect(process.env.MONGODB_CONNECTION_STRING)
.then(() => {
    console.log("Mongodb connected");
}).catch(error => { 
    console.log("error ", error);
})

app.use("/todo", todoRoute);
app.use("/user", userRoute);

module.exports = app;

/**
 * MVC: Model View Controller
 * Todo Application
 * 
 * todo collection: todo add, remove, update
 * 
 */
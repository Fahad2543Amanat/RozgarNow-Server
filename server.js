const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const colors = require('colors')
const morgan = require('morgan')
const connectDB = require('./Config/db')

//Dotenv
dotenv.config()

// Mongodb connection
connectDB();

//REST OBJECT
const app = express()

//middleware
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))


//Routes
app.use("/api/v1/auth", require("./Routes/UserRoutes"));


//post jobs
app.use("/api/v1/jobs", require("./Routes/JobRoutes"));
//Ports
const PORT = process.env.PORT || 8080

//Listen
app.listen(PORT,()=>{
    console.log(`Server is runig ${PORT}` .bgCyan.bgBlue)  
})
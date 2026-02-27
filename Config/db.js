const mongoose = require('mongoose')
const coloes = require('colors')

const connectDB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log(`Connected to the Database ${mongoose.connection.host}`.bgGreen.white)
    } catch (error) {
        console.log(`error in connection DB of RozgarNow! ${error} `.bgRed.white)
    }
}

module.exports = connectDB;
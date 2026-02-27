const express = require('express')
const { registerController, loginController } = require('../Controllers/UserController')


//router object
const router = express.Router()


//routes
// Register || Post
router.post('/register', registerController)


//Login || Post
router.post('/login', loginController)

//Login || Post
// router.post('/jobpost',)

//exports
module.exports = router
const express = require('express')
const authController = require('../controllers/auth-controller')

const authRouter = express.Router()

authRouter.get('/register', authController.register)
authRouter.get('/login', authController.login)

module.exports = authRouter
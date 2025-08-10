require('dotenv').config()
const express = require('express')
const usersRouter = require('./routes/users-router')
const authRouter = require('./routes/auth-router')

const app = express()

app.use(express.json())

app.use('/auth', authRouter)
app.use('/users', usersRouter)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Servidor iniciado em http://localhost:${PORT}/`))
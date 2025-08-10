const bcrypt = require('bcrypt')
const usersModel = require("../models/users-model")
const jwt = require('jsonwebtoken')

module.exports = {
  // POST /auth/register
  register: (req, res) => {
    const { username, email, password } = req.body

    if (
      typeof username !== 'string' ||
      typeof email !== 'string' ||
      typeof password !== 'string'
    )
      return res.status(400).json({ message: 'Credenciais inválidas!' })

    const userAlreadyExists = usersModel.getUserByEmail(email)
    if (userAlreadyExists) 
      return res.status(400).json({ message: 'Email já cadastrado!' })

    const newUser = usersModel.createUser(username, email, password)

    res.status(201).json({ ...newUser, password: undefined })
  },

  // POST /auth/login
  login: (req, res) => {
    const { email, password } = req.body

    if (
      typeof email !== 'string' ||
      typeof password !== 'string'
    )
      return res.status(400).json({ message: 'Credenciais inválidas!' })

    const user = usersModel.getUserByEmail(email)
    if (!user) 
      return res.status(404).json({ message: 'Usuário não encontrado!' })

    if (!bcrypt.compareSync(password, user.password))
      return res.status(401).json({ message: 'Credenciais inválidas!' })

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_KEY, { expiresIn: '1d' })

    res.json({ token })
  }
}
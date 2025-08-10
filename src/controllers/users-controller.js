const usersModel = require("../models/users-model")

module.exports = {
  // GET /users
  index: (req, res) => {
    res.json(usersModel.getAllUsers())
  },

  // GET /users/:id
  show: (req, res) => {
    const { id } = req.params
    const user = usersModel.getUserById(id)
    res.json(user)
  },

  // POST /users/addBalance
  addBalance: (req, res) => {
    const { value } = req.body
    const user = req.user
    if (typeof value !== 'number' || value < 0) 
      return res.status(400).json({ message: 'Valor inválido!' })

    const alteredUser = usersModel.addBalance(user, value)
    res.json(alteredUser)
  },

  // POST /users/:paidUserId/payment
  payUser: (req, res) => {
    const { paidUserId } = req.params
    const { value } = req.body
    const user = req.user
    if (typeof value !== 'number' || value <= 0) 
      return res.status(400).json({ message: 'Valor inválido!' })

    if (user.balance < value) 
      return res.status(400).json({ message: 'Saldo insuficiente!' })

    const paidUser = usersModel.getUserById(paidUserId)
    if (!paidUser) 
      return res.status(404).json({ message: 'Usuário não encontrado!' })

    const newTransaction = usersModel.makeNewTransaction(user, paidUser, value)
    res.json(newTransaction)
  },

  // POST /users/makeLoan
  makeLoan: (req, res) => {
    const { value } = req.body
    const user = req.user

    if (typeof value !== 'number' || value < 0) 
      return res.status(400).json({ message: 'Valor inválido!' })

    const newLoan = usersModel.makeNewLoan(user, value)
    return res.status(201).json(newLoan)
  },

  // POST /users/:loanId/PayLoan
  payLoan: (req, res) => {
    const { loanId } = req.params
    const user = req.user

    const paidLoan = usersModel.payLoan(user, loanId)
    return res.json(paidLoan)
  }
}
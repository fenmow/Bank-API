const uuid = require('uuid').v4
const bcrypt = require('bcrypt')

const users = [
  { id: '1', username: 'lucas', email: 'lucas@email.com', password: '123456', balance: 0, transactions: [], loans: [] },
  { id: '2', username: 'john', email: 'john@email.com', password: '111', balance: 0, transactions: [], loans: [] }
]

module.exports = {
  getAllUsers: () => users,

  getUserById: (id) => users.find(user => user.id === id),

  getUserByEmail: (email) => users.find(user => user.email === email),

  getUserByName: (username) => users.find(user => user.username === username),

  createUser: (username, email, password) => {
    const newUser = {
      id: uuid(),
      username,
      email,
      password: bcrypt.hashSync(password, 10),
      balance: 0,
      transactions: [],
      loans: []
    }

    users.push(newUser)
    return newUser
  },

  makeNewTransaction: (user, paidUser, value) => {
    const newTransaction = {
      from: user.username,
      to: paidUser.username,
      value: value,
      date: new Date()
    }
    user.transactions.push(newTransaction)
    paidUser.transactions.push(newTransaction)
    user.balance -= value
    paidUser.balance += value
    return newTransaction
  },

  makeNewLoan: (user, value) => {
    const today = new Date()
    const limitDate = new Date()
    limitDate.setDate(today.getDate() + 31)

    const newLoan = {
      id: uuid(),
      value: value,
      date: new Date(),
      limitDate: limitDate,
      isLate: false,
      tax: 0,
      isPaid: false
    }

    user.loans.push(newLoan)
    user.balance += value
    return newLoan
  },

  payLoan: (user, loanId) => {
    const loan = user.loans.find(loan => loan.id === loanId)
    if (!loan || loan.isPaid) return null

    if (user.balance < loan.value) throw new Error('Saldo insuficiente!')

    const today = new Date()
    const limitDate = new Date(loan.limitDate)
    loan.isLate = today > limitDate
    if (loan.isLate) loan.tax += ((loan.value * 20)/100)
    user.balance -= loan.value+loan.tax
    loan.isPaid = true

    return loan
  },

  addBalance: (user, newBalance) => {
    user.balance += newBalance
    return user
  }
}
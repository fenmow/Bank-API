const express = require('express')
const usersController = require('../controllers/users-controller')
const { ensureAuth } = require('../middlewares/auth-middleware')

const usersRouter = express.Router()

usersRouter.get('/', usersController.index)
usersRouter.get('/:id', usersController.show)

usersRouter.post('/addBalance', ensureAuth, usersController.addBalance)
usersRouter.post('/:paidUserId/payment', ensureAuth, usersController.payUser)
usersRouter.post('/makeLoan', ensureAuth, usersController.makeLoan)
usersRouter.post('/:loanId/PayLoan', ensureAuth, usersController.payLoan)

module.exports = usersRouter
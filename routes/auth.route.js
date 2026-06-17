const express = require('express')
const {home, register, login, users, myProfile, updateUser, deleteUser, requestPassWordReset, resetPassword} = require('../controller/auth.controller')
const router = express.Router()
const {auth, adminOnly} = require('../middleware/auth.middleware')

router.get('/', home)
router.post('/register', register)
router.post('/login', login)
router.get('/users', auth, adminOnly, users)
router.get('/user', auth, myProfile)
router.patch('/update/:id', updateUser)
router.delete('/deleteUser/:id', deleteUser)
router.post('/request-password-reset', requestPassWordReset)
router.post('/reset-password', resetPassword)

module.exports = router

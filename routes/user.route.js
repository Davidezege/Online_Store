const router = require('express').Router();

const {auth} = require('../middleware/auth.middleware')
const {requestAccountDeletion, verifyAccountDeletion} = require('../controller/user.controller');


router.post('/delete-account/request', auth, requestAccountDeletion)
router.post('/delete-account/verify', auth, verifyAccountDeletion)

module.exports = router

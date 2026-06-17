const { auth } = require('../middleware/auth.middleware');

const router = require('express').Router();
const{ placeOrder, confirmOrder, getOrders } = require('../controller/order.controller')


router.post("/place-order", auth, placeOrder)
router.get('/confirm-order', confirmOrder)
router.get('/get-orders', getOrders)

module.exports = router
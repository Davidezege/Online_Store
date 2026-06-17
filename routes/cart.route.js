const router = require('express').Router();
const {auth} = require('../middleware/auth.middleware');
const {addToCart, viewCart, deleteCart, clearCart} = require('../controller/cart.controller');

router.post("/add-cart", auth, addToCart);
router.get('/view-cart', auth, viewCart);
router.delete('/delete-cart/:id', auth, deleteCart);
router.delete('/clear-cart/:id', auth, clearCart)

module.exports = router;
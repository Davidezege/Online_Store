const cartService = require('../service/cart.service')

const addToCart = async (req, res) => {
    try {
        const userId = req.user.id;

        const {productId, quantity} = req.body

        const cart = await cartService.addToCart(userId, productId, quantity);

        res.status(201).json({message: "Product added to cart successfully", cart})
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

const viewCart = async (req, res) => {
    try {
        const userId = req.user.id;

        const cartItems = await cartService.viewCart(userId);

        res.status(200).json({message: "Cart fetched Successfully.", cartItems})

    } catch (error) {
        res.status(error.status || 500).json({message: error.message || "Server Error"});
    }
}

const deleteCart = async (req, res) => {
    try {
        const cartId = req.params.id;

        await cartService.deleteCart(cartId);

        res.status(200).json({
            message: 'Cart Deleted Successfully',
        })
    } catch (error) {
        res.status(error.status || 500).json({message: error.message || "Server Error"});
    }
}

const clearCart = async (req, res) => {
    try {
        const userId = req.params.id;

        await cartService.clearCart(userId);

        res.status(200).json({message: "Cart deleted Successfully"});
    } catch (error) {
        res.status(error.status || 500).json({message: error.message || "Server Error"});
    }
}

module.exports = {addToCart, viewCart, deleteCart, clearCart}
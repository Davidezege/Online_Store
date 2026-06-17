const Cart = require('../models/cart.model')
const Product = require('../models/product.model')
const User = require('../models/user.model')

const addToCart = async (userId, productId, quantity) => {

    try {
        const user = await User.findById(userId);

        if(!user) {
            throw new Error("User not found")
        }

        const product = await Product.findById(productId);

        if(!product) {
            throw new Error("Product not found")
        }

        if(product.inStock < quantity) {
            throw new Error(`Only ${product.inStock} items in stock`)
        }

        let cartItem = await Cart.findOne({userId, product})

        if(cartItem) {
            cartItem.quantity += quantity;
        } else {
            cartItem = new Cart({userId, productId, quantity})
        }

        await cartItem.save();
        return cartItem;
    } catch (error) {
        throw new Error(error.message || "Server error")
    }
}

const viewCart = async (userId) => {
    
    try {
        const cartItems = await Cart.find({userId}).populate('productId');
    
        if(cartItems.length === 0) {
            const err = new Error("EMPTY CART")
            err.status = 404;
            throw err;
        }
    
        let totalAmount = 0;
    
        cartItems.forEach(item => {
            totalAmount += item.productId.price * item.quantity;
        })
    
        return {cartItems, totalAmount}
    
    } catch (error) {
        const err = new Error(error.message || "Server Error")
        err.status = error.status;
        throw err;
    }

}

const deleteCart = async (cartId) => {
    try {
        const cartItems = await Cart.findById(cartId)

        if(!cartItems) {
            throw new Error('Error Deleting Cart Item');
        }

        await Cart.findByIdAndDelete(cartId);
    } catch (error) {
        const err = new Error(error.message || "Server Error")
        err.status = error.status;
        throw err;
    }
}

const clearCart = async (userId) => {
    try {
        await Cart.findOneAndDelete({userId});
    } catch (error) {
        const err = new Error(error.message || "Server Error")
        err.status = error.status;
        throw err;
    }
}

module.exports = {addToCart, viewCart, deleteCart, clearCart}
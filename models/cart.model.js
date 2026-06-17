const mongoose = require("mongoose")
const Schema = mongoose.Schema;

const cartSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        require: true,
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        require: true,
    },
    quantity: {
        type: Number,
        require: true,
        default: 1,
    }
}, {timestamps: true})

module.exports = mongoose.model('Cart', cartSchema)
const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required']
    },
    price: {
        type: Number,
        required: [true, 'Product price is required']
    },
    description: {
        type: String,
        required: [true, 'Product description is Required']
    },
    category: {
        type: String,
        required: [true, 'Product category is required']
    },
    inStock: {
        type: Number,
        required: [true, 'Product count in stock is required']
    },
    image: {
        type: String,
        required: [true, 'Product Image is required']
    }
}, {timestamps: true})

module.exports = mongoose.model("Product", productSchema);
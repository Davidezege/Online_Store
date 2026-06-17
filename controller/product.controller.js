const productService = require('../service/product.service')

const createProduct = async(req, res) => {
    try {
        const {name, price, description, category, inStock} = req.body;

        if(!name || !price || !description || !category || !inStock) return res.status(400).json({message: 'All fields are required'});

        const image = req.file.buffer // get image buffer from multer middleware

        const product = await productService.createProduct({name, price, description, category, inStock, image})
        // console.log(product)
        res.status(201).json({message: "Product is Created", product});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Server error"})
    }
}

const getAllproducts = async(req, res) => {
    try{
        const products = await productService.getAllProducts()

        return res.status(200).json({
            message: "Products Retrieved Succcessfully",
            products,
        })
    } catch(error) {
        res.status(error.status || 500).json({error: error.message});
    }
}

const getSingleProduct = async(req, res) => {
    try {
        const productId = req.params.id;

        const product = await productService.getSingleProduct(productId);

        res.status(200).json({
            message: "Product details retrieved Successfully",
            details: product
        })
    } catch (error) {
        console.log(error);
        return res.status(error.status || 500).json({
            message: error.message
        })
    }
}

const updateProduct = async(req, res) => {
    try {
        const productId = req.params.id;
        const updatedData = req.body;

        const updatedProduct = await productService.updateProduct(productId, updatedData);

        return res.status(200).json({
            message: "Product Updated Successfully",
            product_details: updatedProduct
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message: "Internal Server Error",
            details: error.message
        })
    }
}

const searchProduct = async(req, res) => {
    const {name, category} = req.query

    console.log(`the name is ${name}`)

    try{
        const products = await productService.searchProduct(name, category);

        return res.status(200).json({
            message: "Products Searched successfully",
            products,
        })
    } catch(error) {
        console.log(error)
        return res.status(500).json({
            message: error.message || "Server Error",
        })
    }
}

module.exports = {createProduct, getAllproducts, getSingleProduct, updateProduct, searchProduct}
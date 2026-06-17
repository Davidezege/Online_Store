const { auth, adminOnly } = require('../middleware/auth.middleware')
const {createProduct, getAllproducts, getSingleProduct, updateProduct, searchProduct} = require('../controller/product.controller')

const router = require('express').Router();
const upload = require('../middleware/cloudinary.middleware');


router.post("/create-product", auth, adminOnly, upload.single('image'), createProduct)
router.get("/all-products", getAllproducts)
router.get("/get-product/:id", getSingleProduct)
router.patch("/update-product/:id", auth, adminOnly, upload.single('image'), updateProduct)
router.get("/search", searchProduct)


module.exports = router
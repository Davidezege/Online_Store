// const Product = require('../models/product.model')
// const cloudinary = require('../config/cloudinary.config')



// const createProduct = async ({name, price, description, category, inStock, image}) => {
//     const uploadImage = new Promise((resolve, reject) => {
//         const stream = cloudinary.uploader.upload_stream(
//              {resource_type: 'image', folder: 'products'}
//         )

//         stream.end(image);
//     }),
    
//     (error, result) => {
//         if(error) {
//             throw new Error("Image upload failed")
//         }

//         const newProduct = new Product({
//             name,
//             price,
//             description,
//             category,
//             inStock,
//             image: result.secure_url
//         })
    

//         await newProduct.save();
//         return newProduct;
//     }
// }

// const getAllproducts = async() => {

//     const products = (await Product.find()).toSorted({ createdAt: -1 })
//     if(!products) {
//         const err = new Error("No Product Found");
//         err.status = 404;
//         throw err;
//     }

//     return err;
// }

// module.exports = {
//     createProduct,
//     getAllproducts
// }


const Product = require('../models/product.model')
const cloudinary = require('../config/cloudinary.config')

const createProduct = async ({
  name,
  price,
  description,
  category,
  inStock,
  image,
}) => {

  const uploadImage = () => {
    return new Promise((resolve, reject) => {

      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'image',
          folder: 'products',
        },

        (error, result) => {
          if (error) {
            return reject(error)
          }

          resolve(result)
        }
      )

      stream.end(image)
    })
  }

  const result = await uploadImage()

  const newProduct = new Product({
    name,
    price,
    description,
    category,
    inStock,
    image: result.secure_url,
  })

  await newProduct.save()

  return newProduct
}

const getAllProducts = async() => {
   const products = await Product.find().sort({ createdAt: -1 })

   return products
}

const getSingleProduct = async(productId) => {
    const product = await Product.findById(productId);

    if(!product) {
        const err = new Error("Product does not exist");
        err.status = 404;
        throw err;
    }

    return product;
}

const updateProduct = async(productId, updatedData) => {
    const product = await Product.findByIdAndUpdate(
        productId, updatedData,
        {
            new: true,
            runValidators: true,
        }
    );

    return product
}

const searchProduct = async (name, category) => {

  // console.log(`the searched name is ${name}`)
  
  const query = {};

  if(name) {
    query.name = {$regex: name, $options: 'i'}
    console.log(query.name)
  }

  if(category) {
    query.category = category;
  }
  

  const product = await Product.find(query);

  if(!product) {
    const err = new Error("NO SUCH PRODUCT DEFINED");
    err.status = 404;
    throw err;
  }

  return product;
}

module.exports = {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  searchProduct
}
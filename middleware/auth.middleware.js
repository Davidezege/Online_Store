const User = require('../models/user.model')
const jwt = require('jsonwebtoken')
const JWT_SECRETE = process.env.JWT_SECRETE
const dotenv = require('dotenv')

dotenv.config()

//  middleware to validate token
const auth = async (req, res, next) => {
    const token = req.header("Authorization")?.split(" ")[1];

    if(!token) {
        return res.status(401).json({message: "Access denied, authorization token was not provided"})
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRETE);
        req.user = await User.findById(decoded.userId).select('-password')

        if(!req.user)
            return res.status(401).json({message: "User not found"})
        
        next()

    }   catch (error) {
        // console.log(error)
        res.status(401).json({message: error.message})
    }
}

const adminOnly = async (req, res, next) => {
    try {
        if(req.user.role !== "admin") {
            return res.status(403).json({error: "Access denied, only admin can access this route"})
        }
        next()
    } catch(error) {
        res.status(500).json({message: error.message})
    }
}

module.exports = {auth, adminOnly}

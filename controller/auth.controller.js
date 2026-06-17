const User = require('../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Token = require('../models/token.model')
const dotenv = require('dotenv')
const AuthService = require("../service/auth.service")

dotenv.config()

const JWT_SECRETE = process.env.JWT_SECRETE

const home = (req, res) => {
    res.json({message:'Welcome to my HomePage'})
}

const register = async (req, res) => {
    try {
        const {name, email, password, role} = req.body;

        if(!name || !email || !password) {
            return res.status(400).json({
                message: `Incomplete Credentials`
            })
        }

        const users = await AuthService.registerUser({name, email, password, role})

        res.status(201).json({
            message: 'User Registration Successful',
            name: users.name,
            email: users.email,
            id: users._id
        })

    } catch(error) {
        console.log(error)
        res.status(500).json({message: error.message})
    }
}

const login = async (req, res) => {
    try {
        const {email, password} = req.body;
         if (!email || !password) {
            return res.status(400).json({
                message: `Incomplete Credentials`
            })
        }
        
        const details = await AuthService.loginUser({email, password})

        if(!details) return res.status(401).json({message: 'UNAUTHORIZED ACCESS DENIED (Invalid Login Details)'})
        const user = details.user
        const token = details.token


        res.status(200).json({
            message: `LOGIN Successful`,
            data: {
                name: user.name,
                email: user.email,
                id: user._id
            },
            token
                })
    } catch (error) {
        // return res.
        return res.status(500).json({
            message: error.message
        })
    }
}

const users = async (req, res) => {
    try {
        const user = await User.find().select('-password');
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

const myProfile = async (req, res) => {
    try {
        const userId = req.user._id;

        console.log(`the user id is ${userId}`)
        
        const uniqueUser = await User.findById(userId).select('-password');

        if(!uniqueUser) {
            res.status(404).json({message: `user not found`});
        }
    
        res.status(200).json({
            message: `${uniqueUser._id}'s data collected Successfully`,
            data: uniqueUser
        })
    }   catch(err) {
        res.status(500).json({
            message: err.message
        })
    }
}

const updateUser = async (req, res) => {
        try {
        const {id} = req.params
        const {name, password} = req.body

        if(!name || !password) {
            res.status(400).json({message: 'Update failed due to Missing Credeentials'})
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const updatedUser = await User.findByIdAndUpdate(
            id,
            {
                name, password: hashedPassword
            },
            {new: true, runValidators: true}
        );
        // res.json({data: user})

        if(!updatedUser) {
            res.status(404).json({message: `user not found`});
        }

        res.status(200).json({
            message: `Profile update successful`,
            data: updatedUser
        })

    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

const deleteUser = async (req, res) => {
    try {
        const {id} = req.params
        const deleteUser = await User.findByIdAndDelete(id)
        if(!deleteUser) {
            res.status(404).json({message: 'User not found'})
        }
        res.status(200).json({message: 'User Deleted Successfully'})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

const requestPassWordReset = async (req, res) => {
    try {
        const {email} = req.body;

        if(!email) return res.status(400).json({message: "Email is required"});

        // await AuthService.requestPassWordReset(email);
        await AuthService.requestPasswordResets(email)
        res.status(200).json({message: "Password reset email sent"})
    } catch (error) {
        console.log(error)
        res.status(500).json({message: error.message})
    }
}

const resetPassword = async(req, res) => {
    try {
        const {email, code, newPassword} = req.body
        if(!email || !code || !newPassword) return res.status(400).json({message: "All fields are required"})

        await AuthService.resetPassword(email, code, newPassword)
        res.status(200).json({message: "Password reset successful"})
    } catch (error) {
        console.log(error)
        res.status(500).json({message: error.message})
    }
}


module.exports = {home, register, login, users, myProfile, updateUser, deleteUser, requestPassWordReset, resetPassword}
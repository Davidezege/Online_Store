const User = require('../models/user.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Token = require('../models/token.model')
const dotenv = require('dotenv')
const mailService = require('./mail.service')

dotenv.config()
const JWT_SECRETE = process.env.JWT_SECRETE

const registerUser = async ({name, email, password, role}) => {
        const existingUser = await User.findOne({email});
        if(existingUser) {
            throw new Error(`User with this email (${email}) already exists`)
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        })

        await user.save()
        const code = ('' + Math.floor(1000 + Math.random() * 9000))
        await Token.create({
            userId: user._id,
            code,
        })

        await mailService.sendVerificationEmail(email, name, code)

        return user
}

const loginUser = async ({email, password}) => {
    const user = await User.findOne({email})

    if(user) {
    const isMatch = await bcrypt.compare(password, user.password);

        if(isMatch) {
            // if(user.isVerified !== true) throw new Error("Verify your email to login");

        const token = await jwt.sign(
            {userId: user._id},
            JWT_SECRETE,
            {expiresIn: '1d'}
        )
            return {user, token}
        }   else {
            throw new Error('Incorrect Login Details')
        }
    }
}

const requestPasswordResets = async (email) => {
    const user = await User.findOne({email})
    if(!user) {
        throw new Error("User not found");
    }

    await Token.deleteMany({userId: user._id})

    const code = ('' + Math.floor(1000 + Math.random() * 9000))
    const hashedCode = await bcrypt.hash(code, 10)

    await Token.create(
        {
            userId: user._id,
            code: hashedCode
        }
    )

    await mailService.sendPasswordResetEmail(email, user.name, code)

    return;
}

const resetPassword = async (email, code, newPassword) => {
    const user = await User.findOne({email});
    const token = await Token.findOne({userId: user._id})

    if(!user || !token) {
        throw new Error("Error Receiving code")
    }
    
    const isCodeMatch = await bcrypt.compare(code, token.code)

    if(!isCodeMatch) {
        throw new Error("Code not Matched...");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10)
    user.password = hashedPassword;
    await user.save();
    await Token.deleteOne({userId: user._id});
    return;
}

module.exports = {registerUser, loginUser, requestPasswordResets, resetPassword}

// MOVE THE LOGIN, ALLUSERS AND THE REST TO THIS SERVICE 
// 
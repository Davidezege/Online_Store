const User = require('../models/user.model');
const Token = require('../models/token.model');
const mailService = require('./mail.service');
const bcrypt = require('bcrypt')

const requestAccountDeletion = async (userId) => {
    const user = await User.findById(userId).select('-password');

    if(!user) throw new Error("User not found")
    
    await Token.deleteMany({userId: user._id})

    const deleteToken = ("" + Math.floor(1000 + Math.random() * 9000))

    const hashedDeleToken = await bcrypt.hash(deleteToken, 10)

    await Token.create({
        userId: user._id,
        code: hashedDeleToken
    })

    await mailService.sendAccountDeletionEmail(user.email, user.name, deleteToken);

    return;
}

const ver_AccountDeletion = async (email, code) => {
    const user = await User.findOne({email});
    if(!user) throw new Error('User Not Found')
    
    const token = await Token.findOne({userId: user._id});
    if(!token) throw new Error('Token not Found')

    const codeMatch = await bcrypt.compare(code, token.code);
    
    if(!codeMatch) throw new Error("Invalid Code");
    return;
}

module.exports = {requestAccountDeletion, ver_AccountDeletion}
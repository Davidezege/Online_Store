const mongoose = require('mongoose')

const tokenSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: "User"
    },
    code: {
        type: String,
        require: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 600  // 10mins, Measured in Seconds
    }
})

module.exports = mongoose.model("Token", tokenSchema)
const mongoose = require("mongoose");


const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
    },
    verifiedUser: {
        type: Boolean,
        default: false
    },
    otpCode: {
        type: String,
        default: null
    }   
}, {timestamps: true})

module.exports = mongoose.model('User', UserSchema);
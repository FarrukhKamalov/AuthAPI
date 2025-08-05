const generateToken = require("../../utils/generateToken");
const sendEmailOTP = require("../../utils/nodemailer");
const userModel = require("../user/user.model");
const bcrypt = require("bcrypt");

const register = async (userData) => {
    const { email, password } = userData;

    if (!email || !password) {
        return {
            status: 409,
            message: "Email yoki Parol kiritilmadi.",
            data: {}
        }
    }

    const userExist = await userModel.findOne({ email });
    if (userExist) {
        return {
            status: 400,
            message: "Bunday foydalanuvchi tizimda mavjud.",
            data: {}
        }
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);


    const user = await userModel.create({
        email: email,
        password: passwordHash,
    })

    await sendEmailOTP(email)

    return {
        status: 201,
        message: "User Created",
        data: user
    }
}

const otpVerify = async (data) => {
    const { otpCode, email } = data;
    const user = await userModel.findOne({ email });
    if (otpCode == user.otpCode) {
        user.verifiedUser = true
        await user.save()
        return {
            status: 200,
            message: "OTP to`g`ri",
            data: {}
        }
    }

    return {
        status: 400,
        message: "OTP noto`g`ri",
        data: {}
    }
}

const login = async(data) => {
    const {email, password} = data;
    if(!email || !password) {
        return {
            status: 409,
            message: "Email yoki Parol kiritilmadi.",
            data: {}
        }
    }


    const userExist = await userModel.findOne({email});

    if(!userExist) {
        return {
            status: 404,
            message: "Foydalanuvchi topilmadi",
            data: {}
        }
    }

    const isMatchPassword = await bcrypt.compare(password, userExist.password);
    if(!isMatchPassword) {
        return{
            status: 400,
            message: "Parol noto`g`ri kiritilgan.",
            data: {}
        }
    }

    if(!userExist.verifiedUser){
        return {
            status: 400, 
            message: "Account tasdiqlanmagan",
            data: {}
        }
    }


    const token = generateToken(userExist);

    return {
        status: 200,
        message: "Userga token berildi",
        data: {
            token
        }
    }

    
}

module.exports = {
    register,
    otpVerify,
    login
}
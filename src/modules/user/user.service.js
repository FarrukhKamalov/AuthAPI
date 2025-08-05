const userModel = require("./user.model");



const getMe = async(data) => {
    const user = await userModel.findById(data);
    
    if(!user){
        return {
            status: 404,
            message: "Foydalanuvchi topilmadi",
            data: {}
        }
    }

    return {
        status: 200,
        message: "Foydalanuvchi topildi",
        data: user
    }
}



module.exports = {
getMe
}
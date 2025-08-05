const authService = require("./auth.service");

const register = async(req,res) => {
    try{
        const result = await authService.register(req.body);
        res.status(result.status).json({
            message: result.message,
            data: result.data,
        })
    }catch(error){
        res.status(500).json({
            message: error.message,
            data: {}
        })
    }
}

const otpVerify = async(req,res)=>{
    try{
        const result = await authService.otpVerify(req.body);
        res.status(result.status).json({
            message: result.message,
            data: result.data,
        })
    }catch(error) {
        res.status(500).json({
            message: error.message,
            data: {}
        })
    }
}

const login = async(req,res)=>{
    try{
        const result = await authService.login(req.body);
        res.status(result.status).json({
            message: result.message,
            data: result.data,
        })
    }catch(error){
        res.status(500).json({
            message: error.message,
            data: {}
        })
    }
}
module.exports = {
    register,
    otpVerify,
    login
}
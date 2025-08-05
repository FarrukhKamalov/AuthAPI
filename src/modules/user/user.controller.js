const userService = require("./user.service");


const getMe = async(req,res) => {
    try{
        const id = req.user.id;
        const result = await userService.getMe(id);
        
        res.status(result.status).json({
            message: result.message,
            data: result.data
        })
    }catch(error){
        res.status(500).json({
            message: "error: " + error.message,
            data: {}
        })
    }
}


module.exports = {
    getMe
}
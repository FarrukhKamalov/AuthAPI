require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./utils/connectDB");
const authRoutes = require("./modules/auth/auth.routes");
const userRoutes = require("./modules/user/user.routes");
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cors("*"));

const baseURL = '/api/v1';
app.use(`${baseURL}/auth`, authRoutes);
app.use(`${baseURL}/user`, userRoutes);

app.get("/health", (req,res)=>{
    res.status(200).json({
        message: "Hello world",
        data: {}
    })
})


const PORT = process.env.PORT || 4444;
app.listen(PORT, async()=>{
    await connectDB();
    console.log(`App listener PORT: ${PORT}`);
})
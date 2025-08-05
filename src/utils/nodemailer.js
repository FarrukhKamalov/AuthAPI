const nodemailer = require("nodemailer");
const emailTemplate = require("./email.template");
const userModel = require("../modules/user/user.model");

const sendEmailOTP = async (email) => {
    try {
        const otp = Math.floor(100000 + Math.random() * 900000); // 6 xonali OTP

        const transporter = nodemailer.createTransport({
            service: "gmail",
            port: 465,
            auth: {
                user: process.env.AUTH_EMAIL,
                pass: process.env.NODEMAILER_AUTH_PASS
            }
        });

        await transporter.sendMail({
            from: `"Kamalov.uz" <${process.env.AUTH_EMAIL}>`,
            to: email,
            subject: "Elektron pochtani tasdiqlash",
            html: emailTemplate(otp)
        });


        await userModel.findOneAndUpdate(
            { email },
            { $set: { otpCode: otp } }
        );

    } catch (error) {
        console.error("Email yuborishda xatolik:", error);
    }
};

module.exports = sendEmailOTP;
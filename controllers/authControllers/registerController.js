const { usersData } = require("../../models/users");
const bcrypt = require('bcrypt');
const { otpData } = require("../../models/otp");
const { sendEmailToUser } = require("../../utils/sendEmail");  

const register = async (req, res) => {
    try {
        const { firstName, lastName, username, password, email,phone } = req.body;
        if (!firstName || !lastName || !username || !password || !email || !phone) {
            return res.status(400).json({ message: "All fields are required" });
        }

        let checkEmail = email.split('@'); 
        if (!['gmail.com', 'yahoo.com', 'hotmail.com'].includes(checkEmail[1])) {
            return res.status(400).json({ message: "Email must be a Gmail address" });
        }

        const checkUser = await usersData.findOne({ $or: [{ username }, { email }] });
        if (checkUser) {
            return res.status(400).json({ message: "Username or email already exists" });
        }

        const hashedPassword  = await bcrypt.hash(password, 10);

        const newUser = new usersData({ 
            firstName,
            lastName,
            username,
            password: hashedPassword,
            email,
            phone
        });
        await newUser.save();

        const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
        const newOtp = new otpData({ 
            email,
            otpCode,
            createdAt: Date.now() 
        });
        await newOtp.save();

        sendEmailToUser(email, "Email Verification",`Your OTP code is ${otpCode}`);

        res.status(201).json({ message: "User registered successfully. Please verify your email with the OTP sent." });
    }catch (error) {
        res.status(500).json({ message: error.message });
    }

}

module.exports = { register };
const {usersData} = require("../../models/users")
const bcrypt = require("bcrypt");
const allUesrs = async (req, res) => {
    try {
        const { username , password } = req.body;
        const checkUser = await usersData.findOne({ username });
        if (!checkUser) {
            return res.status(404).json({ message: "User not found" });
        }
        const isMatch = await bcrypt.compare(password, checkUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const getUsers = await usersData.find();
        if(getUsers.length === 0){
            return res.json("users not found");
        }

        return res.status(200).json(getUsers);
        
    } catch (error) {
        return res.status(500).json({ message:error.message });
    }
    
}


module.exports = { allUesrs }
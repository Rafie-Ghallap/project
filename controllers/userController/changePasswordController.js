const { usersData } = require("../../models/users");
const bcrypt = require("bcrypt");
const changePassword = async (req, res) => {
    try {
        const { username, oldPassword, newPassword } = req.body;
        if (!username || !oldPassword || !newPassword) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const getUser = await usersData.findOne({ username });
        if (!getUser) {
            return res.status(404).json({ message: "User not found" });
        }

        const isMatch = await bcrypt.compare(oldPassword, getUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid old password" });
        }

        if(newPassword === oldPassword) {
            return res.status(400).json({ message: "New password must be different from the old password" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        getUser.password = hashedPassword;
        await getUser.save();

        return res.status(200).json({ message: "Password changed successfully" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { changePassword };
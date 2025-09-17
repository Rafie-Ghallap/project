const { usersData } = require("../../models/users");
const bcrypt = require("bcrypt");


const deleteUser = async (req, res) => {
  try {
     const { username , password } = req.body;
     if(!username || !password){
        return res.status(400).json({ message: "Username and password are required" });
     }

     const getUser = await usersData.findOne({ username });
     if (!getUser) {
        return res.status(404).json({ message: "User not found" })
     }
     const isMatch = await bcrypt.compare(password, getUser.password);
     if (!isMatch) {
        return res.status(400).json({ message: "Invalid password" });
     }
     await usersData.findOneAndDelete({ username });
    return res.status(200).json({message:"delete successfull"});
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
module.exports = { deleteUser };

const express = require("express");
const router = express.Router();

const { allUesrs } = require("../controllers/userController/allUsersController");
const { changePassword } = require("../controllers/userController/changePasswordController");
const { deleteUser } = require("../controllers/userController/deleteUserController");

router.get('/all-users',allUesrs);
router.put('/change-password',changePassword);
router.delete('/delete-user',deleteUser);


module.exports = router;

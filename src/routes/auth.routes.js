const {Router} = require("express")
const authController = require("../conyrollers/auth.controller")
const authRouter = Router()
/**
 * @route POST / api/auth/register
 * @access Public
 */
authRouter.post("/register",authController.registerUserController)




module.exports = authRouter


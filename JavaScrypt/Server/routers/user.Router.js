const Router = require("express");
const userController = require('../controllers/user.Controller');
const validator = require('../validators/user.validator');
const authenticate = require("../middlewares/auth.middleware");

const userRouter = new Router();

userRouter.post('/register', validator.register, userController.register);
userRouter.post('/login', validator.login, userController.login);
userRouter.post('/logout', userController.logout);

// Protected route to get current user
userRouter.get("/me", authenticate, userController.showCurrentUser);

module.exports = userRouter;
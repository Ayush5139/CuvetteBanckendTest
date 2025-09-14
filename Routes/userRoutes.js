const { reqisterUser, logIn } = require("../Controller/userController")

const route = require("express").Router()

route.post("/users/register",reqisterUser)
route.post("/users/login",logIn)

module.exports = route
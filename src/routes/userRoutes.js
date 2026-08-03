const express = require("express");
const Users = require("../models/users");
const jwt = require("jsonwebtoken");
const verifyToken = require("../utils/verifyToken");

const usersRoutes = express.Router();

usersRoutes.get("/users/:id", verifyToken, async(request, response) => {
    const id = request.params.orderId;
    const result = await Users.findOne({
        where: { id }
    });
    response.json(result);
});

usersRoutes.post("/users/login", async(request, response) => {
    try{
        const {email, password} = request.body;
        console.log(email);
        console.log(password);
        const user = await Users.findOne({where: {email: email}});
        console.log(user);
        if (!user) {
            return response.status(400).json({
            message: "User does not exist!", 
            type: "error"});
        }

        if (password !== user.password) {
            return response.status(400).json({
                message: "Incorrect Password",
                type: "error",
            });
        }
        const secretKey = process.env.JWT_SECRET_KEY;
        const options = {expiresIn: "1h"}

        const token = jwt.sign({
            id: user.id
        },
        secretKey,
        options
    )
        return response.status(200).json({
            message: "Login Successfully!",
            type: "success",
            id: user.id,
            token,
        })
    } catch (error) {
      response.status(500).json({
      message: "Login Failed!",
      type: "error",
    });
      }  
});
module.exports = usersRoutes;
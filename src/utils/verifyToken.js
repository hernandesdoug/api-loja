const jwt = require("jsonwebtoken");


function verifyToken (request, response, next) {
    const header = request.headers["authorization"]; 
    const token = header && header.split(" ")[1];

    if (!token){
        return response.status(401).json(
            {
                message: "Not provided Token!",
                type: "error",
            }
        )
    }
    const secretKey = process.env.JWT_SECRET_KEY;   
    jwt.verify(token, secretKey, (error, decoded) => {
        if (error) {
            return response.status(403).json(
            {
                message: "Expired Token!",
                type: "error",
            }
        )
        }
        request.user = decoded;
        next();
    })
}

module.exports = verifyToken;
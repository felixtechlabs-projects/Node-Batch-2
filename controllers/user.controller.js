const User = require("../models/user");
const bcryptjs = require("bcryptjs");
var jwt = require('jsonwebtoken');

/**
 * Signup:
 * 1) register -> add new user in DB
 * 2) check for already email present in DB
 * 3) yes => already registered please login
 * 4) no => password -> bcryptjs + save()
 */
exports.signup = async(req, res) => {
    try {
        // req.body parameters
        const {name, email, password} = req.body;
        const userRecord = await User.find({email});
       
        // check for email already present in DB
        if(userRecord.length != 0) {
            return res.status(200).json({
                message: "Already registered please login"
            })
        }

        //  no => password -> bcryptjs + save()
        const hashedPassword = await bcryptjs.hash(password, 10);
        await User.insertOne({
            name,
            email,
            password: hashedPassword
        })
        return res.status(200).json({
            message: "User registered successfully"
        })
    } catch(error) {
        console.log(error);
        return res.status(400).json({
            message: "Something went wrong"
        })
    }
}

/**
 * 1) got the email and password from frontend/postman
 * 2) check for email present in DB
 * 3) no => "Please register first"
 * 4) yes => 2) password match => compare
 * 5) no => "Authentication failed! password is not matching"
 * 6) yes => 3) send authtoken -> JWT
 */
exports.signin = async(req, res) => {
    try {
        const {email, password} = req.body;
        const userRecord = await User.findOne({email});
        console.log(userRecord);
        // check for email already present in DB
        if(userRecord == null) {
            return res.status(200).json({
                message: "Please register first"
            })
        }

        // password
        const matched = await bcryptjs.compare(password, userRecord.password);
        if(!matched) {
            return res.status(400).json({
                message: "Authentication failed! password is not matching"
            })
        }

        // send authtoken
        const authtoken = jwt.sign({_id: userRecord._id}, process.env.JWT_TOKEN);
        return res.status(200).json({
            message: "Authentication successful!",
            authtoken
        })
        
    } catch(error) {
        console.log(error);
        return res.status(400).json({
            message: "Something went wrong"
        })
    }
}

/**
 * Authorization
 * authtoken: front end
 * 1) check for authtoken req.header("authorization") -> no -> return 401 response
 * 2) "bearer authtoken". split -> no -> 
 * 3) JWT.verify -> no -> return 400 response
 * 4) next()
 */

exports.authenticate = async (req, res, next) => {
    try {
        const authHeader = req.header("Authorization");
        if(!authHeader) {
            return res.status(401).json({
                message: "Token not found"
            })
        } 

        const token = authHeader.split(" ")[1]

        if(!token) {
            return res.status(401).json({
                message: "Token not found"
            })
        }

        // Validate the token 
        const validateToken = await jwt.verify(token, process.env.JWT_TOKEN);
        req.user = validateToken;
        next();
    } catch(error) {
        console.log(error);
        return res.status(400).json({
            message: "Something went wrong"
        })
    }
}
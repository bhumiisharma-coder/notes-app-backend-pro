// const jwt = require("jsonwebtoken")
// require("dotenv").config();
// function checkisAuth(req,res,next)
// {
//    const user = req.cookies.Access_TOKEN;
//    if(!user)
//    {
//        return res.status(401).json({ message: "Unauthorized: No cookie found" });
//    }
//    const decoded = jwt.verify(user, process.env.JWT_SECRET);
//    if(!decoded)
//    {
//        return res.status(401).json({ message: "Unauthorized: Invalid cookie" });
//    }
//    req.user = decoded;
//    console.log("hello",req.user)

//    next();
// }
// module.exports = checkisAuth


const jwt = require("jsonwebtoken");

const checkisAuth = (req, res, next) => {
  const token =  req.cookies.Access_TOKEN || req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    return res.status(400).json({ error: "Invalid token." });
  }
};

module.exports = checkisAuth;

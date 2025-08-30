const mongoose = require('mongoose');
const User = require('../model/auth.model');
const bcrypt = require("bcryptjs");
var jwt = require('jsonwebtoken');

const Usercontrollers = {
      register: async (req, res) => {
          const { name, email, password } = req.body;

             try{
                if(!name|| !email || !password){
                        return res.status(400).json({ message: "Please provide all required fields" });
                }

                if(await User.findOne({email})){
                       return res.status(409).json({ message: "User already exists" });
                }
                
              const hashedPassword = await bcrypt.hash(password, 10); 
              const user = await User.create({ name, email, password: hashedPassword });


             
                res.status(201).json({ message: "User registered successfully", user });
             }
              catch (error) {
                 res.status(500).json({ message: "Error registering user", error });
             }
      }

      ,
      login: async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send("Email and password are required");
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).send("User not found");
    }
    // if (user.password !== password) {
    //   return res.status(401).send("Invalid password");
    // }
    try
    {
        const isExistuser = await User.findOne({email})
        console.log(isExistuser)
        if(!isExistuser)
        {
            return res.status(400).send("User does not exist")
        }
        bcrypt.compare(password, isExistuser.password, function(err, result) {
        if(err)
        {
            return res.send(err)
        }
        if(!result)
        {
            return res.status(500).send("Something went wrong...")
        }
      const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,  // Make sure this is SAME everywhere
      { expiresIn: "1h" }
    );
    
        res.cookie("Access_TOKEN",token).status(200).json({message:"User Login successfully"})
      
        });
    }
    catch(err)
    {
        console.log(err)
    }
    // console.log("User signed in successfully:", user);
    // res.send("User signed in successfully");
  },

}
module.exports = Usercontrollers;

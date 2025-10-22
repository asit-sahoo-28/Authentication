import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register",async(req,res)=>{

   try{
     const {name,email,password}=req.body;

     if(!name || !email || !password){
      return res.status(500).json({message:"All the fileds are required"})
     }
    const userExist= await User.findOne({email});
    if(userExist){
      return res.status(400).json({message:"user Already Exist"})
    }

    const salt=await bcrypt.genSalt(10)
    const hashPassword=await bcrypt.hash(password,salt)

    const user=await User.create({name,email,password:hashPassword})
    const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1d"})

    res.status(201).json({token,user:{id:user._id,name:user.name,email:user.email}});

   }catch(error){
     console.log(error)
     res.status(500).json({message:"Server Error"})
   }
})

router.post("/login",async(req,res)=>{
try{
const {email,password}=req.body;
   if(!email || !password){
    res.status(400).json({message:"All the fields are required"})
   }

   const user=await User.findOne({email})
   if(!user) return res.status(400).json({message:"Invalid credentials"})

   const isMatch=await bcrypt.compare(password,user.password)
   if(!isMatch) return res.status(400).json({message:"invalid credentials"})

  const token =jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1d"})
  res.status(201).json({token,user:{id:user._id,name:user.name,email:user.email}})

}catch(error){
  console.log(error);
  res.status(400).json({message:"Server error"});
}
})
  


router.get("/dashboard", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;

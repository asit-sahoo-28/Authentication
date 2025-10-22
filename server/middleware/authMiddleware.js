
import jwt from "jsonwebtoken";

export const protect=(req,res,next)=>{
    try{
     const token=req.headers.authorization; //   authorization   token   
    //  ?.split(" ")[1];    authorization    <Bearer>token 
     if(!token) throw new Error("No Token")

    req.user=jwt.verify(token,process.env.JWT_SECRET);
    next();

    }catch(error){
  res.status(401).json({message:"Not authorized or Invalid Token"})
    }
}
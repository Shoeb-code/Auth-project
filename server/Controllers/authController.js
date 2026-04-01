
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
import transPorter from "../config/nodemailer.js";


export const Register= async(req,res)=>{
    const {name,email,password} = req.body;

    console.log(name,email,password);

    if(!name || !email|| !password){
        return res.json({success:false,message:"Enter your Info"})
    }

    try {
        const  isUserExist= await User.findOne({email});
     if(isUserExist){
    return res.json({success:false,message:"User Already Exist"})
  }

     const hashedPassword= await bcrypt.hash(password,10)

       const newUser= new User({name,email,password:hashedPassword})
        await newUser.save();

        const token = jwt.sign({id: newUser._id}, process.env.JWT_SECRET,{expiresIn: '7d'});

        res.cookie('token',token, {
            httpOnly:true,
            secure:process.env.NODE_ENV=== "production",
            sameSite: process.env.NODE_ENV=== "production" ? 'none' :'strict',
            maxAge: 7*24*60*60*1000

        })

        const mailOption={
            from:process.env.SENDER_EMAIl,
            to:email,
            subject:"welcome to fastTutors",
            text:`Welcome to FastTutors website. your account has been created with email id:${email}`
        }

        await transPorter.sendMail(mailOption);


        return res.json({success:true})
    }
     catch (error) {
        console.log("Error during Registration",error)
          res.json({success:false,message:error.message})
    }
}

  export  const Login = async (req,res)=>{
    const {email,password}=req.body;

    if(!email || !password){
      return  res.json({success:false, message:"Your Credentials is missing "})
    }

    try {

        const isUserRegister= await User.findOne({email});
        if(!isUserRegister){
         return  res.json({success:false,message:"Invalid Email"})
        }
        const checkPswrd= await bcrypt.compare(password,isUserRegister.password);
        if(!checkPswrd){
           return  res.json({success:false,message:"Invalid Password"})
        }

        const token=  jwt.sign({id:isUserRegister._id},process.env.JWT_SECRET,{expiresIn:'7d'});

        res.cookie('token',token,{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            sameSite:process.env.NODE_ENV==='production' ?'none' :'strict',
            maxAge:7*24*60*60*1000
        })

        return res.json({success:true});


    } catch (error) {
        console.log("Error during Registration",error)
        res.json({success:false,message:error.message})
    }
}

export  const  Logout  =async(req,res)=>{
    try {
           res.clearCookie('token',{
            httpOnly:true,
            secure:process.env.NODE_ENV==='production',
            sameSite:process.env.NODE_ENV==='production' ?'none' :'strict',
           })

           res.json({success:true,message:"you are logged out"})
    } catch (error) {
         console.log("your logout erroe:- ",error);
         res.json({success:false, message:error})
    }
}

export  const sendVerifyOtp= async(req,res)=>{
    try {
         const userId = req.userId;
          const user= await User.findById(userId);

          if(user.isAccountVerified){
             return res.json({success:false, message:"User already veriffied"})
          }

          const otp = String(Math.floor(Math.random()*900000+100000));
          user.verifyOtp=otp;

          user.verifyOtpExpAt= Date.now() +24*60*60*1000

          await user.save();

          const mailOption ={
            from:process.env.SENDER_EMAIl,
            to:user.email,
            subject:"Account verification  otp",
            text:`your otp is :${otp}. verify your account using this OTP`
          }

          await transPorter.sendMail(mailOption);

          res.json({success:true, message: "Verification Otp sent on Email"})

    } catch (error) {
           res.json({success:false,error})
    }
}

export const verifyOTP = async(req,res)=>{

    try {
   
     const userId = req.userId;
     const {otp} = req.body;
   
     if(!otp){
      return res.json({
       success:false,
       message:"OTP missing"
      })
     }
   
     const user = await User.findById(userId);
   
     if(!user){
      return res.json({
       success:false,
       message:"User not found"
      })
     }
   
     if(user.verifyOtp === '' || user.verifyOtp !== otp){
      return res.json({
       success:false,
       message:"Invalid OTP"
      })
     }
   
     if(user.verifyOtpExpAt < Date.now()){
      return res.json({
       success:false,
       message:"OTP expired"
      })
     }
   
     user.isAccountVerified = true;
     user.verifyOtp = '';
     user.verifyOtpExpAt = 0;
   
     await user.save();
   
     return res.json({
      success:true,
      message:"User verified successfully"
     })
   
    } catch(error){
   
     return res.json({
      success:false,
      message:error.message
     })
   
    }
   
   }
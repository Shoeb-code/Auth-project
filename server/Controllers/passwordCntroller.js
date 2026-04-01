import transPorter from "../config/nodemailer.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";


export const sendResetOtp= async(req,res)=>{
     
    const{email} = req.body;
    console.log(email);

    if(!email){
        return res.json({success:false, message:"enter your email"})
    }
    
    try {
        
        const user= await User.findOne({email});

        if(!user){
            return res.json({success:false, message:"user not found"});
        }
    
        const otp= String(Math.floor(Math.random()*900000+100000));
    
    
        user.resetOtp=otp;
        user.resetOtpExpAt= Date.now()+15*60*1000;
    
        await user.save();
    
        const mailOtp={
           from:process.env.SENDER_EMAIl,
           to: user.email,
           subject:"password reset Otp",
           text:`your otp is ${otp}. verify your account using this Otp `
        }
    
        await transPorter.sendMail(mailOtp);
    
        return res.json({success:true, message:"Otp sent to your email"})

    } catch (error) {
           res.json({success:false,message:error.message})
    }
}


export const  resetPassword = async(req,res)=>{
     const {email,newPassword,otp}=req.body;
      console.log(newPassword,otp)

     if(!otp || !newPassword || !email){
        return res.json({success:false,message:"email, newPassword and otp is required"});
     }
     try {
        const user =await User.findOne({email});
        if(!user){
            return res.json({success:false,message:"User not Found"})
        }

        if(user.resetOtp===' '|| user.resetOtp!==otp){
            return res.json({success:false,message:"Invalid Otp"})
        }

        if(user.resetOtpExpAt < Date.now()){
            return res.json({success:false,message:"Otp Expired"})
        }

        const hashedNewPassword= await bcrypt.hash(newPassword,10);
         
        user.password=hashedNewPassword;

        user.resetOtp=' ';
        user.resetOtpExpAt=0;

        await user.save();
        

        return res.json({success:false, message:"password has been reset successfully"})



     } catch (error) {
         return res.json({success:false, message:error.message})
     }

}
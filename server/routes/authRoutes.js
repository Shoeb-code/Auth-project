
import express from "express";
import { Login, Logout, Register, sendVerifyOtp, verifyOTP } from "../Controllers/authController.js";
import { protectUser } from "../middleware/userAuth.js";


 export const userRouter=  express.Router();

 userRouter.post('/register',Register);
 userRouter.post('/login',Login);
 userRouter.post('/logout',Logout);
 userRouter.post('/send-verify-otp',protectUser,sendVerifyOtp);
 
 userRouter.post('/verify-account',protectUser,verifyOTP);


 
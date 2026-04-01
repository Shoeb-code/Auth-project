
import mongoose, { Mongoose } from "mongoose";

const userSchema= new mongoose.Schema({
    email:{
        type:String,
        unique:true,
        required:true,
    },
    name:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    },
    verifyOtp:{
        type:String,
        default:" "
    },
    verifyOtpExpAt:{
        type:Number ,
        default:0
    },
    isAccountVerified:{
        type:Boolean,
        default:false
    },
    resetOtp:{
        type:String,
        default:' '
    },
    resetOtpExpAt:{
        type:Number,
        default:0
    },
})
const User= mongoose.model('User',userSchema);

export default User;
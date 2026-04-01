import User from "../models/User.js";

export const getUserData=async (req,res)=>{
    

    try {
        const userId=req.userId;

        const user= await User.findById(userId);

    if(!user){
        return res.json({success:false,message:"user not found "})
    }

    res.json({success:true,userData:{
        name:user.name,
        isAccountVarified:user.isAccountVerified
    }})


    } 
    catch (error) {
        
    }

}

 export const isAuthenticated =async(req,res)=>{
    try {
         const userId=req.userId;

         if (!userId) {
            return res.status(401).json({
              success: false,
              message: "Unauthorized access",
            });
          }

         const user= await User.findById(userId);

         if(!user){
            return res.json({success:false, message:"user not found"})
         }
         res.json({success:true,message:"User is Authorize"})

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
          });
    }
 }
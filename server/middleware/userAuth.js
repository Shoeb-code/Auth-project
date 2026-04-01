
import jwt from 'jsonwebtoken'


 export const protectUser= async(req,res,next)=>{

    const {token} =req.cookies;
    if(!token){
        return res.json({success:false, message:"Not Authorize. login Again"})
    }
    try {
         
        const tokenDecoded= jwt.verify(token,process.env.JWT_SECRET);

        if(tokenDecoded.id){

            req.userId=tokenDecoded.id
        }
        else{
            return res.json({success:false,message:"Not Authorize. login Again"})
        }

       next();


    } catch (error) {
        res.json({success:false,message:error.message})
    }
    
 }
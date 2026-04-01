import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import connectDb from './config/db.js'
import { userRouter } from './routes/authRoutes.js'
import { passwordRouter } from './routes/passRoutes.js'
import { userDataRouter } from './routes/userRoutes.js'




const app=express()
dotenv.config()

const PORT= process.env.PORT || 4000

app.use(express.json());
app.use(cors({origin:'http://localhost:5173',credentials:true}));
app.use(cookieParser());

connectDb()

app.get("/",(req,res)=>{
    res.send("Api is working ")
})

app.use('/api/auth',userRouter);
app.use('/api/auth/pswrd',passwordRouter)
app.use('/api/auth/user',userDataRouter)

app.listen(PORT,()=>{
    console.log(`server start on http://localhost:${PORT}`);
    
})





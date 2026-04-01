

import mongoose from "mongoose";

  const connectDb= async()=>{

    mongoose.connection.on('connected',()=>{
        console.log("Connected  Db")
    })
    await mongoose.connect(process.env.MONGOOSE_URI)
  }


  export default connectDb
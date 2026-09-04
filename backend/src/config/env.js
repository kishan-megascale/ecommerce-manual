import dotenv from "dotenv"

dotenv.config({

    path : ".env"

})

const env = {

    nodeEnv : process.env.NODE_ENV || "production" ,
    port : process.env.PORT || 4000,
    mongodbUri : process.env.MONGODB_URI,
    frontendUrl : process.env.FRONTEND_URL || "http://localhost:5174"

}


export default env 

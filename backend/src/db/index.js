import mongoose from "mongoose"
import { DB_NAME } from "../constants/constants.js"
import env from "../config/env.js";

const Connect_DB =  async () => {

    try {
        
        const connectionInstance = await mongoose.connect(`${env.mongodbUri}/${DB_NAME}`)
        console.log(connectionInstance.connection.host,"mongodb connection successfull");
        
        
    } catch (error) {

        console.log(error);
        process.exit(1)
        
    }

}


export { Connect_DB }

import mongoose from "mongoose"

const refreshTokenSchema = new mongoose.Schema({




},
{

    timestamps : true

}

)


export const RefreshToken = mongoose.model("RefreshToken", refreshTokenSchema)



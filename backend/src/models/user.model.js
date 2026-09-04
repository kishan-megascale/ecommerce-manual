import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    // identity

    name : {

        type : String,
        trim : true,
        lowercase : true,
        required : true,
        minlength : 2,
        maxlength : 100,

    },

    username : {

        type : String,
        trim : true,
        lowercase : true,
        unique : true,
        sparse : true,
        minlength : 3,
        maxlength : 30,
        match : /^[a-z0-9._-]+$/

    },

    // email

    email : {

        type : String,
        required : true,
        trim : true,
        lowercase : true,
        unique : true,
        index : true

    },

    emailVerified : {

        type : Boolean,
        default : false,

    },

    emailVerifiedAt : {

        type : Date,
        default : null,

    },

    // phone

       phone : {

        type : String,
        trim : true,
        unique : true,
        sparse : true

    },

    
    phoneVerified : {

        type : Boolean,
        default : false,

    },

    phoneVerifiedAt : {

        type : Date,
        default : null,

    },

    // password
    passwordHash : {

        type : String,
        select : false,
        default : null

    },

    passwordChangedAt : {

        type : Date,
        default : null,

    },

    // account status

    status : {

        type : String,
        enum: [


            "active",
            "pending",
            "deactivated",
            "suspended",
            "deleted",
            "locked"

        ],
        default : "pending",
        index : true

    },

    // 
    failedLoginAttempts : {

        type : Number,
        default : 0,
        min : 0

    },

    lockedUntil : {

        type : Date,
        default : null

    },


    // login history 

    lastLoginAt : {

        type : Date,
        default : null

    },

    lastLoginIp : {

        type : String,
        default : null,
        select : false

    },

    // soft delete
    deletedAt : {

      type : Date,
      default : null,
      index : true

    }


},

{

    timestamps : true

}
)


export const User = mongoose.model("User",userSchema)

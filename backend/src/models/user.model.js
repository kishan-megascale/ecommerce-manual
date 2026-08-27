import mongoose from "mongoose"

const UserSchema = new mongoose.Schema({

    // basic identity 

    user : {

        type : String,
        trim : true,
        maxlength : 100

    },

    username : {

        type : String,
        trim : true,
        lowercase : true,
        unique : true,
        sparse : true,
        minlength : 3,
        maxlength : 30,

    },

    // email 

    email : {

        type : String,
        required : true,
        unique : true,
        lowercase : true,
        trim : true,
        index : true

    },

    emailVerified : {

        type : Boolean,
        default : false

    },

    emailVerfiedAt : {

        type : Date,
        default : null

    },

    // phone
    
    phone : {

        type : String,
        unique : true,
        trim : true,
        sparse : true

    },

    phoneVerfied : {

        type : Boolean,
        default : false

    },

    phoneVerifiedAt : {

        type : Date,
        default : null

    },

    // password

    passwordHash : {

        type : String,
        select :  false

    },

    passwordChangedAt : {

        type : Date,
        default : null

    },

    // account status

    status : {

        type : String,
        enum : [

            "active",
            "pending",
            "deactivated",
            "suspended",
            "deleted",
            ""

        ],
        default : "pending",
        

    }



},
{

    timestamps : true

}

) 


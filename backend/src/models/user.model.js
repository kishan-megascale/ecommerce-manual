import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    
{

// name

name : {

    type : String,
    trim : true,
    maxlength : 100

},

username : {

    type : String,
    trim : true,
    lowercase : true,
    minlength : 3,
    maxlength : 100,
    unique : true,
    sparse : true // if empty to pan chale

},

// email

email : {

    type : String,
    required : true,
    trim : true,
    unique : true,
    index : true,
    lowercase : true

},

emailVerified : {

    type : Boolean,
    default : false

},

emailVerifiedAt : {

    type : Date,
    default  : null

}
,
// phone

phone : {

    type : String,
    unique : true,
    trim : true,
    sparse : true

},

phoneVerified : {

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
    select : false

} ,

passwordChangedAt : {

    type : Date,
    default : null

},

// 

status : {

    type : String,
    enum : [

        "active",
        "pending",
        "deactivated",
        "locked",
        "deleted",
        "suspended"

    ],
    default : "pending",
    index : true,

},

// roles
role : {

    type : String,
    enum : [
        "user",
        "admin"
    ],
    default : "user",
    index : true,

}





// address = 






},

{

    timestamps : true

}
)


export const User = mongoose.model("User", userSchema)


import mongoose from "mongoose";

const brandSchema = new mongoose.Schema({

    name : {

        type : String,
        trim : true,
        required : true,
        minlength : 2,
        maxlength : 150,

    },

    description : {

        type : String,
        trim : true,
        default : null,
        maxlength : 3000,

    },

    slug : {

        type : String,
        trim : true,
        required : true,
        unique : true,
        lowercase : true,
        match : /^[a-z0-9]+(?:-[a-z0-9]+)*$/

    },

    // logo,website

    logoUrl : {

        type : String,
        default : null,  

    },

    website : {

        type : String,
        default : null, 
        trim : true 

    },

    // 
    status : {

        type : String,
        enum : [

            "active",
            "inactive",
            "deleted",
            "archived",
            "draft"

        ],
        default : "draft",
        index : true

    },

    verifiedStatus : {

        type : String,
        enum : [

            "not_started",
            "verified",
            "pending",
            "rejected"

        ],
        default : "not_started",
        index : true

    },

    // 

    seo : {

        metaTitle : {

        type : String,
        default : null, 
        trim : true ,
        maxlength : 200


        },

        metaDescription : {

            type : String,
            default : null, 
            trim : true ,
            maxlength : 200

        },

    },

    // delete

    deletedAt : {

        type : Date,
        default : null,
        index : true

    },



},

{

    timestamps : true

}
)


export const Brand = mongoose.model("Brand",brandSchema)
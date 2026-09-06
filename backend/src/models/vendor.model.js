import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema({

    businessName : {

        type : String,
        required : true,
        trim : true,
        minlength : 2,
        maxlength : 150,

    },

    legalName : {

        type : String,
        trim : true,
        maxlength : 200,
        default : null

    },

    // default use when field is optional  

    businessType : {

        type : String,
        enum : [

            "individual",
            "sole-proprietorship",
            "partnership",
            "llp",
            "public_limited",
            "private_limited",
            "company",
            "other"

        ],
        default : "individual"

    }
    ,

    description : {

        type : String,
        maxlength : 2000,
        trim : true,
        default : null

    },


    // support
    supportEmail : {

        type : String,
        trim : true,
        default : nulll,
        lowercase : true

    },

    supportPhone : {

        type : String,
        trim : true,
        default : nulll

    },

    // vendor status
    status : {

        type : String,
        enum : [

            "draft",
            "active",
            "deactivated",
            "deleted",
            "suspended",
            "approved",
            "rejected",
            "pending_review",

        ],
        default : "draft",
        index : true

    },

    verificationStatus : {

        type : String,
        enum : [

            "not_started",
            "pending",
            "verified",
            "rejected"

        ],
        default : "not_started",
        index : true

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


export const Vendor = mongoose.model("Vendor",vendorSchema)
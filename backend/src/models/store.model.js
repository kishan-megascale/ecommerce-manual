import mongoose from "mongoose";

const storeSchema = new mongoose.Schema({

    // vendor
    vendorId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Vendor",
        required : true,
        index : true

    },

    // identity
    name : {

        type : String,
        required : true,
        trim : true,
        minlength : 2,
        maxlength : 150,

    },

    slug : {

        type: String,
        required : true,
        trim : true,
        unique : true,
        lowercase : true,
        match : /^[a-z0-9]+(?:-[a-z0-9]+)*$/

    },

    description : {

        type: String,
        trim : true,
        maxlength : 3000,
        default : null

    },

    // logo and banner

    logoUrl : {

        type : String,
        default : null

    },

    bannerUrl : {

        type : String,
        default : null

    },

    // contact 

    supportPhone : {

        type : String,
        trim : true,
        lowercase : true,
        default : null

    },

    supportEmail : {

        type : String,
        trim : true,
        default : null

    },

    // status

    status : {

        type : String,
        enum : [

            "draft",
            "active",
            "inactive",
            "suspended",
            "deleted",
            "closed"

        ],
        default : "draft",
        index : true

    },

    // visibilty 

    visibility : {


        type : String,
        enum : [
            "public",
            "private",
            "unlisted",
        ],
        default : "public",
        index : true

    },

    // seo

    seo : {

        metaTitle : {

            type : String,
            trim : true,
            maxlength : 200,
            default : null

        },
        
        metaDescription : {

            type : String,
            trim : true,
            maxlength : 500,
            default : null

        },

        

    },


    // settings

    settings : {

        showReviews : {

            type : Boolean,
            default : true

        },

        showContactDetails : { 

            type : Boolean,
            default : true

        }

    },

    deletedAt : {

        type : Date,
        default : null,
        trim : true

    }


},

{

    timestamps : true

}
)


export const Store = mongoose.model("Store",storeSchema)
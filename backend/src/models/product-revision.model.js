import mongoose from "mongoose";

const produtcRevisionSchema = new mongoose.Schema(

    {

        productId : {

            type : mongoose.Schema.Types.ObjectId,
            ref : "Product",
            required : true,
            index : true

        },

        // 
        version : {

            type : Number,
            required : true,
            min : 1

        },

        createdBy : {

            type : mongoose.Schema.Types.ObjectId,
            ref : "User",
            required : true

        },

        changeSummary : {

            type : String,
            trim : true,
            maxlength : 2000,
            default : null

        },

        // 

        snapshot : {

            type : mongoose.Schema.Types.Mixed,
            required : tru

        },

        // 

        status : {

            type : String,
            enum : [

                "draft",
                "submitted",
                "accepted",
                "rejected"

            ],
            default : "draft"

        },

        reviewedBy : {

            type : mongoose.Schema.Types.ObjectId,
            ref : "User",
            default : null

        },

        reviewedAt : {

            type : Date,
            default : null

        },

        rejectedReason : {

            type : String,
            trim : true,
            maxlength : 2000,
            default : null

        }


    },

    {

        timestamps : true

    }

)

produtcRevisionSchema.index(

    {

        productId : 1,
        version : 1,

    },

    {

        unique : true

    }

)


export const ProductRevision = mongoose.model("ProductRevision",produtcRevisionSchema)
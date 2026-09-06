import mongoose from "mongoose";

const vendorMembershipSchema = new mongoose.Schema({

    userId : {

        type : mongoose.Schema.Types.ObjectId ,
        ref : "User",
        required : true,
        index : true

    },

    vendorId : {

        type : mongoose.Schema.Types.ObjectId ,
        ref : "Vendor",
        required : true,
        index : true

    },

    role : {

        type : String,
        enum : [

            "owner",
            "manager",
            "catalog_manager",
            "inventory_manager",
            "order_manager",
            "support",
            "finance",

        ],
        required : true
    },

    // status of membership

    status : {

        type : String,
        enum : [

            "invited",
            "pending",
            "rejected",
            "removed",
            "suspended",
            "active",
        ],
        default : "invited",
        required : true

    },

    // invitation

    invitedBy : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        default : null

    },

    invitedAt : {

        type : Date,
        default : null

    },

    // 

    joinedAt : {

        type : Date,
        default : null,

    },

    removedAt : {

        type : Date,
        default : null

    }


},

{

    timestamps : true

}
)
// one use one membership only
vendorMembershipSchema.index(

    {

        userId : 1,
        vendorId : 1

    },

    {

        unique : true

    }

)

export const VendorMembership = mongoose.model("VendorMembership",vendorMembershipSchema)


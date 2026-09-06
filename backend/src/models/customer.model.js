import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({

    userId : {

        type : mongoose.Schema.Types.ObjectId ,
        ref : "User",
        required : true,
        unique : true,
        index : true

    },

    // status

    status : {

        type : String,
        enum : [

            "active",
            "deactivated",
            "blocked",
            "deleted"

        ],
        default : "active",
        index : true

    },

    // address

    defaultAddressId : {

        type : mongoose.Schema.Types.ObjectId ,
        ref : "Address",
        default : null

    },

    // marketing preferences

    marketingPreferences : {

        email : {

            type : Boolean,
            default : false

        },

        sms : {

            type : Boolean,
            default : false

        },

        whatsapp : {

            type : Boolean,
            default : false

        },

        push : {

            type : Boolean,
            default : false

        },



    },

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

export const Customer = mongoose.model("Customer",customerSchema)
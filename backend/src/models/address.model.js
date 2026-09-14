import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({

    customerId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Customer",
        required : true,
        index : true

    },

    label : {

        type : String,
        default : null,
        trim : true,
        maxlength : 50

    },

    recipientName : {

        type : String,
        trim : true,
        required : true,
        maxlength : 150

    },

    phone : {

        type : String,
        trim : true,
        required : true,
        maxlength : 30


    },

    addressLine1: {

        type : String,
        required : true,
        trim : true,
        maxlength : 250

    },

    addressLine2: {

        type : String,
        trim : true,
        maxlength : 250,
        default : null

    },

    landmark  : {

        type : String,
        trim : true,
        maxlength : 250,
        default : null

    },

    city : {

        type : String,
        required : true,
        trim : true,
        maxlength : 100,

    },

    state : {

        type : String,
        required : true,
        trim : true,
        maxlength : 100,

    },

    postalCode : {

        type : String,
        required : true,
        trim : true,
        maxlength : 20,

    },

    country : {

        type : String,
        required : true,
        trim : true,
        uppercase :true,
        maxlength : 2,
        default : "IN"

    },

    latitude : {

        type : Number,
        default : null,
        min : -90,
        max : 90

    },

    longitude : {

        type : Number,
        default : null,
        min : -180,
        max : 180

    },

    isDefault : {

        type : Boolean,
        default : false,
        index : true

    },

    status : {

        type : String,
        enum : [

            "active",
            "inactive",
            "deleted"

        ],
        default : "active",
        index : true

    },

     deletedAt: {
      type: Date,
      default: null,
      index: true,
    },


},

{

    timestamps : true

}
)

addressSchema.index({

    customerId : 1,
    status : 1

})

export const Address = mongoose.model("Address",addressSchema)
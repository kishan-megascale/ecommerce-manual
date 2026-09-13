import mongoose from "mongoose";

const warehouseSchema = new mongoose.Schema({

    // vendor
    vendorId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Vendor",
        required : true,
        index : true

    },

    // 

    name  : {

        type : String,
        required : true,
        trim : true,
        minlength : 2,
        maxlength : 150

    },

    code  : {

        type : String,
        required : true,
        trim : true,
        uppercase : true,
        maxlength : 150

    },

    // 

    contactName : {

        type : String,
        trim : true,
        maxlength : 100,
        default : null

    },

    contactEmail : {

        type : String,
        trim : true,
        lowercase : true,
        default : null

    },

    contactPhone : {

        type : String,
        trim : true,
        default : null

    },

    // address

    addressId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Address",
        default : null,
        index : true

    },

    status : {

        type : String,
        enum : [

            "active",
            "inactive",
            "draft",
            "suspended",
            "closed",

        ],
        default : "draft",
        index : true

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

warehouseSchema.index(

    {

        vendorId : 1,
        code : 1

    },
    {

        unique : true

    }

)


export const Warehouse = mongoose.model("Warehouse",warehouseSchema)
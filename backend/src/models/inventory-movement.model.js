import mongoose from "mongoose";

const inventoryMovementSchema = new mongoose.Schema({

    variantId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "ProductVariant",
        required : true,
        index : true

    },

    inventoryId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Inventory",
        required : true,
        index : true

    },

    warehouseId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Warehouse",
        required : true,
        index : true

    },

    // 

    type : {

        type : String,
        enum : [

            "receipt",
            "reservation",
            "reservation_release",
            "return",
            "damage",
            "shipment",
            "adjustment",
            "transfer_in",
            "transfer_out",

        ],
        required : true,
        index : true

    },

    // receipt,adjustment,return,damage,reservation,release,transfer,in,out,shipment

    qunatity : {

        type : Number,
        min : 1,
        required : true

    },

    // reference

    referenceType : {

        type : String,
        enum : [

            "purchase_order",
            "order",
            "return",
            "transfer",
            "system",
            "manual_adjustment"

        ],
        default : "system",


    },

    referenceId : {

        type : mongoose.Schema.Types.ObjectId,
        default : null,
        index : true

    },


    // 
    performedBy : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        default : null

    },

    reason : {

        type : String,
        trim : true,
        maxlength : 500,
        default : null

    }


},
{

    timestamps : true

}

)

inventoryMovementSchema.index({

    inventoryId : 1,
    createdAt : -1

})


export const InventoryMovement = mongoose.model("InventoryMovement",inventoryMovementSchema)
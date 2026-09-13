import mongoose from "mongoose"

// On Hand:       100
// Reserved:       15
// Safety Stock:   10
// --------------------------------
// Sellable:       75

// 


const inventorySchema = new mongoose.Schema({

    variantId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "ProductVariant",
        required : true,
        index : true

    },

    // 
    warehouseId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Warehouse",
        required : true,
        index : true

    },

    // 

    onHand : {

        type : Number,
        required : true,
        default : 0,
        min : 0

    },

    reserved : {

        type : Number,
        required : true,
        default : 0,
        min : 0

    },

    // 

    safetyStock : {

        type : Number,
        default : 0,
        min : 0

    },

    // 

    reorderPoint : {

        type : Number,
        default : 0,
        min : 0

    },

    reorderQuantity : {

        type : Number,
        default : 0,
        min : 0

    },

    status : {

        type : String,
        enum : [

            "active",
            "inactive",
            "bloacked"

        ],
        default : "active",
        index : true

    }



},
{

    timestamps : true

}
)

inventorySchema.index(

    {

        variantId : 1,
        warehouseId : 1,


    },
    {

        unique : true

    }

)


// cart ma add kare aetle reserved n thai , order create thai to reserved rahe 
// deduct stock thai jyare shipping thai 

export const Inventory = mongoose.model("Inventory",inventorySchema)
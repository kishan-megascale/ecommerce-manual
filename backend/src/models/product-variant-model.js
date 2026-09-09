import mongoose from "mongoose";

const productVariantSchema = new mongoose.Schema({

    // productid
    // sku
    // options
    // price,compareprice
    // gtin, barcode
    // images (url,altText,sortorder)
    // status
    // weight, value,unit
    // deletedat

    productId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Product",
        required : true,
        index : true

    },

    // sku

    sku : {

        type : String,
        trim : true,
        required : true,
        maxlength : 100,
        uppercase : true

    },

    // price
    
    price : {

        type : Number,
        min : 0,
        required : 0

    },

    compareAtPrice : {

        type : Number,
        min : 0,
        default : 0

    },

    // gtin, 

    gtin : {

        type : String,
        default : null,
        trim : true

    },
    barcode : {

        type : String,
        default : null,
        trim : true

    },

    // options

    options : {

        type : Map,
        of : String,
        default : {}

    },

    // weight

    weight : {

        value : {

            type : String,
            default : null,
            min : 0

        },

        unit : {

            type : String,
            enum : ["g","kg"],
            default : "g",
        
        }

    },

    // images

    images : [

        {

            url : {

                type : String,
                required : true

            },

            altText : {

                type : String,
                trim : true,
                maxlength : 300,
                default : null

            },

            sortOrder : {

                type : Number,
                default : 0

            }

        }

    ],

    // status 

    status : {

        type : String,
        enum : [

            "draft",
            "archived",
            "deleted",
            "active",
            "inactive"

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

productVariantSchema.index(

    {

        sku : 1

    },

    {

        unique : true

    }

)

productVariantSchema.index(

    {

        productId : 1,
        status : 1

    }

)


export const ProductVariant = mongoose.model("ProductVariant",productVariantSchema)


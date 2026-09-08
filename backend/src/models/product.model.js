import mongoose from "mongoose";

const productSchema = new mongoose.Schema({

    vendorId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Vendor",
        required : true,
        index : true

    },

    storeId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Store",
        required : true,
        index : true

    },

    categoryId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Category",
        required : true,
        index : true

    },
    brandId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Brand",
        required : true,
        index : true

    },

    // identity

    name : {

        type : String,
        trim : true,
        required : true,
        maxlength : 2,
        minlength : 250

    },

    slug : {

        type : String,
        trim : true,
        required : true,
        lowercase : true,
        match : /^[a-z0-9]+(?:-[a-z0-9]+)*$/

    },

     description : {

        type : String,
        trim : true,
        default : null,
        maxlength : 1000

    },

    // status product

    status : {

        type : String,
        enum : [

            "active",
            "inactive",
            "deleted",
            "draft",
            "archived",
            "pending_review",
            "rejected",
            "published"

        ],
        default : "draft",
        index : true

    },

    //media
    
    images : [

        {

            url : {

                type : String,
                required : true

            },
            altText : {

                 type : String,
                default : null,
                maxlength :300,
                trim : true

            },

            sortOrder : {

                type : Number,
                default : 0 ,

            }

        }

    ],

    // product attributes

    attributes : {

        type : Map,
        of : mongoose.Schema.Types.Mixed,
        default : {}

    },

    // seo

    seo : {

        metaTitle : {

            type : String,
            trim : true,
            default : null,
            maxlength : 200

        },

        metaDescription : {

             type : String,
            trim : true,
            default : null,
            maxlength : 200


        }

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

productSchema.index({

    vendorId : 1,
    status : 1,

}),
productSchema.index({

    categoryId : 1,
    status : 1,

}),
productSchema.index({

    storeId : 1,
    status : 1,

})

export const Product = mongoose.model("Product",productSchema)
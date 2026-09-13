import mongoose from "mongoose";

const categoryAttributeSchema = new mongoose.Schema({

    categoryId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Category",
        index : true,
        required : true

    },

    attributeDefinationId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "AttributeDefination",
        index : true,
        required : true


    },

    // 

    isRequired : {

        type : Boolean,
        default : false

    },
    isFilterable : {

        type : Boolean,
        default : false

    },
    isSearchable : {

        type : Boolean,
        default : false

    },
    isVariantOption : {

        type : Boolean,
        default : false

    },

    sortOrder : {

        type : Number,
        default : 0

    }

},

{

    timestamps : true

}
)

categoryAttributeSchema.index({

    categoryId : 1,
    attributeDefinationId : 1,

},
{

    unique : true

}

)


export const CategoryAttribute = mongoose.model("CategoryAttribute",categoryAttributeSchema)
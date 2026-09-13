import mongoose from "mongoose"

const attributeDefinationSchema = new mongoose.Schema({

    name : {

        type : String,
        required : true,
        trim : true,
        maxlength : 100

    },

    slug : {

        type : String,
        required : true,
        trim : true,
        lowercase : true,
        maxlength : 100

    },

    type : {

        type : String,
        enum : [

            "text",
            "number",
            "boolean",
            "date",
            "select",
            "multiselect",
            "reference",

        ],
        required : true

    }
,


    // 

    unit : {

        type : String,
        trim : true,
        default : null,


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

    // 

    sortOrder : {

        type : Number,
        default : 0

    },

    // 

    
    status: {
      type: String,
      enum: [
        "active",
        "inactive",
        "archived",
      ],
      default: "active",
      index: true,
    },



},

{

    timestamps : true

}
)

attributeDefinationSchema.index({

    slug : 1

})

export const AttributeDefination = mongoose.model("AttributeDefination",attributeDefinationSchema)
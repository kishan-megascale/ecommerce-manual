import mongoose from "mongoose";

const attributeOptionSchema = new mongoose.Schema({

    attributeDefinationId : {

        type :  mongoose.Schema.Types.ObjectId ,
        ref : "AttributeDefination",
        required : true,
        index : true

    },

    value : {

        type : String,
        required : true,
        trim : true,
        maxlength : 150

    },

    // customer ne dekhai ae
    label : {

        type : String,
        required : true,
        trim : true,
        maxlength : 150

    },

    slug : {

        type : String,
        required : true,
        trim : true,
        lowercase : true,
        maxlength : 150

    },

    sortOrder : {

        type : Number,
        default : 0

    },

    status : {

        type : String,
        enum : [

            "active",
            "inactive",
            "archived",

        ],

        default : "active",
        index : true

    },

},

{

    timestamps : true

}

)

attributeOptionSchema.index(

    {

        attributeDefinationId : 1,
        slug : 1

    },
    {

        unique : true

    }

)


export const AttributeOption = mongoose.model("AttributeOption",attributeOptionSchema)
import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({

    // id
    parentCategoryId : {

        type : mongoose.Schema.Types.ObjectId,
        ref : "Category",
        required : true,
        index : true,

    },

    level : {

        type : Number,
        default : 0,
        min : 0,

    },

    // identity

    name : {

        type : String,
        trim : true,
        required : true,
        minlength : 2,
        maxlength : 150,

    },

    description : {

        type : String,
        trim : true,
        default : null,
        maxlength : 150,

    },

    slug : {

        type : String,
        trim : true,
        required : true,
        lowercase : true,
        unique : true,
        match : /^[a-z0-9]+(?:-[a-z0-9]+)*$/

    },

    // image 

    imageUrl : {

        type : String,
        default : null

    },

    // status

    status : {

        type : String,
        enum: [

            "active",
            "inactive",
            "draft",
            "deleted",
            "archived",

        ],
        default : "draft",
        index : true

    },

    // sort

    sortOrder : {

        type : Number,
        default : 0,
        index : true
        
    },

    featured : {

        type : Boolean,
        default : false,
        index :  true

    },

    // seo

    seo : {

        metaTitle : {

            type : String,
            trim : true,
            maxlength :150,
            default : null
            
        },
        
        metaDescription : {

            type : String,
            trim : true,
            maxlength : 500,
            default : null
            
        },


    },

    // 

    deletedAt : {

        type : Date,
        default : null,
        index : true

    },

    


},

{

    timestamps : true

}

)


export const Category = mongoose.model("Category",categorySchema)
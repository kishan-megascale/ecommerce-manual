import mongoose from "mongoose";

const productVariantSchema = new mongoose.Schema(
  {
    // --------------------------------
    // PRODUCT RELATIONSHIP
    // --------------------------------

    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },

    // --------------------------------
    // SKU
    // --------------------------------

    sku: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
      maxlength: 100,
    },

    // --------------------------------
    // BARCODE / GTIN
    // --------------------------------

    barcode: {
      type: String,
      trim: true,
      default: null,
    },

    gtin: {
      type: String,
      trim: true,
      default: null,
    },

    // --------------------------------
    // VARIANT OPTIONS
    // --------------------------------

    options: {
      type: Map,
      of: String,
      default: {},
    },

    // --------------------------------
    // PRICING
    // --------------------------------

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    compareAtPrice: {
      type: Number,
      default: null,
      min: 0,
    },

    // --------------------------------
    // PHYSICAL INFORMATION
    // --------------------------------

    weight: {
      value: {
        type: Number,
        default: null,
        min: 0,
      },

      unit: {
        type: String,
        enum: ["g", "kg"],
        default: "g",
      },
    },

    // --------------------------------
    // VARIANT MEDIA
    // --------------------------------

    images: [
      {
        url: {
          type: String,
          required: true,
        },

        altText: {
          type: String,
          trim: true,
          maxlength: 300,
          default: null,
        },

        sortOrder: {
          type: Number,
          default: 0,
        },
      },
    ],

    // --------------------------------
    // STATUS
    // --------------------------------

    status: {
      type: String,
      enum: [
        "draft",
        "active",
        "inactive",
        "archived",
        "deleted",
      ],
      default: "draft",
      index: true,
    },

    // --------------------------------
    // SOFT DELETE
    // --------------------------------

    deletedAt: {
      type: Date,
      default: null,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// --------------------------------
// SKU UNIQUENESS
// --------------------------------

productVariantSchema.index(
  {
    sku: 1,
  },
  {
    unique: true,
  }
);

// --------------------------------
// PRODUCT + STATUS
// --------------------------------

productVariantSchema.index({
  productId: 1,
  status: 1,
});

const ProductVariant = mongoose.model(
  "ProductVariant",
  productVariantSchema
);

export default ProductVariant;
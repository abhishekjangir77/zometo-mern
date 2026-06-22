const { default: mongoose, Schema } = require("mongoose");

const foodpartnerSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    restaurantName:{
      type:String,
      required:true
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone:{
      type : Number,
      required:true
    },
    password: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

const foodPartnerModel = mongoose.model("foodPartner", foodpartnerSchema);
module.exports = foodPartnerModel;

import mongoose from "mongoose";

const addressSchema = mongoose.Schema({
    house: { type: String},
    street: { type: String},
    area: { type: String},
    district: { type: String},
    state: { type: String},
    pinCode: { type: Number}
});

const addressData = mongoose.model("address",addressSchema)

export default addressData;
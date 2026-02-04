import mongoose from "mongoose";

const foodSchema = mongoose.Schema({
    "Restaurant Name": { type: String, required: true },
    "Dining Rating": { type: String, required: true },
    "Delivery Rating": { type: String, required: true },
    "Dining Votes": { type: String, required: true },
    "Delivery Votes": { type: String, required: true },
    "Cuisine ": { type: String, required: true },
    "Place Name": { type: String, required: true },
    "City": { type: String, required: true },
    "Item Name": { type: String, required: true },
    "Votes": { type: String, required: true },
    "Prices": { type: String, required: true }
})

const foodData = mongoose.model("foods",foodSchema)

export default foodData;
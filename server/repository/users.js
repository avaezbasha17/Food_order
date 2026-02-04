import mongoose from "mongoose"

const usersSchema = mongoose.Schema({
    name:String,
    email:String,
    admin:Boolean,
    phoneNumber:String,
    password:String,
    order:Array,
    deleted:Boolean,
    cart:Array,
    address:[{ type: mongoose.Schema.Types.ObjectId}],
    order:Array
})

const usersData = mongoose.model("Users",usersSchema)

export default usersData

import express, { response } from 'express'
import mongoose from 'mongoose'
import cros from 'cors'
import bodyParser from 'body-parser'
import User from './repository/users.js'
import Food from './repository/foods.js'
import Address from './repository/address.js'
import axios from 'axios'

const app = express()

mongoose.connect("mongodb://127.0.0.1:27017/food_order")
mongoose.connection
    .once("open", () => { console.log("MongoDB is connected"); })
    .on("error", () => { console.log("MongoDB is Not connected"); })

app.use(cros())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

app.post("/getUserEmailandPhone", (req, res) => {
    const { email, phone } = { ...req.body };
    User.find({ $or: [{ email: email }, { phoneNumber: phone }] })
        .then(data => res.json(data))
        .catch(err => res.json(err))
})

app.post("/addUser", (req, res) => {
    obj.deleted = false
    obj.address = []
    obj.cart = []
    obj.order = []
    const newData = new User(obj)
    newData.save()
        .then(data => { res.json(data) })
        .catch(err => res.json(err))
})

app.post("/getUserEmailorPhone", (req, res) => {
    const { data, type } = { ...req.body }
    let query = {};
    query[type] = data;
    User.aggregate([
        { $match: query },
        {
            $lookup: {
                from: 'addresses',
                localField: 'address',
                foreignField: '_id',
                as: 'addressDetails'
            }
        }
    ])
        .then(result => { res.json(result); })
        .catch(err => res.json(err))
})

app.post('/getFoods', (req, res) => {
    Food.aggregate([{ $group: { _id: { "Restaurant Name": "$Restaurant Name", "Delivery Rating": "$Delivery Rating" } } }, { $project: { _id: 0, "Restaurant Name": "$_id.Restaurant Name", "Delivery Rating": "$_id.Delivery Rating" } }])
        .then(data => {
            res.json(data)
        })
        .catch(err => res.json(err))
})

app.post('/getFoodItem', (req, res) => {
    const item = req.body.ItemName
    Food.find({ "Item Name": { $regex: `${item}`, $options: "i" } })
        .then(data => res.json(data))
        .catch(err => res.json(err))
})

app.post('/getSingleFoodItem', (req, res) => {
    Food.find({ _id: req.body.id })
        .then(data => res.json(data))
        .catch(err => res.json(err))
})

app.post(`/addToCart`, (req, res) => {
    const { id, userId, count } = { ...req.body.payload }
    User.updateOne({ _id: userId }, { $push: { cart: { id, count } } })
        .then(data => res.json(data))
        .catch(err => res.json(err))
})

app.post('/getCart', async (req, res) => {
    const cart = req.body.cart;
    let result = [];
    try {
        const promises = cart.map((x) =>
            axios.post(`http://localhost:4000/getSingleFoodItem`, { id: x.id })
        );
        const responses = await Promise.all(promises);
        result = responses.map(response => response.data[0]);
        return res.json(result);
    } catch (err) {
        return res.json(err);
    }
});

app.post('/removeCart', (req, res) => {
    const { id, userId } = { ...req.body }
    User.updateOne({ _id: userId }, { $pull: { cart: { id: id } } })
        .then(data => { if (data.modifiedCount === 1) return res.json("Success") })
        .catch(err => res.json(err))
})

app.post('/addAddress', (req, res) => {
    const obj = { ...req.body }
    const userId = req.body.userId
    delete obj.userId
    const address = new Address(obj)
    address.save(req.body)
        .then(data => {
            User.updateOne({ _id: userId }, { $push: { address: data._id } })
                .then(data1 => res.json({ data1, data }))
                .catch(err => res.json(err))
        })
        .catch(err => console.log(err))
})

app.post('/removeAddress', (req, res) => {
    const { id, userId } = { ...req.body }
    User.updateOne({ _id: userId }, { $pull: { address: id } })
        .then(data => {
            (data.modifiedCount == 1) ? (
                Food.deleteOne({ _id: id })
                    .then(data1 => res.json(data.acknowledged))
                    .catch(err => res.json(err))
            ) : (console.log("Not deleted"))
        })
        .catch(err => console.log(err))
})

app.listen(4000, () => console.log("Server is up on 4000"))


const mongoose = require('mongoose');
require("dotenv").config();

mongoose.connect(process.env.MONGO_URL)


const LinkSchema = new mongoose.Schema({

    id : String ,
    source : String,
    target : String ,
    bw : Number,
    lt : Number

})


const DeviceSchema = new mongoose.Schema({

    id : String ,
    label : String 

})

const Link = mongoose.model('Link', LinkSchema, "Links");

const Device = mongoose.model("Device", DeviceSchema, "Devices");

module.exports = {
    Link, 
    Device
};
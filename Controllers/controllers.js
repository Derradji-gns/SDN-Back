
const mongoose = require('mongoose');
const { Link, Device } = require('../models/models');



const getdevices = async (req, res)=> {

    const Data = await Device.find();
    res.json(Data);


}

const healthCheck = async (req, res) => {
  try {
    // This creates real activity on MongoDB
    await Device.findOne();

    res.status(200).json({
      ok: true,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      error: error.message,
    });
  }
};


const InsertDevice = async (req, res) => {
    const data = req.body;
    const newDevice = await new Device(data);
    newDevice.save();
    res.json(newDevice);
}


const getLinks = async (req, res) => {
   const data = await Link.find();
    res.json(data);
};



const InsertLink = async (req, res) => {
    const Data = req.body;
    const newLink = await new Link(Data);
    newLink.save();
    res.json(newLink);
}

const getNodes = async (req, res) => {
    const Devices = await Device.find();
    const Links = await Link.find();

    res.json({
        Devices,
        Links
    })
}






module.exports = {
    getLinks,
    InsertLink,
    getdevices,
    InsertDevice,
    getNodes,
    healthCheck
}

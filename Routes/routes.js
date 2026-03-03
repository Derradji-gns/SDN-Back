const express = require("express");

const router = express.Router();
const asyncWrapper = require('../wraper/wraper')

const  {getLinks, InsertLink, getdevices, InsertDevice, getNodes}  = require('../Controllers/controllers');


router.route('/Devices')
 .get(asyncWrapper(getdevices))
 .post(asyncWrapper(InsertDevice))
 

router.route('/Links')
  .get(asyncWrapper(getLinks))
  .post(asyncWrapper(InsertLink))


router.route('/Topology')
 .get(asyncWrapper(getNodes))

module.exports= router ;
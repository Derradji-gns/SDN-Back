const express = require("express");
const router = require("./Routes/routes");
const cors = require("cors");
require("dotenv").config();
const app = express();




app.use(cors())
app.use(express.json());
app.use('/', router);



app.listen(process.env.PORT, () => {
    console.log("listening on this port");
})

const express = require("express");
const app = express();

const {UserRoutes} = require('./routes/user.routes.js')


app.use('/',UserRoutes)


module.exports = app;
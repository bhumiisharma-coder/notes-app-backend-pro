const mongoose = require('mongoose');;
const express = require('express');
const Usercontrollers = require('../controller/auth.controllers');
const routes = express.Router();

routes.post("/register", Usercontrollers.register);
routes.post("/login", Usercontrollers.login);

module.exports = routes;

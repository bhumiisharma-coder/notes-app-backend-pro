
const express = require('express');
const upload = require("../middleware/upload");

const notesroutes = express.Router();
const  notescontrollers = require("../controller/notes.controllers");

const checkisAuth = require('../middleware/auth');

notesroutes.get("/getnote", checkisAuth, notescontrollers.getallnotes);
notesroutes.post("/createnote", checkisAuth, upload.single("img"), notescontrollers.createnotes);
notesroutes.delete("/deletenote/:id", checkisAuth, notescontrollers.deleteNote);

module.exports = notesroutes;
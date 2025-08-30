const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  color: { type: String, required: true },
  img: {
    data: Buffer,
    contentType: String
  },
  userID: {
    type: String,
    required: true
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
},{
       timestamps: true,
       versionKey: false
});

const Note = mongoose.model("Note", noteSchema);

module.exports = Note;

const Notes = require("../model/notes.model");

const notescontrollers = {
  createnotes: async (req, res) => {
    try {
         console.log("Uploaded file:", req.file); // Debugging line
      const { title, content, color } = req.body;

      const newNote = new Notes({
        title,
        content,
        color,
        userID: req.user.id,
        img: req.file
          ? {
              data: req.file.buffer,
              contentType: req.file.mimetype
            }
          : null
      });

      await newNote.save();
      res.status(201).json(newNote);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to create note" });
    }
  },

  getallnotes: async (req, res) => {
    try {
      const notes = await Notes.find();
      res.status(200).json(notes);
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve notes" });
    }
  },

  deleteNote: async (req, res) => {
    const { id } = req.params;
    try {
      const deletedNote = await Notes.findByIdAndDelete(id);
      if (!deletedNote) {
        return res.status(404).json({ error: "Note not found" });
      }
      res.status(200).json({ message: "Note deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete note" });
    }
  }
};

module.exports = notescontrollers;

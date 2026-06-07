const express = require("express");
const router = express.Router();

const Playlist = require("../models/PlaylistModel");

// GET
router.get("/", async (req, res) => {
  try {
    const playlists = await Playlist.find();
    res.json(playlists);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST
router.post("/", async (req, res) => {
  try {
    const playlist = await Playlist.create(req.body);

    res.status(201).json(playlist);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;

//PUT
router.put("/:id", async (req, res) => {
  try {
    const updatedPlaylist = await Playlist.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedPlaylist) {
      return res.status(404).json({ message: "Playlist not found" });
    }

    res.json(updatedPlaylist);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//DELETE
router.delete("/:id", async (req, res) => {
  try {
    const deletedPlaylist = await Playlist.findByIdAndDelete(req.params.id);

    if (!deletedPlaylist) {
      return res.status(404).json({ message: "Playlist not found" });
    }

    res.json({ message: "Playlist deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
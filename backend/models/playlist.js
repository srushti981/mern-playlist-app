const mongoose = require("mongoose");

const playlistSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    artist: {
      type: String,
      required: true,
    },
    genre: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Playlist", playlistSchema);
const cors = require("cors");
const express = require("express");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
const playlistRoutes = require("./routes/playlistRoutes");
app.use("/api/playlists", playlistRoutes);

app.get("/", (req, res) => {
    res.send("Playlist API is running 🚀");
});

const PORT = process.env.PORT || 5000;

app.use("/api/playlists", playlistRoutes);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
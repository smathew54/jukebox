import express from "express";
import {
 
    getPlaylists,
    getPlaylistsId
} from "../db/queries/songs.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    console.log("inside the playlists api");
    const playlists = await getPlaylists();
    res.status(200).send(playlists);
  } catch (error) {
    console.error(error);
    res.status(400).send("Error retrieving playlists");
  }
})
.post("/", async (req, res) => {
    try {
      console.log("inside the playlists api");
      const playlists = await getPlaylists();
      res.status(201).send(playlists);
    } catch (error) {
      console.error(error);
      res.status(400).send("Error retrieving playlists");
    }
  });

router.get("/:id", async (req, res) => {
    try {
      console.log("inside the playlists api");
      if (!req.params) {
        return res.status(400).send("No parameters provided");
      }
        const { id } = req.params;
        if (id === undefined) {
        return res.status(400).send("ID parameter is missing");
      }
      if (isNaN(Number(id))) {
        return res.status(400).send("ID must be a number");
      }
      console.log("Playlist ID:", id); // Debugging line
      if (!id) {
        return res.status(400).send("Playlist ID is required");
      }
      const playlist = await getPlaylistsId(id);
      if (playlist.length === 0) {
        return res.status(404).send("Playlist not found");
      }
      res.status(200).send(playlist);
    } catch (error) {
      console.error(error);
      res.status(400).send("Error retrieving playlist");
    }
  });

  router.get("/:id/tracks", async (req, res) => {
    try {
      console.log("inside the playlists api");
      if (!req.params) {
        return res.status(400).send("No parameters provided");
      }
        const { playlist_id } = req.params;
        if (playlist_id === undefined) {
        return res.status(400).send("ID parameter is missing");
      }
      if (isNaN(Number(playlist_id))) {
        return res.status(400).send("ID must be a number");
      }
      console.log("Playlist ID:", playlist_id); // Debugging line
      if (!playlist_id) {
        return res.status(400).send("Playlist ID is required");
      }
      const playlist = await getPlaylistsId(playlist_id);
      if (playlist.length === 0) {
        return res.status(404).send("Playlist not found");
      }
      res.status(200).send(playlist);
    } catch (error) {
      console.error(error);
      res.status(400).send("Error retrieving playlist");
    }
  });

export default router;
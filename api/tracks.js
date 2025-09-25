import express from "express";
import {
 
  getTracks,
  getTracksId
} from "../db/queries/songs.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    console.log("inside the tracks api");
    const tracks = await getTracks();
    if (!tracks) {
        return res.status(404).send("Track not found");
      }
    res.status(200).send(tracks);
  } catch (error) {
    console.error(error);
    res.status(400).send("Error retrieving tracks");
  }
})
.post("/", async (req, res) => {
    try {
      console.log("inside the post tracks api");
      const tracks = await getTracks();
      if (!tracks) {
          return res.status(404).send("Track not found");
        }
      res.status(200).send(tracks);
    } catch (error) {
      console.error(error);
      res.status(400).send("Error post tracks");
    }
  }); 

router.get("/:id", async (req, res) => {
    try {
      console.log("inside the tracks api");
      if (!req.params) {
        return res.status(400).send("No parameters provided");
      }
      const { id } = req.params;
      if (isNaN(Number(id))) {
        return res.status(400).send("ID must be a number");
      }
      const tracks = await getTracksId(id);
      if (!tracks || tracks.length === 0) {
         return res.status(404).send("Track not found");
       }
      res.status(200).send(tracks);
    } catch (error) {
      console.error(error);
      res.status(400).send("Error retrieving tracks");
    }
  }); 
  


export default router;
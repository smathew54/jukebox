import express from "express";
import playlistsRoutes from "./api/playlists.js"
import tracksRoutes from "./api/tracks.js"

const app = express()
app.use(express.json());


app.route("/").get((req, res) => {
    res.send("I am in my app.js file")
})

app.use("/playlists", playlistsRoutes)
app.use("/tracks", tracksRoutes)

export default app;

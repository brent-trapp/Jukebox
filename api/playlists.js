import express from "express";
const router = express.Router();
export default router;

import { createPlaylistTracks } from "#db/queries/playlistsTracks";
import {
  getPlaylistById,
  getPlaylists,
  createPlaylist,
  getTracksByPlaylistId,
  addTrackToPlaylist,
} from "#db/queries/playlists";

router.get("/", async (req, res) => {
  const playlists = await getPlaylists();
  res.json(playlists);
});

router.post("/", async (req, res) => {
  if (!req.body) {
    return res.status(400).json("Request must have a body");
  }
  const { name, description } = req.body;
  if (!name || !description) {
    return res.status(400).json("Request body is missing required field(s)");
  }
  const playlist = await createPlaylist(name, description);
  res.status(201).json(playlist);
});

router.param("id", async (req, res, next, id) => {
  const playlist = await getPlaylistById(id);
  if (!playlist) return res.status(404).json("Playlist not found.");

  req.playlist = playlist;
  next();
});

router.get("/:id", async (req, res) => {
  res.json(req.playlist);
});

router.get("/:id/tracks", async (req, res) => {
  const tracks = await getTracksByPlaylistId(req.playlist.id);
  res.json(tracks);
});

router.post("/:id/tracks", async (req, res) => {
  if (!req.body) {
    return res.status(400).json("Request must have a body");
  }
  const { trackId } = req.body;
  if (!trackId) {
    return res.status(400).json("Request body is missing required field(s)");
  }
  const playlistTrack = await createPlaylistTracks(req.playlist.id, trackId);
  res.status(201).json(playlistTrack);
});

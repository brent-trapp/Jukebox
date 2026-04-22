import express from "express";
const app = express();
export default app;

import morgan from "morgan";

import playlistsRouter from "#api/playlists";
import tracksRouter from "#api/tracks";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan("dev"));

app.use("/playlists", playlistsRouter);
app.use("/tracks", tracksRouter);

app.use((err, req, res, next) => {
  if (err.code === "22P02") {
    return res
      .status(400)
      .json("Data type entered is not consistent with schema");
  }
  if (err.code === "23505") {
    return res.status(400).json("Unique violation, track already on playlist");
  }
  if (err.code === "23503") {
    return res
      .status(400)
      .json("Foreign key violation, track or playlist doesn't exist");
  }

  next(err);
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Sorry! Something went wrong.");
});

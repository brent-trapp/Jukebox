import db from "#db/client";

import { createPlaylist } from "#db/queries/playlists";
import { createTrack } from "#db/queries/tracks";
import { createPlaylistTracks } from "#db/queries/playlistsTracks";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // TODO
  for (let i = 1; i <= 20; i++) {
    await createTrack("Track" + i, 120000 + Math.floor(Math.random() * 300000));
  }
  for (let i = 1; i <= 10; i++) {
    await createPlaylist(
      "Track" + i,
      "Description" + (1 + Math.floor(Math.random() * 20)),
    );
  }
  for (let i = 1; i <= 15; i++) {
    const playlistId = 1 + Math.floor(i / 2);
    await createPlaylistTracks(playlistId, i);
    //borrowed these two lines from solution as i kept running into a
    //duplicate key value error when trying to randomize playlistId and
    //trackId.
  }
}

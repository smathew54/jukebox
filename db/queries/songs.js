import db from "#db/client";

export async function createPlaylist({ name, description }) {
  // TODO
  const sql = `
    INSERT INTO playlists (name, description)
    VALUES ($1, $2) RETURNING *`;

  const {
    rows: [playlist],
  } = await db.query(sql, [name, description]);
  return playlist;
}

export async function createTracks({ name, duration_ms }) {
  // TODO
  const sql = `
        INSERT INTO tracks (name, duration_ms)
        VALUES ($1, $2) RETURNING *`;

  const {
    rows: [track],
  } = await db.query(sql, [name, duration_ms]);
  return track;
}

export async function createPlaylistsTracks({ id, track_id }) {
  // TODO
  const sql = `
    INSERT INTO playlists_tracks (playlist_id, track_id)
    VALUES ($1, $2) RETURNING *`;

  const {
    rows: [playlistTrack],
  } = await db.query(sql, [id, track_id]);
  return playlistTrack;
}

export async function getTracks() {
  // TODO
  const sql = `
      SELECT * FROM tracks`;

  const { rows: tracks } = await db.query(sql);
  return tracks;
}

export async function getTracksId(id) {
  // TODO
  const sql = `
      SELECT * FROM tracks 
      WHERE id = $1`;

  const { rows: tracks } = await db.query(sql, [id]);
  return tracks;
}

export async function getPlaylists() {
  // TODO
  const sql = `
      SELECT * FROM playlists`;

    const { rows: playlists } = await db.query(sql);
    return playlists;
}

export async function getPlaylistsId(id) {
  // TODO
  const sql = `
      SELECT * FROM playlists 
      WHERE id = $1`;

    const { rows: playlists } = await db.query(sql, [id]);
    return playlists;
}
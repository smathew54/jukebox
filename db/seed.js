import db from "#db/client";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");
import { faker } from '@faker-js/faker';
import { createPlaylist, createTracks, createPlaylistsTracks } from "../db/queries/songs.js";



//create the function somewhat here
// const { name, type } = req.body;

// let mId = await getMovieId(name);
// const gId = await getGenreId(type);

// if (!mId || !mId.id) {
//   mId = await insertMovie(name);
// }
// console.log(gId.id);
// console.log(mId);
// const respose = await addMovie({ mId, gId });
// res.status(200).send(respose);
// } catch (error) {
// console.error(error);
// res.status(400).send(error);
// }

//create tracks function

//create playlist function

const PLAYLIST = []
const TRACKS = []

async function seed() {
  // TODO
  //create the playlist
  for (let i =0; i < 15; i++) {
    const name = faker.music.songName();
    const description = faker.lorem.sentence();
    const salary = faker.helpers.rangeToNumber({min:10000, max:200000});
  try {
    const response = await createPlaylist({name, description })
    console.log(response)
  }
  catch(error){
    console.error(error)
  }}
  for (let i =0; i < 20; i++) {
    const tracks = faker.music.songName();
    const duration_ms = faker.number.int({ min: 180, max: 300 }); 
    try {
      const response = await createTracks({ name:tracks, duration_ms });
      console.log(response);
    } catch (error) {
      console.error(error);
    }
  }
    for (let i = 1; i <= 15; i++) {

        await createPlaylistsTracks({ id: i, track_id: i });
      }
    }


import { EdgeTTS } from "node-edge-tts";
import ffmpeg from "fluent-ffmpeg";
import os from "os";
import fs from "fs";
import path from "path";
import { Writable } from "stream";

async function generateEdgeTtsPcm(text, voiceName) {
  const tmpMp3 = path.join(os.tmpdir(), `tts_${Date.now()}_${Math.random().toString(36).substring(7)}.mp3`);
  
  const tts = new EdgeTTS({
    voice: voiceName,
  });

  await tts.ttsPromise(text, tmpMp3);

  return new Promise((resolve, reject) => {
    const bufs = [];
    const outputStream = new Writable({
      write(chunk, encoding, callback) {
        bufs.push(chunk);
        callback();
      },
    });

    ffmpeg(tmpMp3)
      .format("s16le")
      .audioFrequency(24000)
      .audioChannels(1)
      .on("error", (err) => {
        console.error("FFMPEG Edge error", err);
        fs.unlink(tmpMp3, () => {});
        reject(err);
      })
      .on("end", () => {
        fs.unlink(tmpMp3, () => {});
        resolve(Buffer.concat(bufs));
      })
      .pipe(outputStream);
  });
}

generateEdgeTtsPcm("Hello there this is a test", "my-MM-NilarNeural")
  .then(buf => console.log("Success Edge", buf.length))
  .catch(err => console.error("Outer Catch", err));

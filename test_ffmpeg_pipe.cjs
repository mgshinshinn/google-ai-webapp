const ffmpeg = require('fluent-ffmpeg');
const { Writable } = require('stream');

const bufs = [];
const outputStream = new Writable({
  write(chunk, encoding, callback) {
    bufs.push(chunk);
    callback();
  },
});

ffmpeg('test.mp3')
  .format("s16le")
  .audioFrequency(24000)
  .audioChannels(1)
  .on("error", (err) => {
    console.error("FFMPEG ERROR", err);
  })
  .on("end", () => {
    console.log("FFMPEG END", bufs.length);
  })
  .pipe(outputStream);

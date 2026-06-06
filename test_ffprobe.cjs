const ffmpeg = require('fluent-ffmpeg');
ffmpeg('test.mp3').ffprobe((err, data) => {
  if (err) console.error(err);
  else console.log(data);
});

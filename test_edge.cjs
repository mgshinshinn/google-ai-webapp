const { EdgeTTS } = require('node-edge-tts');

async function test() {
  const tts = new EdgeTTS({
    voice: 'my-MM-NilarNeural',
    lang: 'my-MM',
    outputFormat: 'audio-24khz-48kbitrate-mono-mp3'
  });
  
  await tts.ttsPromise('မင်္ဂလာပါ။ ဘယ်လိုနေလဲ။', './output.mp3');
  console.log("Done");
}

test().catch(console.error);

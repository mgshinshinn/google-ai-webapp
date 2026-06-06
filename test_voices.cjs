const { EdgeTTS } = require('node-edge-tts');
const edge = new EdgeTTS();
edge.getVoices().then(voices => {
  console.log(JSON.stringify(voices.filter(v => v.Locale.startsWith('my'))));
});

const text = 'မင်္ဂလာပါ';
const voiceName = 'v1';
fetch("https://sai-myanmar-tts-pro.onrender.com/api/tts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text, voice: voiceName, speed: "0", pitch: "0" }),
}).then(r => console.log(r.status, r.headers.get('content-type'))).catch(console.error);

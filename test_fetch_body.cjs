const fs = require('fs');
fetch("https://sai-myanmar-tts-pro.onrender.com/api/tts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text: "မင်္ဂလာပါ", voice: "v1", speed: "0", pitch: "0" }),
})
.then(r => r.arrayBuffer())
.then(ab => {
  fs.writeFileSync('test.mp3', Buffer.from(ab));
  console.log("Done calling API");
});

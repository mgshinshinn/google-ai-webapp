fetch("https://sai-myanmar-tts-pro.onrender.com/api/tts", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text: "Hello", voice: "v1", speed: "0", pitch: "0" }),
})
.then(r => r.text())
.then(t => console.log(t.substring(0, 100)));

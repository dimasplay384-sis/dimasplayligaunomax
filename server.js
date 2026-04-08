const express = require('express');
const axios = require('axios');
const app = express();

let m3u8Url = "";

// 🔥 headers para evitar bloqueos
const headers = {
  "User-Agent": "Mozilla/5.0",
  "Referer": "https://la14hd.com/"
};

async function updateStream() {
  try {
    const res = await axios.get(
      'https://la14hd.com/vivo/canal.php?stream=liga1max',
      { headers }
    );

    const html = res.data;

    const match = html.match(/https?:\/\/[^\s'"]+\.m3u8[^\s'"]*/);

    if (match) {
      if (m3u8Url !== match[0]) {
        console.log("Nuevo M3U8:", match[0]);
      }
      m3u8Url = match[0];
    }

  } catch (err) {
    console.error("Error obteniendo stream:", err.message);
  }
}

// 🔥 primera carga inmediata
updateStream();

// 🔥 actualizar más rápido (10s)
setInterval(updateStream, 10000);

// endpoint
app.get('/get-stream', (req, res) => {
  res.json({ url: m3u8Url });
});

// archivos estáticos
app.use(express.static('.'));

// 🔥 puerto compatible con Railway
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Servidor en puerto " + PORT));
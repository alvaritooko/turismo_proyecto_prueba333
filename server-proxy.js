// Servidor proxy simple para evitar CORS
const express = require('express')
const cors = require('cors')
const fetch = require('node-fetch')

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// Endpoint para obtener eventos
app.get('/api/eventos', async (req, res) => {
  try {
    const response = await fetch('https://turismoposadas.tur.ar/agenda/turismo/categoria/ferias-y-exposiciones/lista/?ical=1')
    const data = await response.text()
    res.setHeader('Content-Type', 'text/plain')
    res.send(data)
  } catch (error) {
    console.error('Error fetching events:', error)
    res.status(500).json({ error: 'Error al obtener eventos' })
  }
})

app.listen(PORT, () => {
  console.log(`Proxy server running on http://localhost:${PORT}`)
}) 
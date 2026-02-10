const express = require('express')
const cors = require('cors')
const app = express()
const port = 3333

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  return res.json({
    menssage: "Olá, mundo. Estou utilizando IA"
  })
})

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`)
})
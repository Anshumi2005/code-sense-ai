const express = require('express')

const app = express()
const PORT = 5000

app.use(express.json())

app.get('/', (req, res) => {
  res.send('CodeSense AI Backend is running!')
})

app.post('/api/test', (req, res) => {
    const { message } = req.body
  
    res.json({
      success: true,
      receivedMessage: message
    })
  })

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
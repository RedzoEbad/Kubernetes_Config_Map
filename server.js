require('dotenv').config()
const express = require('express')

const app = express()

// view engine
app.set('view engine', 'ejs')

// static files
app.use(express.static('public'))

// route
app.get('/', (req, res) => {
  res.render('index', {
    appName: process.env.APP_NAME,
    message: process.env.MESSAGE
  })
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

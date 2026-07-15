const express = require("express")
const cors = require("cors")
const routes = require("./routes/beneficioRoutes")

const app = express()

app.use(cores())
app.usa(express.json())
app.use(routes)

module.exports = app

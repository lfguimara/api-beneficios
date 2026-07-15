require("dotenv").config()
const app = require("./app")
const sequelize = require("./config/database")

const PORT = 3011



sequelize.sync()


app.listen(PORT,()=>{
    console.log(`Microserviço iniciado na porta ${PORT}`)
})
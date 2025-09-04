const express= require('express')
const todoRoutes = require("./src/routes/todos.js");
const cors=require('cors')

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static('public'))
app.use(cors())

app.use('/todos', todoRoutes)

app.set('port',process.env.PORT || 3000 )

module.exports=app
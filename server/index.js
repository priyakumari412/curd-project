let express = require('express')
let mongoose = require('mongoose')
let cors = require('cors')
const { allroutes } = require('./routes/allroutes')

let app = express()
app.use(express.json())
require('dotenv').config()


mongoose.connect(process.env.dburl).then(() =>
    console.log('database connected...')
)

app.use(cors())
app.use('/user' , allroutes )

app.listen(process.env.port,() => console.log('server running....'))
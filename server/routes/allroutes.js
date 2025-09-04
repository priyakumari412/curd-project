let express = require('express')
const { insertdata, getdata, deldata, updata, findrow } = require('../controllers/web/controllers')
let allroutes = express.Router()

allroutes.post('/insertdata', insertdata)
allroutes.get('/getdata', getdata)
allroutes.delete('/deldata/:id', deldata)
allroutes.get('/findrow/:id', findrow)
allroutes.put('/updata/:id', updata)

module.exports = {allroutes}
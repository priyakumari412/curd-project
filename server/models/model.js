let mongoose = require('mongoose')

let Schema = mongoose.Schema({
    Name:{
        type : String,
        required : true
    },
    Email:{
        type : String,
        required : true,
        unique: true
    }
})

let datamodel = mongoose.model('formentry', Schema)

module.exports = {datamodel}
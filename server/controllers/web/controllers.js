const { datamodel } = require("../../models/model");

let insertdata = (req, res) => {
    let { name, email } = req.body
    let insert = new datamodel(
        {
            Name: name,
            Email: email
        }
    )
    insert.save()
    res.send({
        status: 1,
        msg: 'data inserted...',
        inserted: insert
    })
}

let getdata = async (req, res) => {
    let get = await datamodel.find()
    res.send(
        {
            status: 1,
            msg: 'data seen',
            formlist: get
        }
    )
}

let deldata = async (req, res) => {
    let { id } = req.params
    let deleterow = await datamodel.deleteOne({ _id: id })
    res.send({
        status: 1,
        msg: 'data deleted...',
        delrsps: deleterow
    })
}

let findrow = async (req, res) => {
    let { id } = req.params
    let find = await datamodel.findOne({ _id: id })
    res.send({
        status: 1,
        msg: 'data found',
        resps: find
    })
}

let updata = async (req, res) => {
    let { id } = req.params
    let { name, email } = req.body
      console.log(req.body)
    let obj = {
        Name: name,
        Email: email,
    }
    let update = await datamodel.updateOne({ _id: id }, obj)

    res.send({
        status: 1,
        msg: 'data updated',
        update

    })
}
module.exports = { insertdata, getdata, deldata, findrow, updata }
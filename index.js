const express = require('express')
const mongoose = require('mongoose')

var app = express()

app.use(express.json())

mongoose.connect('mongodb+srv://yzac1569_db_user:A5jYuSl0cpE4lmTc@cluster0.ep5pt3f.mongodb.net/STUD?retryWrites=true&w=majority&appName=Cluster0')
    .then(() => console.log('Connected'))
    .catch((err) => console.log(err))

var stud = mongoose.model("stud", mongoose.Schema(
    {
        Name: String,
        Age: Number,
        Course: String,
        Department: String
    }
))

app.get('/', async (req, res) => {
    try {
        var data = await stud.find()
        res.send(data)
    } catch (error) {
        console.log(error)
    }
})

app.post('/add', async (req, res) => {
    try {
        await stud(req.body).save()
        res.send('Data Saved!')
    } catch (error) {
        console(error)
    }
})

app.put('/update/:id', async (req, res) => {
    await stud.findByIdAndUpdate(req.params.id, req.body)
    res.send("Data Updated", req.body)
})

app.delete('/delete/:id', async (req, res) => {
    await stud.findByIdAndDelete(req.params.id)
    res.send("Data Deleted")
})

app.listen(3000, () => {
    console.log('running on http://localhost:3000')
})
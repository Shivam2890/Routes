require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const User = require('./user')
const cors = require('cors')


const app = express()

app.use(express.json())
app.use(cors())

// const db_uri = "mongodb+srv://shivamkori2999_db_user:YLgUcH7TNqtDv3eg@cluster0.d6yvnnk.mongodb.net/?appName=Cluster0/ai-interviewIq"

// const db_uri = "mongodb+srv://shivamkori2999_db_user:YLgUcH7TNqtDv3eg@cluster0.d6yvnnk.mongodb.net/ai-interviewIq"

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("db connected")
}).catch((err) => console.log(err.message))

app.post("/createUser", async (req, res) => {
    try {
        //get user data form client
        const body = req.body
        console.log(body)

        // User will internally check the all the details
        const newUser = new User(body)

        const userDetails = await newUser.save()
        console.log(userDetails, "userDetails")

        res.status(201).json({ message: "ok" })

    } catch (err) {
        console.log(err.message)
        res.status(500).json({ message: err.message })
    }
})

app.get("/getUsers", async (req, res) => {
    try {
        const users = await User.find()
        console.log(users)
        res.status(200).json({ message: "ok", users })
    } catch (err) {
        console.log(err.message)
        res.send(500).json({ message: err.message })
    }
})
app.get("/getUserbyId/:id", async (req, res) => {

    try {
        const id = req.params.id
        const user = await User.findById(id)
        if (!user) {
            return res.status(401).json({ message: "user is found by this id" })
        }
        console.log(user)
        res.status(200).json({ message: "user by id", user })
    } catch (err) {
        console.log(err.message)
        res.status(500).json({ message: err.message })
    }
})
app.put('/updateUser/:id', async (req, res) => {

    try {
        const id = req.params.id
        if (!id) return res.status(400).json({ message: "Id Required" })
        const { name, age, email, phone } = req.body

        if (!name || !age || !email || !phone) {
            return res.status(400).json({ message: "All Field are requied" })
        }
        const updatedRecord = await User.findByIdAndUpdate(id,
            { name, age, email, phone },
            {
                // returnDocument: "after"
                new: true, // REturn updated Record
                runValidators: true
                //
            }
        )
        if (!updatedRecord) {
            return res.status(404).json({ message: "user not found" })
        }
        res.status(200).json({ message: "ok" })
    } catch (err) {
        console.log(err, 'err.message')
        res.status(500).json({ message: err.message })
    }
})

app.patch('/updateUserRecords/:id', async (req, res) => {

    try {
        const id = req.params.id
        if (!id) return res.status(400).json({ message: "Id Required" })

        const body = req.body
        const updatedUser = await User.findByIdAndUpdate(id, body)

        if (!updatedUser) {
            return res.status(404).json({ message: "user not found" })
        }

        res.status(200).json({ message: "ok" })
    } catch (err) {
        console.log(err.message)
        return res.status(500).json({ message: err.message })
    }
})
app.delete('/deleteById/:id', async (req, res) => {
    try {
        const id = req.params.id
        const user = await User.findByIdAndDelete(id,
            {
                returnDocument: "after",
                runValidators: true
            }
        )
        console.log(user, 'user deleted')
        res.status(201).json({ message: "user deleted" })
    } catch (err) {
        console.log(err.message)
        res.status(500).json({ message: err.message })
    }
})

app.listen(4000, () => console.log('server running on port 4000'))
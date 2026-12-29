const express = require('express')
const cors = require('cors')
const { v4 } = require('uuid')
const jwt = require("jsonwebtoken") // it is a package
const cookieParser = require("cookie-parser")

//push into the github
const app = express()
const blogs = [
    {
        id: 1,
        author: "Shivam",
        heading: "Nature",
        description: "Nature of beauty in mountain",
        body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
    },

    {
        id: 2,
        author: "Luffy",
        heading: "Animal",
        description: "A Movement to save oue nature",
        body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
    },

    {
        id: 3,
        author: "Zoro",
        heading: "Shord-Man",
        description: "Nature of beauty in mountain",
        body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
    },

    {
        id: 4,
        author: "Levi",
        heading: "Swing-Man",
        description: "Nature of beauty in mountain",
        body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
    },

    {
        id: 5,
        author: "Iron-Man",
        heading: "Made of Iron",
        description: "Nature of beauty in mountain",
        body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
    },

    {
        id: 6,
        author: "Deadpool",
        heading: "Red man",
        description: "Nature of beauty in mountain",
        body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
    },
]

//middle to read json and convert that to object and tag it ot req.body
app.use(express.json())
//we are allowing trascation btw broser and sever with cookies
app.use(cors({ origin: "http://localhost:5173", credentials: true, }))
app.use(cookieParser())

//create a token
const secretKey = "My_Jwt_Secret_Key";
function generateJwtToken(id, email) {
    const token = jwt.sign({ id, email }, secretKey)
    // console.log(token)
    return token
}

// generatin two token
const access_secret_key = "access_secret_key"
const refresh_secret_key = "refresh_secret_key"
function generateAccessToken(id, email) {
    return jwt.sign({ id, email }, access_secret_key, { expiresIn: "1m" })
}
function generateRefreshToken(id) {
    return jwt.sign({ id }, refresh_secret_key, { expiresIn: "30d" })
}

//client side se aayega
function verifyToken(req, res, next) {
    // console.log(req.headers.authorization, 'headers')
    try {
        // const token = req.headers.authorization.split(" ")[1];
        // instead of taking data form the localstroage we take from cookies
        console.log(req, "req")
        const token = req.cookies.token
        console.log(token, "this is token")
        // console.log(token, "token")
        if (!token) {
            return res.status(401).json({ message: "Token not exist" })
        }

        //the libary take token and secretkey
        // headers, payload- users data , secret

        // every time we verying something we send the token to verify

        const isValidUser = jwt.verify(token, secretKey)

        if (!isValidUser) {
            return res.status(400).json({ message: "token is not valid" })
        }

        // console.log(isValidUser, 'Middleware for verifying token')

        next()
    } catch (error) {
        console.log(error.message);
        res.status(401).json({ message: error.message })
    }
}

function verifyAccessToken(req, res, next) {
    const authorization = req.headers.authorization // `Bearer token`

    if (!authorization) {
        return res.status(401).json({ message: "Access token not provided" })
    }
    const token = authorization.split(" ")[1]

    // verify if the token is valid
    try {
        const decoded = jwt.verify(token, access_secret_key)
        console.log(decoded, "decoded form jowt token")
        next()
    } catch (err) {
        res.status(401).json({ message: err.message })
    }
}
// verifyToken("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEyMyIsImVtYWlsIjoic2hpdmFtQGdtYWlsLmNvbSIsImlhdCI6MTc3Nzg4ODYyNn0.3njQyQiFygvwL10VcGrReOdBuIkkY9T-bMgqNcIg-NQ")

// generateJwtToken("123", "shivam@gmail.com")
const registeredUsers = []

function verifyRefresh(req, res, next) {
    const refreshToken = req.body.refreshToken
    if (!refreshToken) {
        return res.status(401).json({ message: "Refresh token not provided" })
    }
    const decoded = jwt.verify(refreshToken, refresh_secret_key)
    console.log(decoded, 'decoded data for refresh token')
    req.userId = decoded.id
    next()
}

app.post("/generateAccessToken", verifyRefresh, (req, res) => {
    //check if any user exists with id
    const user = registeredUsers.filter((user) => user.id == req.userId)

    if (!user) {
        return res.status(400).json({ message: "user not found" })
    }
    const newAccessToken = generateAccessToken(user[0].id, user[0].email)
    return res.status(200).json({ accessToken: newAccessToken })

})

app.post("/createUser", (req, res) => {

    //check if user email id already exists
    const isEmailIdExist = registeredUsers.filter((user) => user.email == req.body.email)

    // console.log(req.body)

    if (isEmailIdExist.length) {
        return res.status(400).json({ message: "user already exists" })
    }
    const newUser = {
        id: v4(),
        email: req.body.email,
        password: req.body.password
    }
    //store user data in database/registedUsers
    registeredUsers.push(newUser)
    console.log(registeredUsers, "registered Users")

    res.status(201).json({ message: "ok" })
})


// loginCredentail kr rha hu client se aa rha hai
app.post("/login", (req, res) => {

    const user = registeredUsers.filter((user) => user.email === req.body.email)
    // console.log(user, "filtteed data")
    if (user.length === 0) {
        return res.status(400).json({ message: "user does not exists" })
    }

    // const token = generateJwtToken(user[0].id, user[0].email)
    // console.log(token, "This  is token form login")

    // // we are store token in cookie instead of directly second to localstorage
    // res.cookie("token", token, {
    //     httpOnly: true, // js wont be able to access cookie
    //     secure: false, // false : mean can access cookie through http, true : mean access/send cookie only to secure network ( https)
    //     sameSite: "lax",
    //     maxAge: 60 * 60 * 1000
    // })

    //generating two token access ,refresh
    const accessToken = generateAccessToken(user[0].id, user[0].email)
    const refreshToken = generateRefreshToken(user[0].id)

    console.log(user, "user from login page")
    return res.status(200).json({ message: "ok", accessToken, refreshToken, userDetails: { userId: user[0].id, email: user[0].email } })
})

app.get('/set-cookies', (req, res) => {
    res.cookie('token', "askdjfsd", {
        httpOnly: true,
        secure: false,
        sameSite: 'lax',
        maxAge: 60 * 60 * 1000
    })
    res.send("cookie set")
})

//get all blogs
app.get('/blogs', verifyAccessToken, (req, res) => {

    console.log("inside the blogss")
    // console.log(token, "req headers")

    //if token is not valid  
    // now iam verifying throught next
    // if (!verifyToken(token)) {
    //     res.status(403).json({ message: "Token not valid" })
    //     return
    // }
    console.log(blogs, "outside blogs")
    res.status(200).json({ blogs: blogs })
})

app.get('/getBlogsCount', verifyAccessToken, (req, res) => {
    console.log(res, "res blog count")
    res.status(200).json({ blogscount: blogs.length })
})

app.listen(4000, () => {
    console.log("Server Running On port 4000")
})
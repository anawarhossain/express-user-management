const express = require('express')
const app = express()
const port = process.env.PORT || 8000;

app.get('/', (req, res) => {
    res.send('Hello world')
})

const users = [
    { id:1, name: "john doe", email: "john@gmail.com",},
    { id:2, name: "maw doe", email: "naw@gmail.com",},
    { id:3, name: "kalam", email: "kalam@gmail.com",},
]

app.get('/users', (req, res) => {
    res.send(users)
})

app.get('/products', (req, res) => {
    res.send("this is products")
})


app.listen(port, () => {
    console.log(`Server is running on port ${port}`)
})
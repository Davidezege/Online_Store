const express = require("express");
const dotenv = require("dotenv")

dotenv.config(); //Load environment variables from .env file

const app = express(); //Initialize express
const port = process.env.PORT;

app.get('/users', (req, res) => {
    res.send("Express server is up!!!\n And my name is Unya David Eze");
});

app.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`the user id sent is ${userId}`);
})

app.get('/search', (req, res) => {
    const name = req.query.name;
    res.send(`Searching for ${name}`);
}) // localhost:8000/search?name = John

app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}/users`);
});

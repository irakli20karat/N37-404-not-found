const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.redirect('/home');
});

app.get('/home', (req, res) => {
    res.send('Hello World!');
});

app.get('/about', (req, res) => {
    res.send('This is the about page.');
});

app.use((req, res) => {
    res.status(404).send('გვერდი ვერ მოიძებნა 😢');
});

app.listen(port, () => {
    console.log(`Server running on port`, port);
});
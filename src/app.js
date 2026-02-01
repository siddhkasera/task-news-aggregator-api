const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


const userRoutes = require('../routes/userRoutes.js');
const newsRoutes = require('../routes/newsRoutes.js');

app.use('/users', userRoutes);
app.use('/news', newsRoutes);
app.listen(port, (err) => {
    if (err) {
        return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${port}`);
});

module.exports = app;
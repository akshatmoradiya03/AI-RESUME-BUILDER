const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.listen(3000);
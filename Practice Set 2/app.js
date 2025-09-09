// Core Module
const path = require('path');

// External Module
const express = require('express');
const bodyParser = require('body-parser');

// Local Module
const homeRouter = require('./routes/homeRouter');
const contactRouter = require('./routes/contactRouter');
const rootDir = require('./util/path');

const app = express();

app.use(bodyParser.urlencoded());

app.use(homeRouter);
app.use(contactRouter);

app.use((req, res, next) => {
  res.status(404).sendFile(path.join(rootDir,'views','404.html'));
});

PORT = 3005;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
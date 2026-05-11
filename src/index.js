const express = require('express');
const healthRouter = require('./routes/health');

const app = express();

app.use(healthRouter);

app.listen(3000, () => console.log('listening on 3000'));

module.exports = app;

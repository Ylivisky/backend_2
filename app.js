
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const passport = require('./src/config/passport');
const sessionsRouter = require('./src/routes/sessions');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(passport.initialize());

app.use('/api/sessions', sessionsRouter);

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce_db';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Mongo conectado'))
  .catch(err => console.error('Mongo error', err));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server en puerto ${PORT}`));

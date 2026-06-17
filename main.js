const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db.config');
const User = require('./models/user.model');

dotenv.config();
const app = express();

app.use(cors());
const port = process.env.PORT || 6000;
connectDB()
app.use(express.json());
app.use('/api', require('./routes/index'));


app.listen(port, () => {
    console.log(`App is running at http://localhost:${port}/api`);
});

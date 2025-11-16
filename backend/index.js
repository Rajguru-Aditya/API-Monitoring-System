const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/user');
const cors = require('cors');
const API = require('./models/APIs');

dotenv.config();
connectDB();
const app = express();

app.use(bodyParser.json());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post('/register', async (req, res) => {
    const { name, email, password } = req.body;
    console.log("Registering user...", name, email, password);
    const user = await User.findOne({ email });
    if (user) {
        return res.status(400).json({ message: 'User already exists' });
    }
    const newUser = await User.create({ name, email, password });
    res.status(201).json({ message: 'User registered successfully', newUser });
});

app.post('/check-api', async (req, res) => {
    const { url, method, parameters, headers, body, authType, authToken, userId, description, name } = req.body;
    console.log("Checking API...", url, method, headers, body, authType, authToken);
    // const api = await API.create({ url, method, parameters, headers, body, authType, authToken, user: req.user._id || null });
    const api = await API.create({ url, method, parameters, headers, body, authType, authToken, user: userId, description, name });
    res.status(201).json({ message: 'API checked successfully', api });
});

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
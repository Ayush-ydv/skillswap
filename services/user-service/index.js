const express = require('express');
require('dotenv').config();

const app = express();

// define unique port for user-service
const PORT = process.env.PORT || 5001;

app.use(express.json());

app.get('/status', (req, res) => {
    res.json({ message: " User Service is running" });
})

app.listen(PORT, () => {
    console.log(`User Service is running on port ${PORT}`);

})
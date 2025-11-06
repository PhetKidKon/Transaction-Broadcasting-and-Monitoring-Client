const express = require('express');
const app = express();
const port = 3030;



app.get('/test', (req, res) => {
    res.send('Transaction API is working!');
})

app.listen(port, () => {
    console.log(`Transaction API is running on http://localhost:${port}`);
})
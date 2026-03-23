const express = require('express')
const app = express()
const port = process.env.PORT || 3000;
const studentRoutes = require('./src/routes/studentRoutes');
//config request.body 
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api', studentRoutes);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
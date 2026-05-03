
const express = require('express');
const app= express();

const db = require('./utils/db-connection');

const studentRoutes = require('./routes/studentRoutes')
const courseRoutes=require('./routes/courseRoutes')

const studentModel = require('./models/students')

require('./models')

app.use(express.json());

app.get('/',(req,res)=>{

    res.send("hello duniya")
})

app.use('/students',studentRoutes);
app.use('/courses',courseRoutes);

db.sync({force:true})
.then(()=>{

    app.listen(3000,(err)=>{
        console.log('Server is running')
    })
}).catch((err)=>{
    console.log(err);
})
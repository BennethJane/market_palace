const express = require('express');
require('dotenv').config();
const PORT=process.env.PORT||7070
const sequelize = require('./database/database')
const productRouter=require('./routes/productRouter')
const app=express();

app.use(express.json());
app.use(productRouter)

const database=async()=>{
    try {
        await sequelize.authenticate()
        console.log('connection established successfully');


        
    } catch (error) {
        console.log('connection not established successfully', error.message);


        
    }
}
database()

app.listen(PORT,()=>{
    console.log(`server running on on port:${PORT}`);
})


const express =require('express')
require('dotenv').config()
const cors=require('cors')
require('./config/connection')
const router = require('./routes/router')

const appServer=express()


appServer.use(cors())
appServer.use(express.json())
appServer.use(router)

const PORT=3000 || process.env.PORT

appServer.listen(PORT,()=>{
    console.log(`App Server started at port: ${PORT}`);
    
})

appServer.get('/',(req,res)=>{
    res.status(200).send(`<h1 style="color:green;">App Server started at port: ${PORT}</h1>`)
})
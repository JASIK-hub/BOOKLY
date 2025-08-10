const path=require('path')
require('dotenv').config({path:path.resolve(__dirname,'../../../.env')})
const express=require('express')
const cors=require('cors')

const app=express()

const PORT=process.env.PORT
const connectDB=require('./mongoDB/db')
const authRoutes=require('./routes/authRoutes') //файлдар login signup и.т.п
const userRoutes=require('./routes/userRoutes') //валидация юзера

app.use(cors({
    origin:'http://localhost:3000'
}))

app.use(express.json())
app.use(express.urlencoded({extended:true}))
connectDB()



app.use(authRoutes)
app.use('/user',userRoutes)

app.listen(PORT,()=>console.log('server started',PORT))
import express from 'express';
import connectDB from './config/db.js';
import 'dotenv/config';
import cors from 'cors';
import userRoute from './routes/userRoute.js'
import taskRoute from './routes/taskRoute.js';

const app=express();

const PORT=process.env.PORT || 3000;
app.use(express.json())
app.use(cors())

await connectDB();

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})
app.get('/',(req,res)=>res.send('Server is live'))
app.use('/api/users',userRoute)
app.use('/api/tasks',taskRoute)
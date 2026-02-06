import express from 'express'
import protect from '../middleware/protect.js'
import { createTask, deleteTask, getMyTask, getTaskDetail, getTasks, updateTask } from '../controllers/taskController.js';

const taskRoute=express.Router();

taskRoute.get('/getall',protect,getTasks)
taskRoute.get('/getmy',protect,getMyTask)
taskRoute.get('/getdetail/:taskId',protect,getTaskDetail)
taskRoute.post('/create',protect,createTask)
taskRoute.put('/update/:taskId',protect,updateTask)
taskRoute.delete('/delete/:taskId',protect,deleteTask)

export default taskRoute
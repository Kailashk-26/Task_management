import Task from '../models/task.js'

export const getTasks=async(req,res)=>{
    try{
        const {_id}=req.user;
        const tasks=await Task.find({createdId:{$ne:_id}});

        return res.status(200).json(tasks)
    }catch(err){
        res.status(500).json({message: "Failed to fetch Tasks"});
    }
}

export const getMyTask=async(req,res)=>{
    try{
        const {_id}=req.user;
        const tasks=await Task.find({createdId:{$eq:_id}});

        return res.status(200).json(tasks)
    }catch(err){
        res.status(500).json({message: "Failed to fetch Tasks"});
    }
}

export const getTaskDetail=async(req,res)=>{
    try{
        const{taskId}=req.params
        const task=await Task.findById(taskId);

        return res.status(200).json(task)
    }catch(err){
        res.status(500).json({message: "Failed to fetch Task"});
    }
}

export const createTask=async(req,res)=>{
    try{
        const {_id}=req.user;
        const { title, description, status } = req.body;

        if (!title || !description || !status) {
            return res.status(400).json({
                message: "Fill all the fields",
            });
        }
        await Task.create({
            title,
            description,
            status,
            creatorId:_id
        })
        return res.status(200).json({message:"Task Created"})
    }catch(err){
        res.status(500).json({message: "Failed to create Task"});
    }
}

export const deleteTask=async(req,res)=>{
    try{
        const{_id}=req.user;
        const {taskId}=req.params;
        const task=await Task.findById(taskId);
        if (task.creatorId!==_id){
            return res.status(401).json({message:"You don't access"})
        }else{
            await Task.deleteOne(taskId);
        }
        return res.status(200).json({message:"Task Deleted"})
    }catch(err){
        res.status(500).json({message: "Failed to delete Task"});
    }
}

export const updateTask=async(req,res)=>{
    try{
        const {status}=req.body;
        const {taskId}=req.params;
        await Task.updateOne(taskId,{
            status:status
        })
        return res.status(200).json({message:'Task updated'})
        
    }catch(err){
        res.status(500).json({message: "Failed to update Task"});
    }
}
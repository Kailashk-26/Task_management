import React, { useEffect, useState } from 'react'
import {ArrowLeft, Plus} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import CreateTask from '../components/CreateTask';
import {toast} from 'react-hot-toast'
import api from '../api/axios';


const MyTasks = () => {
  const navigate=useNavigate()
  const [taskForm,setTaskForm]=useState(false);
  const [tasks,setTasks]=useState([])
  const getTasks=async()=>{
    try{
      const {data}=await api.get('/api/tasks/getmy');
      setTasks(data)
    }catch(err){
      console.log(err)
      toast.error(err.res?.data?.message || 'Tasks fetch failed')
    }
  }
  const handleDelete=async(id)=>{
    try{
      const {data}=await api.delete(`/api/tasks/delete/${id}`)
      toast.success(data.message)
      getTasks()
    }catch(err){
      console.log(err)
      toast.error(err?.message ||'Tasks deletion failed')
    }
  }
  useEffect(()=>{
    getTasks()
  },[])
  return (
    <div className='m-4'>
      <button onClick={()=>navigate('/')} className='text-purple-400 flex items-center gap-2'>
        <ArrowLeft/>Home
      </button>
      <button onClick={()=>{setTaskForm(true);}} className='flex flex-col gap-2 w-3/4 mx-auto px-4 py-3 justify-center items-center mt-4 bg-purple-200 border border-dashed rounded-2xl'>
      <Plus/>Create task</button>
      {taskForm && 
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setTaskForm(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl">
            <CreateTask onClose={() => {setTaskForm(false);getTasks()}}/>
          </div>
        </div>
      }
      <p className='text-2xl text-purple-500 md:ml-8 mt-6'>My Tasks</p>
      {tasks?.length > 0 ? (
        <div className="mt-4 space-y-3 md:px-8">
          {tasks.map((task) => (
            <div
              key={task._id}
              
              className="flex items-center justify-between bg-white border rounded-xl px-4 py-3 shadow-sm"
            >
              <div onClick={()=>navigate(`/detail/${task._id}`)}>
                <p className="text-sm text-gray-400">
                  #{task._id.slice(-4)}
                </p>
                <p className="text-lg font-medium text-gray-800">
                  {task.title}
                </p>
                <p className="text-sm text-purple-500 capitalize">
                  {task.status}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/update/${task._id}`)}
                  className="px-3 py-1 text-sm rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200"
                >
                  Update
                </button>

                <button
                  onClick={()=>{handleDelete(task._id)}}
                  className="px-3 py-1 text-sm rounded-lg bg-red-100 text-red-600 hover:bg-red-200"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 text-gray-400 text-center">
          No tasks found
        </p>
      )}

    </div>
  )
}

export default MyTasks
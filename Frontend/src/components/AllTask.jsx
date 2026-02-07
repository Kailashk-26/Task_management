import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/axios'
import { useNavigate } from 'react-router-dom';

const AllTask = () => {
  const [tasks,setTasks]=useState([]);
  const navigate=useNavigate()

  const getTasks=async()=>{
    try{
      const {data}=await api.get('/api/tasks/getall')
      setTasks(data)
    }catch(err){
      console.log(err)
      toast.error(err.res?.data?.message || 'Tasks fetch failed')
    }
  }
  useEffect(()=>{
      getTasks()
  },[])
  return (
    <div>
      <p className='text-2xl text-purple-500 md:ml-8 mt-6 ml-4'>My Tasks</p>
      {tasks?.length > 0 ? (
        <div className="mt-4 space-y-3 md:px-8 m-3">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="flex items-center justify-between bg-white border rounded-xl px-4 py-3 shadow-sm "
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

              <button
                onClick={() => navigate(`/update/${task._id}`)}
                className="px-3 py-1 text-sm rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-200"
              >
                Update
              </button>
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

export default AllTask
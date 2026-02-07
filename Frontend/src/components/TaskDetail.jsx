import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api/axios'
import { ArrowLeft } from 'lucide-react'

const TaskDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [task, setTask] = useState(null)

  const getTask = async () => {
    try {
      const { data } = await api.get(`/api/tasks/detail/${id}`)
      setTask(data)
    } catch (err) {
      console.log(err)
      toast.error(err.response?.data?.message || 'Failed to load task')
    }
  }

  useEffect(() => {
    getTask()
  }, [id])

  if (!task) {
    return <p className="text-center mt-10 text-gray-400">Loading...</p>
  }

  return (
    <div className="m-4 md:max-w-xl max-w-md mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="text-purple-400 flex items-center gap-2 mb-4"
      >
        <ArrowLeft /> Back
      </button>

      <div className="bg-white border rounded-2xl p-6 shadow-sm">
        <p className="text-sm text-gray-400">
          Task #{task._id.slice(-4)}
        </p>

        <h1 className="text-2xl font-semibold text-gray-800 mt-2">
          {task.title}
        </h1>

        <p className="text-gray-600 mt-3">
          {task.description || 'No description'}
        </p>

        <p className="mt-4 text-purple-500 font-medium capitalize">
          Status: {task.status}
        </p>
      </div>
    </div>
  )
}

export default TaskDetail

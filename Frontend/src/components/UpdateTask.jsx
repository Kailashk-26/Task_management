import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../api/axios'
import { ArrowLeft } from 'lucide-react'

const UpdateTask = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [task, setTask] = useState(null)
  const [status, setStatus] = useState('')

  const getTask = async () => {
    try {
      const { data } = await api.get(`/api/tasks/detail/${id}`)
      setTask(data)
      setStatus(data.status)
    } catch (err) {
      console.log(err)
      toast.error(err.response?.data?.message || 'Failed to load task')
    }
  }

  const handleUpdate = async (e) => {
    e.preventDefault()

    try {
      const { data } = await api.put(`/api/tasks/update/${id}`, { status })
      toast.success(data.message || 'Task updated')
      navigate('/tasks')
    } catch (err) {
      console.log(err)
      toast.error(err.response?.data?.message || 'Update failed')
    }
  }

  useEffect(() => {
    getTask()
  }, [id])

  if (!task) {
    return <p className="text-center mt-10 text-gray-400">Loading...</p>
  }

  return (
    <div className="m-4 max-w-xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="text-purple-400 flex items-center gap-2 mb-4"
      >
        <ArrowLeft /> Back
      </button>

      <form
        onSubmit={handleUpdate}
        className="bg-white border rounded-2xl p-6 shadow-sm space-y-4"
      >
        <h1 className="text-xl font-semibold text-gray-800">
          Update Task
        </h1>

        {/* Title (read-only) */}
        <div>
          <label className="text-sm text-gray-500">Title</label>
          <input
            value={task.title}
            disabled
            className="w-full px-3 py-2 border rounded-lg bg-gray-100"
          />
        </div>

        {/* Description (read-only) */}
        <div>
          <label className="text-sm text-gray-500">Description</label>
          <textarea
            value={task.description || ''}
            disabled
            rows="3"
            className="w-full px-3 py-2 border rounded-lg bg-gray-100"
          />
        </div>

        {/* Status (editable) */}
        <div>
          <label className="text-sm text-gray-500">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg"
          >
            <option value="todo">To do</option>
            <option value="in-progress">In progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-500"
        >
          Update Status
        </button>
      </form>
    </div>
  )
}

export default UpdateTask

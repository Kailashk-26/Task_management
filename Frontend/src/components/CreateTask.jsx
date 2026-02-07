import React, { useState } from 'react'
import toast from 'react-hot-toast'
import api from '../api/axios'

const CreateTask = ({ onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'todo',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const { data } = await api.post('/api/tasks/create', formData)

      toast.success(data.message)
      onClose?.()
    } catch (err) {
      console.log(err)
      toast.error(err.response?.data?.message || 'Task creation failed')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-800">
        Create Task
      </h2>

      <div>
        <label className="block text-sm text-gray-600 mb-1">
          Title
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="Enter task title"
        />
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
          placeholder="Enter task description"
        />
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1">
          Status
        </label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-100"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="px-5 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-500"
        >
          Create
        </button>
      </div>
    </form>
  )
}

export default CreateTask

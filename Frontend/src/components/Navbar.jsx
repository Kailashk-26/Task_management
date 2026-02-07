import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import toast from 'react-hot-toast'

const Navbar = () => {
  const navigate=useNavigate()
  const user=JSON.parse(localStorage.getItem('user'))
  const isUser = !!user
  const logout=async()=>{
   try{
     const {data}=await api.post('/api/users/logout')
     toast.success(data.message)
     navigate('/login')
   }catch(err){
     console.log(err)
     toast.error(err.res?.data?.message || 'Logout failed')
   }
  }
  const handleOpts=(e)=>{
    if (e.target.value==='logout'){
       localStorage.clear('user')
       localStorage.clear('token')
       logout()
    }else{
      navigate('/tasks')
    }
  }
  return (
    <nav className="h-17.5 relative w-full px-6 md:px-16 lg:px-24 xl:px-32 flex items-center justify-between z-5 bg-white text-gray-700 shadow-[0px_4px_25px_0px_#0000000D] transition-all">
        
    <p className="text-indigo-600 text-2xl font-sans">
        TM
    </p>

    <div>
      {isUser ?
      <div>
        <select name='opts' defaultValue='' onChange={handleOpts}>
          <option value='' disabled >{user.name}</option>
          <option value='tasks'>My Tasks</option>
          <option value='logout'>Log out</option>
        </select>  
      </div>
      :
      <button onClick={()=>navigate('/login')} type="button" className="bg-white text-gray-600 border border-gray-300  text-sm hover:bg-gray-50 active:scale-95 transition-all w-30 h-11 rounded-full">
        Login
      </button>
    }
    </div>
    
    </nav>
  )
}

export default Navbar
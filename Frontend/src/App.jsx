import {Toaster} from 'react-hot-toast';
import {Routes,Route} from 'react-router-dom';
import Home from './pages/Home'
import Login from './pages/Login';
import MyTasks from './pages/MyTasks';
import ProtectedRoute from './authorize/ProtectedRoute';
import TaskDetail from './components/TaskDetail';
import UpdateTask from './components/UpdateTask';
function App() {

  return (
    <>
      <Toaster/>
      <Routes>
        <Route path='/'element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route element={<ProtectedRoute/>}>
          <Route path='/tasks' element={<MyTasks/>}/>
          <Route path='/detail/:id' element={<TaskDetail/>}/>
          <Route path='/update/:id' element={<UpdateTask/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App

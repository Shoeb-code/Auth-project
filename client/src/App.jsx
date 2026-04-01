import { Routes,Route } from 'react-router-dom'
import './App.css'
import Home from './Pages/Home.jsx'

import EmailVerify from './Pages/EmailVerify.jsx'
import PasswordReset from './Pages/PasswordReset.jsx'
import Login from './Pages/Login.jsx'
import { ToastContainer, toast } from 'react-toastify';

function App() {
 

  return (
    <>
    <ToastContainer />
    <Routes>
        <Route path='/'  element={<Home/>} />
        <Route path='/login'  element={<Login/>} />
        <Route path='/email-verify'  element={<EmailVerify/>} />
        <Route path='/reset-password'  element={<PasswordReset/>} />
    </Routes>
    </>
  )
}

export default App

import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AppContent } from '../context/AppContext';
import { toast } from 'react-toastify';

function EmailVerify() {

  

  axios.defaults.withCredentials=true
   
   const {backendUrl,isLoggedin,userData,getUserData} =useContext(AppContent)
  const navigate=useNavigate()

  

  const handlInput =(e,idx)=>{
     if(e.target.value.length>0 && idx < inputRefs.current.length-1){
      inputRefs.current[idx+1].focus();
     }
  } 

  const handleKeyDown=(e,idx)=>{
    if(e.key==='Backspace' && e.target.value === '' && idx>0){
      inputRefs.current[idx-1].focus();
    }
  }

  const handlePaste=(e)=>{
    const paste =e.clipboardData.getData('text')
    const pasteArray =paste.split("");
    pasteArray.forEach((char,index)=>{
      if(inputRefs.current[idx]){
        inputRefs.current[idx].value=char
      }
    })
  }

   const handleSubmit =async(e)=>{
    try {
      e.preventDefault();
      const otpArray= inputRefs.current.map(e=>e.value)
      const otp =otpArray.join('')

      const {data} =await axios.post(backendUrl+"/api/auth/verify-account",{otp})

      if(data.success){
        toast.success(data.message)
        getUserData()
        navigate('/')
      }

      else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }

   }

   useEffect(()=>{
    isLoggedin && userData && userData.isAccountVerified  && navigate('/')
   },[isLoggedin,userData])

   const inputRefs= React.useRef([])

   


  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-gray-600 to-gray-100'>

      <img onClick={()=>navigate('/')} src={assets.logo} alt=""  className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer' />

    
          <form 
          className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'
           onSubmit={handleSubmit}>
               
               <h1 className='text-white text-2xl font-semibold text-center mb-4'>Email Verify Otp</h1>
               <p className='text-center mb-6 text-indigo-300'>Enter the 6-digit code sent to your email id.</p>

               <div className='flex justify-between mb-8' onPaste={handlePaste}>  
                {Array(6).fill(0).map((_,idx)=>
                <input 
                type="text"
                maxLength='1' 
                key={idx} 
                required
                className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl
                rounded-md '
                ref={e => inputRefs.current[idx]=e}
                onInput={(e) => handlInput(e,idx)}
                onKeyDown={(e)=>handleKeyDown(e,idx)} 
                 />
                )}
               


               </div>
             
           
   <button type="submit" className='w-full block mt-4 bg-gradient-to-r from-blue-600 to-black text-white px-4 py-2 rounded'>
            Verify
          </button>
          </form>
         </div>
   
  )
}

export default EmailVerify

import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { IoEye } from "react-icons/io5";
import { IoMdEyeOff } from "react-icons/io";
import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import { __AUTH } from '../Backend/firebaseconfig';
import { NavLink, useNavigate } from 'react-router-dom';
import Spinner from '../Helper/Spinner';
const Register = () => {
  let navigate= useNavigate();
  let [userData, setuserData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  })
  let [showPassword1,setShowPassword1]=useState(false);
  let [showPassword2,setShowPassword2]=useState(false);
  let [isLoading,setisLoading]=useState(false);
  //destructing of userdata
  let { username, email, password, confirmPassword } = userData;
  let handleInputChange=(e)=>{
    let name = e.target.name;
    let value = e.target.value;
    setuserData({...userData,[name]:value});
  };
  let handleSubmit= async (e)=>{
    e.preventDefault();
    setisLoading(true);
    try {
      if(password===confirmPassword){
        //create user with email and password
      let registeredUser=await createUserWithEmailAndPassword(__AUTH,email,password);
      console.log(registeredUser);
      //send email verification
      sendEmailVerification(registeredUser.user);
      //update profile name and photo url which is null fefault
      updateProfile(registeredUser.user,{
        displayName:username,
        photoURL:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwVLdSDmgrZN7TkzbHJb8dD0_7ASUQuERL2A&s"
      })
      toast.success(`Email verification has been sent to your registered ${email}`);
      toast.success("User has registered Successfully.");
      navigate("/auth/login");
      }else{
        toast.error("Password does not Match");
        setuserData({
          password:"",
          confirmPassword:""
        })
      }
      
    } catch (error) {
      toast.error(error.code.slice(5))
    }
    setisLoading(false);
    
  };
  let togglePassword1=()=>{
    setShowPassword1(!showPassword1);
  };
  let togglePassword2=()=>{
    setShowPassword2(!showPassword2);
  }
  return (
    <section className='text-white w-[100vw] min-h-[90vh] flex justify-center items-center'>
      <article className='w-[30%] bg-gray-700 p-5 rounded-xl'>
        <header className='text-center text-3xl font-bold py-3'>
          <h1>Register</h1>
        </header>
        <form onSubmit={handleSubmit}>
          <div className='flex flex-col mb-1 p-3'>
            <label htmlFor="username" className='font-semibold text-lg mb-1'>Username:</label>
            <input id='username' type="text" placeholder='Enter Your Name' className='outline-none border border-gray-400 p-2 rounded-lg' name='username' value={username} onChange={handleInputChange}/>
          </div>
          <div className='flex flex-col mb-1 p-3'>
            <label htmlFor="email" className='font-semibold text-lg mb-1'>Email:</label>
            <input type="email" id='email' placeholder='Enter your Email' className='outline-none border border-gray-400 p-2 rounded-lg' name='email' value={email} onChange={handleInputChange} />
          </div>
          <div className='flex flex-col mb-1 p-3 relative'>
            <label htmlFor="password" className='font-semibold text-lg mb-1'>Password:</label>
            <input type={showPassword1? "text":"password"} id='password' placeholder='Enter your Password' className='outline-none border border-gray-400 p-2 rounded-lg' name='password' value={password} onChange={handleInputChange} />
            <span className='absolute bottom-[25px] right-[25px] cursor-pointer text-lg' onClick={togglePassword1}>
              {showPassword1?<IoEye/> :<IoMdEyeOff/>}
            </span>
          </div>
          <div className='flex flex-col mb-1 p-3 relative'>
            <label htmlFor="confirmPassword" className='font-semibold text-lg mb-1'>Confirm Password:</label>
            <input type={showPassword2? "text":"password"} id='confirmPassword' placeholder='Confirm Password' className='outline-none border border-gray-400 p-2 rounded-lg' name='confirmPassword' value={confirmPassword} onChange={handleInputChange} />
            <span className='absolute bottom-[25px] right-[25px] cursor-pointer text-lg' onClick={togglePassword2}>
              {showPassword1?<IoEye/> :<IoMdEyeOff/>}
            </span>
          </div>
          <div className='flex flex-col mb-1 p-3'>
            <button className='bg-blue-600 py-2 text-lg rounded-lg cursor-pointer font-semibold hover:bg-blue-700'>Register</button>
          </div>
          <div className='flex justify-center items-center'>
            <NavLink className={"hover:text-blue-400 hover:underline"} to={"/auth/login"}>Already have An Account</NavLink>
          </div>
        </form>
      </article>
      {isLoading && (<section className='w-[100%] h-[100vh] bg-black/50 fixed top-0'>
            <Spinner/>
          </section>)}
    </section>
  )
}

export default Register

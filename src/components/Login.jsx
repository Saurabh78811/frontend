import React, { useEffect } from 'react'
import { FaArrowRight, FaCheckCircle, FaEye, FaEyeSlash, FaUser, FaUserPlus } from "react-icons/fa";
import { FaLock } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { iconClass, inputBase } from '../assets/dummydata';

const Login = ({onLoginSuccess, onClose}) => {
    const [showToast, setShowToast] = React.useState(false);
    const [showPassword, setShowPassword] = React.useState(false);
    const [formData, setFormData] = React.useState({
        username: '',
        password: '',
      remberMe: false,})

    useEffect(() => {
      const stored = localStorage.getItem('loginData');
      if(stored){
        setFormData(JSON.parse(stored));
      } 
    },[])

    const handleSubmit = (e) => {
      e.preventDefault();
      formData.remberMe ? localStorage.setItem('loginData', JSON.stringify(formData)) : localStorage.removeItem('loginData');
      setShowToast(true);
      setTimeout(() => setShowToast(false),3000)
      onLoginSuccess();
    }

    const handleChange = ({target: {name, value,type,checked}}) => setFormData(prev => ({...prev, [name]: type === 'checkbox' ? checked : value}))

    const toggleShowPassword = () => setShowPassword(prev => !prev);

    
  return (
    <div className="space-y-6 relative ">
        <div className={`fixed top-4 right-4 z-50 transition-all duration-300 ${showToast ? 'translate-y-0 obacity-100' : '-translate-y-20 opacity-0'}`}>
            <div className="bg-green-600 text-white px-4 py-3 rounded-md shadow-lg flex items-center gap-2 text-sm"> 
              <FaCheckCircle className=" flex-shrink-0" />
              <span>Login successful!</span>
            </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <FaUser className={iconClass} />
            <input type="text" name="username" placeholder="User Name" value={formData.username} onChange={handleChange} className={`${inputBase} pl-10 pr-4 py-3`} />
          </div>
           <div className="relative">
            <FaLock className={iconClass} />
            <input type={showPassword ? "text" : "password"} name="password" placeholder="Password" value={formData.password} onChange={handleChange} className={`${inputBase} pl-10 pr-4 py-3`} />
            <button type='button' onClick={toggleShowPassword} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-amber-400">
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2">
              <input type="checkbox" name="rememberMe" checked={formData.rememberMe} onChange={handleChange} className="form-checkbox h-5 w-5 text-amber-600 rounded-sm focus:ring-amber-600" />
              <span className='ml-2 text-amber-100'>Remember me</span>
            </label>
          </div>
          <button type="submit" className="w-full bg-gradient-to-r from-amber-400 to-amber-600 flex items-center justify-center gap-2 rounded-lg font-semibold text-amber-900 hover:scale-105 transition-transform ">
            Login <FaArrowRight />
          </button>
        </form>
        <div className="text-center">
          <Link to="/register" className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-600 transition-colors">
            <FaUserPlus/> Creat Nem Account
          </Link>
        </div>
    </div>
  )
}

export default Login